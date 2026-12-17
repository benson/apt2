var lf=0,Dl=1,uf=2;var Ul=1,hf=2,si=3,Hn=0,sn=1,At=2,Ln=0,rs=1,ms=2,Nl=3,Fl=4,Ea=5,ki=100,ff=101,df=102,pf=103,Ca=104,mf=200,fo=201,xf=202,gf=203,ua=204,ha=205,vf=206,yf=207,_f=208,bf=209,Mf=210,Sf=211,wf=212,Tf=213,Af=214,Ra=0,Ia=1,Pa=2,os=3,La=4,Da=5,Ua=6,Na=7,po=0,Ef=1,Cf=2,Ai=0,Rf=1,If=2,Pf=3,Lf=4,Df=5,Uf=6,Nf=7,bl="attached",Ff="detached",Ol=300,xs=301,gs=302,Fa=303,Oa=304,mo=306,Kn=1e3,In=1001,js=1002,Ft=1003,Ba=1004;var vs=1005;var wt=1006,ar=1007;var rn=1008;var Wn=1009,Bl=1010,zl=1011,cr=1012,za=1013,Yi=1014,gn=1015,Xn=1016,ka=1017,Va=1018,lr=1020,kl=35902,Vl=35899,Gl=1021,Hl=1022,on=1023,Zs=1026,ur=1027,hr=1028,Ga=1029,Ha=1030,Wa=1031;var Xa=1033,xo=33776,go=33777,vo=33778,yo=33779,qa=35840,Ya=35841,ja=35842,Za=35843,Ka=36196,$a=37492,Ja=37496,Qa=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,cc=37817,lc=37818,uc=37819,hc=37820,fc=37821,dc=36492,pc=36494,mc=36495,xc=36283,gc=36284,vc=36285,yc=36286;var as=2300,cs=2301,la=2302,Ml=2400,Sl=2401,wl=2402,Of=2500;var Wl=0,_o=1,fr=2,Bf=3200,zf=3201;var bo=0,kf=1,Ei="",mt="srgb",Ot="srgb-linear",zr="linear",xt="srgb";var ss=7680;var Tl=519,Vf=512,Gf=513,Hf=514,Xl=515,Wf=516,Xf=517,qf=518,Yf=519,fa=35044,Bt=35048;var ql="300 es",Vn=2e3,kr=2001;function Yl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jf(){let s=Ks("canvas");return s.style.display="block",s}var wh={},$s=null;function Vr(...s){let e="THREE."+s.shift();$s?$s("log",e,...s):console.log(e,...s)}function Ve(...s){let e="THREE."+s.shift();$s?$s("warn",e,...s):console.warn(e,...s)}function it(...s){let e="THREE."+s.shift();$s?$s("error",e,...s):console.error(e,...s)}function Js(...s){let e=s.join(" ");e in wh||(wh[e]=!0,Ve(...s))}function Zf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,Or=Math.PI/180,ls=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function tt(s,e,t){return Math.max(e,Math.min(t,s))}function jl(s,e){return(s%e+e)%e}function sm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rm(s,e,t){return s!==e?(t-s)/(e-s):0}function Br(s,e,t){return(1-t)*s+t*e}function om(s,e,t,n){return Br(s,e,1-Math.exp(-t*n))}function am(s,e=1){return e-Math.abs(jl(s,e*2)-e)}function cm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function um(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hm(s,e){return s+Math.random()*(e-s)}function fm(s){return s*(.5-Math.random())}function dm(s){s!==void 0&&(Th=s);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(s){return s*Or}function mm(s){return s*ls}function xm(s){return(s&s-1)===0&&s!==0}function gm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ym(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*x,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*x,a*l);break;case"ZYZ":s.set(c*x,c*f,a*h,a*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ot={DEG2RAD:Or,RAD2DEG:ls,generateUUID:Gn,clamp:tt,euclideanModulo:jl,mapLinear:sm,inverseLerp:rm,lerp:Br,damp:om,pingpong:am,smoothstep:cm,smootherstep:lm,randInt:um,randFloat:hm,randFloatSpread:fm,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:xm,ceilPowerOfTwo:gm,floorPowerOfTwo:vm,setQuaternionFromProperEuler:ym,normalize:Qe,denormalize:tn},Be=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=c*d+l*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);p=Math.sin(p*y)/v,a=Math.sin(a*y)/v,c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new F,Ah=new ut,et=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],w=i[2],b=i[5],T=i[8];return r[0]=o*g+a*y+c*w,r[3]=o*m+a*v+c*b,r[6]=o*p+a*_+c*T,r[1]=l*g+h*y+u*w,r[4]=l*m+h*v+u*b,r[7]=l*p+h*_+u*T,r[2]=d*g+f*y+x*w,r[5]=d*m+f*v+x*b,r[8]=d*p+f*_+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new et,Eh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let s={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ot]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),s}var lt=_m();function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ds,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Ks("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bm=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yc(i[o].image)):r.push(Yc(i[o]))}else r=Yc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?da.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Mm=0,jc=new F,Tt=class s extends vi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=In,i=In,r=wt,o=rn,a=on,c=Wn,l=s.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Gn(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Ol;Tt.DEFAULT_ANISOTROPY=1;var je=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,w=(p+1)/2,b=(h+d)/4,T=(u+g)/4,C=(x+m)/4;return v>_&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=T/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Tt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var er=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Bo.subVectors(this.max,Rr),Us.subVectors(e.a,Rr),Ns.subVectors(e.b,Rr),Fs.subVectors(e.c,Rr),Di.subVectors(Ns,Us),Ui.subVectors(Fs,Ns),es.subVectors(Us,Fs);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!Zc(t,Us,Ns,Fs,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Us,Ns,Fs,Bo))?!1:(zo.crossVectors(Di,Ui),t=[zo.x,zo.y,zo.z],Zc(t,Us,Ns,Fs,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new F,new F,new F,new F,new F,new F,new F,new F],Bn=new F,Oo=new Ze,Us=new F,Ns=new F,Fs=new F,Di=new F,Ui=new F,es=new F,Rr=new F,Bo=new F,zo=new F,ts=new F;function Zc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ts.fromArray(s,r);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sm=new Ze,Ir=new F,Kc=new F,ht=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Kc)),this.expandByPoint(Ir.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new F,$c=new F,ko=new F,Ni=new F,Jc=new F,Vo=new F,Qc=new F,Sn=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$c.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ko),a=Ni.dot(this.direction),c=-Ni.dot(ko),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($c).addScaledVector(ko,d),f}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){Jc.subVectors(t,e),Vo.subVectors(n,e),Qc.crossVectors(Jc,Vo);let o=this.direction.dot(Qc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let c=a*this.direction.dot(Vo.crossVectors(Ni,Vo));if(c<0)return null;let l=a*this.direction.dot(Jc.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(Qc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Tm)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Fi.crossVectors(n,_n),Fi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Fi.crossVectors(n,_n)),Fi.normalize(),Go.crossVectors(_n,Fi),i[0]=Fi.x,i[4]=Go.x,i[8]=_n.x,i[1]=Fi.y,i[5]=Go.y,i[9]=_n.y,i[2]=Fi.z,i[6]=Go.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],w=n[15],b=i[0],T=i[4],C=i[8],A=i[12],S=i[1],R=i[5],D=i[9],N=i[13],k=i[2],W=i[6],I=i[10],X=i[14],P=i[3],U=i[7],B=i[11],K=i[15];return r[0]=o*b+a*S+c*k+l*P,r[4]=o*T+a*R+c*W+l*U,r[8]=o*C+a*D+c*I+l*B,r[12]=o*A+a*N+c*X+l*K,r[1]=h*b+u*S+d*k+f*P,r[5]=h*T+u*R+d*W+f*U,r[9]=h*C+u*D+d*I+f*B,r[13]=h*A+u*N+d*X+f*K,r[2]=x*b+g*S+m*k+p*P,r[6]=x*T+g*R+m*W+p*U,r[10]=x*C+g*D+m*I+p*B,r[14]=x*A+g*N+m*X+p*K,r[3]=y*b+v*S+_*k+w*P,r[7]=y*T+v*R+_*W+w*U,r[11]=y*C+v*D+_*I+w*B,r[15]=y*A+v*N+_*X+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+g*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],y=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,v=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,_=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,w=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,b=t*y+n*v+i*_+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=y*T,e[1]=(g*d*r-u*m*r-g*i*f+n*m*f+u*i*p-n*d*p)*T,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*T,e[4]=v*T,e[5]=(h*m*r-x*d*r+x*i*f-t*m*f-h*i*p+t*d*p)*T,e[6]=(x*c*r-o*m*r-x*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*T,e[8]=_*T,e[9]=(x*u*r-h*g*r-x*n*f+t*g*f+h*n*p-t*u*p)*T,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*T,e[12]=w*T,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*m+t*u*m)*T,e[14]=(x*a*i-o*g*i-x*n*c+t*g*c+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,w=n.x,b=n.y,T=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+_)*w,i[2]=(x-v)*w,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(d+p))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(x+v)*T,i[9]=(m-y)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),a=Os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Vn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Vn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===kr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new F,zn=new De,wm=new F(0,0,0),Tm=new F(1,1,1),Fi=new F,Go=new F,_n=new F,Rh=new De,Ih=new ut,Ht=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Am=0,Ph=new F,Bs=new ut,fi=new De,Ho=new F,Pr=new F,Em=new F,Cm=new ut,Lh=new F(1,0,0),Dh=new F(0,1,0),Uh=new F(0,0,1),Nh={type:"added"},Rm={type:"removed"},zs={type:"childadded",child:null},el={type:"childremoved",child:null},ft=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Ht,n=new ut,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new et}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Pr,Ho,this.up):fi.lookAt(Ho,Pr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(fi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),zs.child=e,this.dispatchEvent(zs),zs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new F(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new F,di=new F,tl=new F,pi=new F,ks=new F,Vs=new F,Fh=new F,nl=new F,il=new F,sl=new F,rl=new je,ol=new je,al=new je,zi=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){kn.subVectors(i,t),di.subVectors(n,t),tl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(di),c=kn.dot(tl),l=di.dot(di),h=di.dot(tl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),al.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),di.subVectors(e,t),kn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),kn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ks.subVectors(i,n),Vs.subVectors(r,n),nl.subVectors(e,n);let c=ks.dot(nl),l=Vs.dot(nl);if(c<=0&&l<=0)return t.copy(n);il.subVectors(e,i);let h=ks.dot(il),u=Vs.dot(il);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ks,o);sl.subVectors(e,r);let f=ks.dot(sl),x=Vs.dot(sl);if(x>=0&&f<=x)return t.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Vs,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Fh.subVectors(r,i),a=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(Fh,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function cl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=jl(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cl(o,r,e+1/3),this.g=cl(o,r,e),this.b=cl(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return lt.workingToColorSpace(Zt.copy(this),e),Math.round(tt(Zt.r*255,0,255))*65536+Math.round(tt(Zt.g*255,0,255))*256+Math.round(tt(Zt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,i=Zt.g,r=Zt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=mt){lt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,i=Zt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Wo);let n=Br(Oi.h,Wo.h,t),i=Br(Oi.s,Wo.s,t),r=Br(Oi.l,Wo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Re;Re.NAMES=Kf;var Im=0,Kt=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=rs,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=ha,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xi=Pm();function Pm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function bn(s){Math.abs(s)>65504&&Ve("DataUtils.toHalfFloat(): Value out of range."),s=tt(s,-65504,65504),xi.floatView[0]=s;let e=xi.uint32View[0],t=e>>23&511;return xi.baseTable[t]+((e&8388607)>>xi.shiftTable[t])}function Xo(s){let e=s>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[e]+(s&1023)]+xi.exponentTable[e],xi.floatView[0]}var Nt=new F,qo=new Be,Lm=0,Ge=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fa&&(e.usage=this.usage),e}};var Hr=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends Ge{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Xr=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Xo(this.array[e*this.itemSize]);return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=bn(t),this}getY(e){let t=Xo(this.array[e*this.itemSize+1]);return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=bn(t),this}getZ(e){let t=Xo(this.array[e*this.itemSize+2]);return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=bn(t),this}getW(e){let t=Xo(this.array[e*this.itemSize+3]);return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=bn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=bn(t),this.array[e+1]=bn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[e+0]=bn(t),this.array[e+1]=bn(n),this.array[e+2]=bn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[e+0]=bn(t),this.array[e+1]=bn(n),this.array[e+2]=bn(i),this.array[e+3]=bn(r),this}},Ut=class extends Ge{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,Rn=new De,ll=new ft,Gs=new F,Mn=new Ze,Lr=new Ze,Vt=new F,st=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yl(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ze);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Mn.min,Lr.min),Mn.expandByPoint(Vt),Vt.addVectors(Mn.max,Lr.max),Mn.expandByPoint(Vt)):(Mn.expandByPoint(Lr.min),Mn.expandByPoint(Lr.max))}Mn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vt.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(e,l),Vt.add(Gs)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new F,c[C]=new F;let l=new F,h=new F,u=new F,d=new Be,f=new Be,x=new Be,g=new F,m=new F;function p(C,A,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let R=1/(f.x*x.y-x.x*f.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(R),a[C].add(g),a[A].add(g),a[S].add(g),c[C].add(m),c[A].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){let S=y[C],R=S.start,D=S.count;for(let N=R,k=R+D;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new F,_=new F,w=new F,b=new F;function T(C){w.fromBufferAttribute(i,C),b.copy(w);let A=a[C];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),_.crossVectors(b,A);let R=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,A=y.length;C<A;++C){let S=y[C],R=S.start,D=S.count;for(let N=R,k=R+D;N<k;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new De,ns=new Sn,Yo=new ht,Bh=new F,jo=new F,Zo=new F,Ko=new F,ul=new F,$o=new F,zh=new F,Jo=new F,qe=class extends ft{constructor(e=new st,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ul.fromBufferAttribute(u,e),o?$o.addScaledVector(ul,h):$o.addScaledVector(ul.sub(t),h))}t.add($o)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Yo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Yo,Bh)===null||ns.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=v;_<w;_+=3){let b=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);i=Qo(this,p,e,n,l,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Qo(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=v;_<w;_+=3){let b=_,T=_+1,C=_+2;i=Qo(this,p,e,n,l,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=m,v=m+1,_=m+2;i=Qo(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Um(s,e,t,n,i,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Hn,a),c===null)return null;Jo.copy(a),Jo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Jo);return l<t.near||l>t.far?null:{distance:l,point:Jo.clone(),object:s}}function Qo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,jo),s.getVertexPosition(c,Zo),s.getVertexPosition(l,Ko);let h=Um(s,e,t,n,jo,Zo,Ko,zh);if(h){let u=new F;zi.getBarycoord(zh,jo,Zo,Ko,u),i&&(h.uv=zi.getInterpolatedAttribute(i,a,c,l,u,new Be)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,u,new Be)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};zi.getNormal(jo,Zo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var $n=class s extends st{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function x(g,m,p,y,v,_,w,b,T,C,A){let S=_/T,R=w/C,D=_/2,N=w/2,k=b/2,W=T+1,I=C+1,X=0,P=0,U=new F;for(let B=0;B<I;B++){let K=B*R-N;for(let V=0;V<W;V++){let Q=V*S-D;U[g]=Q*y,U[m]=K*v,U[p]=k,l.push(U.x,U.y,U.z),U[g]=0,U[m]=0,U[p]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(V/T),u.push(1-B/C),X+=1}}for(let B=0;B<C;B++)for(let K=0;K<T;K++){let V=d+K+W*B,Q=d+K+W*(B+1),te=d+(K+1)+W*(B+1),oe=d+(K+1)+W*B;c.push(V,Q,oe),c.push(Q,te,oe),P+=6}a.addGroup(f,P,A),f+=P,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=ys(s[t]);for(let i in n)e[i]=n[i]}return e}function Nm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Zl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var dr={clone:ys,merge:$t},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new F,kh=new Be,Vh=new Be,yt=class extends qr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Vh),t.subVectors(Vh,kh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Ws=1,nr=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Hs,Ws,e,t);i.layers=this.layers,this.add(i);let r=new yt(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let o=new yt(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new yt(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new yt(Hs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new yt(Hs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Yr=class extends Tt{constructor(e=[],t=xs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $n(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ln});r.uniforms.tEquirect.value=t;let o=new qe(i,r),a=t.minFilter;return t.minFilter===rn&&(t.minFilter=wt),new nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Rt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var dn=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fa,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new F,Gi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ge(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Gh=new F,Hh=new je,Wh=new je,zm=new F,Xh=new De,ea=new F,hl=new ht,qh=new De,fl=new Sn,jr=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bl,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ze),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(i),e.ray.intersectsSphere(hl)!==!1&&(qh.copy(i).invert(),fl.copy(e.ray).applyMatrix4(qh),!(this.boundingBox!==null&&fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Hh.fromBufferAttribute(i.attributes.skinIndex,e),Wh.fromBufferAttribute(i.attributes.skinWeight,e),Gh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Wh.getComponent(r);if(o!==0){let a=Hh.getComponent(r);Xh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(zm.copy(Gh).applyMatrix4(Xh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},rr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends Tt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Ft,h=Ft,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=new De,km=new De,Zr=class s{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:km;Yh.multiplyMatrices(a,t[r]),Yh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hi(t,e,e,on,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new rr),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Wi=class extends Ge{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new De,jh=new De,ta=[],Zh=new Ze,Vm=new De,Dr=new qe,Ur=new ht,pn=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ze),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Zh.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Ur.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xs),jh.multiplyMatrices(n,Xs),Dr.matrixWorld=jh,Dr.raycast(e,ta);for(let o=0,a=ta.length;o<a;o++){let c=ta[o];c.instanceId=r,c.object=this,t.push(c)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,hr,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dl=new F,Gm=new F,Hm=new et,fn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=dl.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new ht,Wm=new Be(.5,.5),na=new F,Jn=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],w=r[15];if(i[0].setComponents(l-o,f-h,p-x,w-y).normalize(),i[1].setComponents(l+o,f+h,p+x,w+y).normalize(),i[2].setComponents(l+a,f+u,p+g,w+v).normalize(),i[3].setComponents(l-a,f-u,p-g,w-v).normalize(),n)i[4].setComponents(c,d,m,_).normalize(),i[5].setComponents(l-c,f-d,p-m,w-_).normalize();else if(i[4].setComponents(l-c,f-d,p-m,w-_).normalize(),t===Vn)i[5].setComponents(l+c,f+d,p+m,w+_).normalize();else if(t===kr)i[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Wm.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(na.x=i.normal.x>0?e.max.x:e.min.x,na.y=i.normal.y>0?e.max.y:e.min.y,na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qn=class extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ma=new F,xa=new F,Kh=new De,Nr=new Sn,ia=new ht,pl=new F,$h=new F,us=class extends ft{constructor(e=new st,t=new Qn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ma.fromBufferAttribute(t,i-1),xa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ma.distanceTo(xa);e.setAttribute("lineDistance",new Ut(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;Kh.copy(i).invert(),Nr.copy(e.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=h.getX(g),y=h.getX(g+1),v=sa(this,e,Nr,c,p,y,g);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=sa(this,e,Nr,c,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=sa(this,e,Nr,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=sa(this,e,Nr,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(ma.fromBufferAttribute(a,i),xa.fromBufferAttribute(a,r),t.distanceSqToSegment(ma,xa,pl,$h)>n)return;pl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(pl);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Jh=new F,Qh=new F,yi=class extends us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Jh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jh.distanceTo(Qh);e.setAttribute("lineDistance",new Ut(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kr=class extends us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xi=class extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ef=new De,Al=new Sn,ra=new ht,oa=new F,wn=class extends ft{constructor(e=new st,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;ef.copy(i).invert(),Al.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let m=l.getX(x);oa.fromBufferAttribute(u,m),tf(oa,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)oa.fromBufferAttribute(u,x),tf(oa,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(s,e,t,n,i,r,o){let a=Al.distanceSqToPoint(s);if(a<t){let c=new F;Al.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends Tt{constructor(e,t,n,i,r=wt,o=wt,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Jr=class extends Tt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ft,this.minFilter=Ft,this.generateMipmaps=!1,this.needsUpdate=!0}};var hs=class extends Tt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends Tt{constructor(e,t,n=Yi,i,r,o,a=Ft,c=Ft,l,h=Zs,u=1){if(h!==Zs&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Tn=class s extends st{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function y(){let _=new F,w=new F,b=0,T=(t-e)/n;for(let C=0;C<=r;C++){let A=[],S=C/r,R=S*(t-e)+e;for(let D=0;D<=i;D++){let N=D/i,k=N*c+a,W=Math.sin(k),I=Math.cos(k);w.x=R*W,w.y=-S*n+m,w.z=R*I,u.push(w.x,w.y,w.z),_.set(W,T,I).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-S),A.push(x++)}g.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){let S=g[A][C],R=g[A+1][C],D=g[A+1][C+1],N=g[A][C+1];(e>0||A!==0)&&(h.push(S,R,N),b+=3),(t>0||A!==r-1)&&(h.push(R,D,N),b+=3)}l.addGroup(p,b,0),p+=b}function v(_){let w=x,b=new Be,T=new F,C=0,A=_===!0?e:t,S=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),x++;let R=x;for(let D=0;D<=i;D++){let k=D/i*c+a,W=Math.cos(k),I=Math.sin(k);T.x=A*I,T.y=m*S,T.z=A*W,u.push(T.x,T.y,T.z),d.push(0,S,0),b.x=W*.5+.5,b.y=I*.5*S+.5,f.push(b.x,b.y),x++}for(let D=0;D<i;D++){let N=w+D,k=R+D;_===!0?h.push(k,k+1,N):h.push(k+1,k,N),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ga=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Be:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],o=[],a=new F,c=new De;for(let f=0;f<=e;f++){let x=f/e;i[f]=this.getTangentAt(x,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(tt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],f*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Kl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var aa=new F,ml=new Kl,xl=new Kl,gl=new Kl,to=class extends ga{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(aa.subVectors(i[0],i[1]).add(i[0]),l=aa);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(aa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),ml.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),xl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),gl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),xl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),gl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ml.calc(c),xl.calc(c),gl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var nn=class s extends st{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<l;v++){let _=v*u-r;x.push(_,-y,0),g.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),w=y+1+l*(p+1),b=y+1+l*p;f.push(v,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},no=class s extends st{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new F,x=new Be;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,_=y+n+1,w=y+n+2,b=y+1;a.push(v,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _i=class s extends st{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let b=w/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],_=h[p][y],w=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&f.push(v,_,b),(p!==n-1||c<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var It=class extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},io=class extends Kt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var so=class extends Kt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},va=class extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ca(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function $f(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_a=class extends bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,a=2*t-n;break;case wl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=e,c=2*n-t;break;case wl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,_=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[l+w]+v*o[c+w]+_*o[u+w];return r}},ba=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ma=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _a(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){it("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Xm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=cs;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=as;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ro.prototype.ValueTypeName="color";var ei=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="number";var Sa=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)ut.slerpFlat(r,0,o,l-a,o,l,c);return r}},ti=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends xn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=as;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="vector";var oo=class{constructor(e="",t=-1,n=[],i=Of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(jm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=qm(c);c=nf(c,1,h),l=nf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ei(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Ve("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return it("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];$f(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let y=0;y!==d[x].morphTargets.length;++y){let v=d[x];m.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new ei(".morphTargetInfluence["+g+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(ni,f+".position",d,"pos",i),n(ti,f+".quaternion",d,"rot",i),n(ni,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ym(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return ro;case"quaternion":return ti;case"bool":case"boolean":return Mi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function jm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ym(s.type);if(s.times===void 0){let t=[],n=[];$f(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Zn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},wa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new wa,ii=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},El=class extends Error{constructor(e,t){super(e),this.response=t}},or=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=mi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{g+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let b=0,T=h.length;b<T;b++){let C=h[b];C.onProgress&&C.onProgress(w)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new El(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Zn.add(`file:${e}`,l);let h=mi[e];delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=new WeakMap,Ta=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=qs.get(o);u===void 0&&(u=[],qs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ks("img");function c(){h(),t&&t(this);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Zn.remove(`image:${e}`);let d=qs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var fs=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new Tt,o=new Ta(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qi=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ds=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vl=new De,sf=new F,rf=new F,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=class extends ao{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ls*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},co=class extends qi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=new De,Fr=new F,yl=new F,Rl=class extends ao{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fr),yl.copy(n.position),yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yl),n.updateMatrixWorld(),i.makeTranslation(-Fr.x,-Fr.y,-Fr.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,n.coordinateSystem,n.reversedDepth)}},lo=class extends qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends qr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Il=class extends ao{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pn=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uo=class extends qi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _l=new WeakMap,ho=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(_l.has(o)===!0)i&&i(_l.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),_l.set(c,l),Zn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Aa=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $l="\\[\\]\\.:\\/",Zm=new RegExp("["+$l+"]","g"),Jl="[^"+$l+"]",Km="[^"+$l.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Jl),Jm=/(WCOD+)?/.source.replace("WCOD",Km),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),t0=new RegExp("^"+$m+Jm+Qm+e0+"$"),n0=["material","materials","bones","map"],Pl=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Pl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var af=new De,ps=class{constructor(e,t,n=0,i=1/0){this.ray=new Sn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(e,t=!0,n=[]){return Ll(e,this,n,t),n.sort(cf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ll(e[i],this,n,t);return n.sort(cf),n}};function cf(s,e){return s.distance-e.distance}function Ll(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ll(r[o],e,t,!0)}}function Ql(s,e,t,n){let i=i0(n);switch(t){case Gl:return s*e;case hr:return s*e/i.components*i.byteLength;case Ga:return s*e/i.components*i.byteLength;case Ha:return s*e*2/i.components*i.byteLength;case Wa:return s*e*2/i.components*i.byteLength;case Hl:return s*e*3/i.components*i.byteLength;case on:return s*e*4/i.components*i.byteLength;case Xa:return s*e*4/i.components*i.byteLength;case xo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vo:case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Za:return Math.max(s,16)*Math.max(e,8)/4;case qa:case ja:return Math.max(s,8)*Math.max(e,8)/2;case Ka:case $a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case dc:case pc:case mc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xc:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vc:case yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(s){switch(s){case Wn:case Bl:return{byteLength:1,components:1};case cr:case zl:case Xn:return{byteLength:2,components:1};case ka:case Va:return{byteLength:2,components:4};case Yi:case za:case gn:return{byteLength:4,components:1};case kl:case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function bd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function r0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:c0,alphamap_pars_fragment:l0,alphatest_fragment:u0,alphatest_pars_fragment:h0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:x0,beginnormal_vertex:g0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:C0,common:R0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:N0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:k0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:J0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:j0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:K0,lights_pars_begin:$0,lights_toon_fragment:Q0,lights_toon_pars_fragment:ex,lights_phong_fragment:tx,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:hx,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:gx,morphinstance_vertex:vx,morphcolor_vertex:yx,morphnormal_vertex:_x,morphtarget_pars_vertex:bx,morphtarget_vertex:Mx,normal_fragment_begin:Sx,normal_fragment_maps:wx,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Ex,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Ux,premultiplied_alpha_fragment:Nx,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:jx,specularmap_fragment:Zx,specularmap_pars_fragment:Kx,tonemapping_fragment:$x,tonemapping_pars_fragment:Jx,transmission_fragment:Qx,transmission_pars_fragment:eg,uv_pars_fragment:tg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:og,backgroundCube_vert:ag,backgroundCube_frag:cg,cube_vert:lg,cube_frag:ug,depth_vert:hg,depth_frag:fg,distanceRGBA_vert:dg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:xg,linedashed_vert:gg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:bg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Eg,meshphong_frag:Cg,meshphysical_vert:Rg,meshphysical_frag:Ig,meshtoon_vert:Pg,meshtoon_frag:Lg,points_vert:Dg,points_frag:Ug,shadow_vert:Ng,shadow_frag:Fg,sprite_vert:Og,sprite_frag:Bg},Pe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ri={basic:{uniforms:$t([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:$t([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:$t([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:$t([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:$t([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:$t([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:$t([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:$t([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:$t([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:$t([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:$t([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:$t([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:$t([Pe.lights,Pe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ri.physical={uniforms:$t([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var _c={r:0,b:0,g:0},_s=new Ht,zg=new De;function kg(s,e,t,n,i,r,o){let a=new Re(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function g(v){let _=!1,w=x(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){let w=x(_);w&&(w.isCubeTexture||w.mapping===mo)?(h===void 0&&(h=new qe(new $n(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:ys(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_s.copy(_.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(_s)),h.material.toneMapped=lt.getTransfer(w.colorSpace)!==xt,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new qe(new nn(2,2),new rt({name:"BackgroundMaterial",uniforms:ys(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(w.colorSpace)!==xt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(_c,Zl(s)),n.buffers.color.setClear(_c.r,_c.g,_c.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:m,dispose:y}}function Vg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,R,D,N,k){let W=!1,I=u(N,D,R);r!==I&&(r=I,l(r.object)),W=f(S,N,D,k),W&&x(S,N,D,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(S,R,D,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,R,D){let N=D.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let W=k[R.id];W===void 0&&(W={},k[R.id]=W);let I=W[N];return I===void 0&&(I=d(c()),W[N]=I),I}function d(S){let R=[],D=[],N=[];for(let k=0;k<t;k++)R[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,R,D,N){let k=r.attributes,W=R.attributes,I=0,X=D.getAttributes();for(let P in X)if(X[P].location>=0){let B=k[P],K=W[P];if(K===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),B===void 0||B.attribute!==K||K&&B.data!==K.data)return!0;I++}return r.attributesNum!==I||r.index!==N}function x(S,R,D,N){let k={},W=R.attributes,I=0,X=D.getAttributes();for(let P in X)if(X[P].location>=0){let B=W[P];B===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(B=S.instanceColor));let K={};K.attribute=B,B&&B.data&&(K.data=B.data),k[P]=K,I++}r.attributes=k,r.attributesNum=I,r.index=N}function g(){let S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let D=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;D[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),k[S]!==R&&(s.vertexAttribDivisor(S,R),k[S]=R)}function y(){let S=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==S[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function v(S,R,D,N,k,W,I){I===!0?s.vertexAttribIPointer(S,R,D,k,W):s.vertexAttribPointer(S,R,D,N,k,W)}function _(S,R,D,N){g();let k=N.attributes,W=D.getAttributes(),I=R.defaultAttributeValues;for(let X in W){let P=W[X];if(P.location>=0){let U=k[X];if(U===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(U=S.instanceColor)),U!==void 0){let B=U.normalized,K=U.itemSize,V=e.get(U);if(V===void 0)continue;let Q=V.buffer,te=V.type,oe=V.bytesPerElement,Y=te===s.INT||te===s.UNSIGNED_INT||U.gpuType===za;if(U.isInterleavedBufferAttribute){let G=U.data,J=G.stride,_e=U.offset;if(G.isInstancedInterleavedBuffer){for(let ve=0;ve<P.locationSize;ve++)p(P.location+ve,G.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ve=0;ve<P.locationSize;ve++)m(P.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let ve=0;ve<P.locationSize;ve++)v(P.location+ve,K/P.locationSize,te,B,J*oe,(_e+K/P.locationSize*ve)*oe,Y)}else{if(U.isInstancedBufferAttribute){for(let G=0;G<P.locationSize;G++)p(P.location+G,U.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let G=0;G<P.locationSize;G++)m(P.location+G);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let G=0;G<P.locationSize;G++)v(P.location+G,K/P.locationSize,te,B,K*oe,K/P.locationSize*G*oe,Y)}}else if(I!==void 0){let B=I[X];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(P.location,B);break;case 3:s.vertexAttrib3fv(P.location,B);break;case 4:s.vertexAttrib4fv(P.location,B);break;default:s.vertexAttrib1fv(P.location,B)}}}}y()}function w(){C();for(let S in n){let R=n[S];for(let D in R){let N=R[D];for(let k in N)h(N[k].object),delete N[k];delete R[D]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let D in R){let N=R[D];for(let k in N)h(N[k].object),delete N[k];delete R[D]}delete n[S.id]}function T(S){for(let R in n){let D=n[R];if(D[S.id]===void 0)continue;let N=D[S.id];for(let k in N)h(N[k].object),delete N[k];delete D[S.id]}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Gg(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==on&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Wn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gn&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function Wg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=h(x,d,v,f);for(let w=0;w!==v;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==g;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Xg(s){let e=new WeakMap;function t(o,a){return a===Fa?o.mapping=xs:a===Oa&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Oa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ir(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ji=4,Qf=[.125,.215,.35,.446,.526,.582],Ms=20,qg=256,Mo=new wi,ed=new Re,eu=null,tu=0,nu=0,iu=!1,Yg=new F,Mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Yg}=r;eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(eu,tu,nu),this._renderer.xr.enabled=iu,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:Xn,format:on,colorSpace:Ot,depthBuffer:!1},i=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=jg(r)),this._blurMaterial=Kg(r,e,t),this._ggxMaterial=Zg(r,e,t)}return i}_compileMaterial(e){let t=new qe(new st,e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,n,i,r){let c=new yt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ed),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qe(new $n,new Wt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(ed),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;pr(i,_*w,v>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===xs||e.mapping===gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Mo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-ji?n-x+ji:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,pr(r,m,p,3*g,2*g),i.setRenderTarget(r),i.render(a,Mo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,pr(e,m,p,3*g,2*g),i.setRenderTarget(e),i.render(a,Mo)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Ms;m>Ms&&Ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let p=[],y=0;for(let T=0;T<Ms;++T){let C=T/g,A=Math.exp(-C*C/2);p.push(A),T===0?y+=A:T<m&&(y+=2*A)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let _=this._sizeLods[i],w=3*_*(i>v-ji?i-v+ji:0),b=4*(this._cubeSize-_);pr(t,w,b,3*_,2*_),c.setRenderTarget(t),c.render(u,Mo)}};function jg(s){let e=[],t=[],n=[],i=s,r=s-ji+1+Qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ji?c=Qf[o-s+ji-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*f),v=new Float32Array(m*x*f),_=new Float32Array(p*x*f);for(let b=0;b<f;b++){let T=b%3*2/3-1,C=b>2?0:-1,A=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(A,g*x*b),v.set(d,m*x*b);let S=[b,b,b,b,b,b];_.set(S,p*x*b)}let w=new st;w.setAttribute("position",new Ge(y,g)),w.setAttribute("uv",new Ge(v,m)),w.setAttribute("faceIndex",new Ge(_,p)),n.push(new qe(w,null)),i>ji&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function td(s,e,t){let n=new Gt(s,e,t);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zg(s,e,t){return new rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Kg(s,e,t){let n=new Float32Array(Ms),i=new F(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function nd(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function id(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function $g(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fa||c===Oa,h=c===xs||c===gs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Mc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Mc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Js("WebGLRenderer: "+n+" extension not supported."),i}}}function Qg(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],b=y[v+1],T=y[v+2];d.push(w,b,b,T,T,w)}}else if(x!==void 0){let y=x.array;g=x.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,b=v+1,T=v+2;d.push(w,b,b,T,T,w)}}else return;let m=new(Yl(d)?Wr:Hr)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ev(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,x){x!==0&&(s.drawElementsInstanced(n,f,r,d*o,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=f[y]*g[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nv(s,e,t){let n=new WeakMap,i=new je;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*u),T=new Gr(b,_,w,u);T.type=gn,T.needsUpdate=!0;let C=v*4;for(let S=0;S<u;S++){let R=m[S],D=p[S],N=y[S],k=_*w*4*S;for(let W=0;W<R.count;W++){let I=W*C;f===!0&&(i.fromBufferAttribute(R,W),b[k+I+0]=i.x,b[k+I+1]=i.y,b[k+I+2]=i.z,b[k+I+3]=0),x===!0&&(i.fromBufferAttribute(D,W),b[k+I+4]=i.x,b[k+I+5]=i.y,b[k+I+6]=i.z,b[k+I+7]=0),g===!0&&(i.fromBufferAttribute(N,W),b[k+I+8]=i.x,b[k+I+9]=i.y,b[k+I+10]=i.z,b[k+I+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new Be(_,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Md=new Tt,sd=new Qr(1,1),Sd=new Gr,wd=new er,Td=new Yr,rd=[],od=[],ad=new Float32Array(16),cd=new Float32Array(9),ld=new Float32Array(4);function xr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=rd[i];if(r===void 0&&(r=new Float32Array(i),rd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Tc(s,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function cv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;ld.set(n),s.uniformMatrix2fv(this.addr,!1,ld),kt(t,n)}}function lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;cd.set(n),s.uniformMatrix3fv(this.addr,!1,cd),kt(t,n)}}function uv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;ad.set(n),s.uniformMatrix4fv(this.addr,!1,ad),kt(t,n)}}function hv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function mv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(sd.compareFunction=Xl,r=sd):r=Md,t.setTexture2D(e||r,i)}function _v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wd,i)}function bv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Td,i)}function Mv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sd,i)}function Sv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return cv;case 35675:return lv;case 35676:return uv;case 5124:case 35670:return hv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return xv;case 36295:return gv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Mv}}function wv(s,e){s.uniform1fv(this.addr,e)}function Tv(s,e){let t=xr(e,this.size,2);s.uniform2fv(this.addr,t)}function Av(s,e){let t=xr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ev(s,e){let t=xr(e,this.size,4);s.uniform4fv(this.addr,t)}function Cv(s,e){let t=xr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Rv(s,e){let t=xr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iv(s,e){let t=xr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Pv(s,e){s.uniform1iv(this.addr,e)}function Lv(s,e){s.uniform2iv(this.addr,e)}function Dv(s,e){s.uniform3iv(this.addr,e)}function Uv(s,e){s.uniform4iv(this.addr,e)}function Nv(s,e){s.uniform1uiv(this.addr,e)}function Fv(s,e){s.uniform2uiv(this.addr,e)}function Ov(s,e){s.uniform3uiv(this.addr,e)}function Bv(s,e){s.uniform4uiv(this.addr,e)}function zv(s,e,t){let n=this.cache,i=e.length,r=Tc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Md,r[o])}function kv(s,e,t){let n=this.cache,i=e.length,r=Tc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||wd,r[o])}function Vv(s,e,t){let n=this.cache,i=e.length,r=Tc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Td,r[o])}function Gv(s,e,t){let n=this.cache,i=e.length,r=Tc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Sd,r[o])}function Hv(s){switch(s){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Nv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sv(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function ud(s,e){s.seq.push(e),s.map[e.id]=e}function Wv(s,e,t){let n=s.name,i=n.length;for(su.lastIndex=0;;){let r=su.exec(n),o=su.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ud(t,l===void 0?new ru(a,s,e):new ou(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new au(a),ud(t,u)),t=u}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Wv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function hd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Xv=37297,qv=0;function Yv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fd=new et;function jv(s){lt._getMatrix(fd,lt.workingColorSpace,s);let e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yv(s.getShaderSource(e),a)}else return r}function Zv(s,e){let t=jv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kv(s,e){let t;switch(e){case Rf:t="Linear";break;case If:t="Reinhard";break;case Pf:t="Cineon";break;case Lf:t="ACESFilmic";break;case Uf:t="AgX";break;case Nf:t="Neutral";break;case Df:t="Custom";break;default:Ve("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new F;function $v(){lt.getLuminanceCoefficients(bc);let s=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Qv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ey(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function So(s){return s!==""}function pd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(s){return s.replace(ty,iy)}var ny=new Map;function iy(s,e){let t=nt[e];if(t===void 0){let n=ny.get(e);if(n!==void 0)t=nt[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cu(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(s){return s.replace(sy,ry)}function ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function oy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xs:case gs:e="ENVMAP_TYPE_CUBE";break;case mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cy(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function ly(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case po:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Cf:e="ENVMAP_BLENDING_ADD";break}return e}function uy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=oy(t),l=ay(t),h=cy(t),u=ly(t),d=uy(t),f=Jv(t),x=Qv(r),g=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(So).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(So).join(`
`),p.length>0&&(p+=`
`)):(m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=cu(o),o=pd(o,t),o=md(o,t),a=cu(a),a=pd(a,t),a=md(a,t),o=xd(o),a=xd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,w=hd(i,i.VERTEX_SHADER,v),b=hd(i,i.FRAGMENT_SHADER,_);i.attachShader(g,w),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(w)||"",k=i.getShaderInfoLog(b)||"",W=D.trim(),I=N.trim(),X=k.trim(),P=!0,U=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,w,b);else{let B=dd(i,w,"vertex"),K=dd(i,b,"fragment");it("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+B+`
`+K)}else W!==""?Ve("WebGLProgram: Program Info Log:",W):(I===""||X==="")&&(U=!1);U&&(R.diagnostics={runnable:P,programLog:W,vertexShader:{log:I,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(w),i.deleteShader(b),C=new mr(i,g),A=ey(i,g)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,Xv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}var fy=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function dy(s,e,t,n,i,r,o){let a=new tr,c=new lu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,S,R,D,N){let k=D.fog,W=N.geometry,I=A.isMeshStandardMaterial?D.environment:null,X=(A.isMeshStandardMaterial?t:e).get(A.envMap||I),P=X&&X.mapping===mo?X.image.height:null,U=x[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&Ve("WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let B=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,K=B!==void 0?B.length:0,V=0;W.morphAttributes.position!==void 0&&(V=1),W.morphAttributes.normal!==void 0&&(V=2),W.morphAttributes.color!==void 0&&(V=3);let Q,te,oe,Y;if(U){let gt=ri[U];Q=gt.vertexShader,te=gt.fragmentShader}else Q=A.vertexShader,te=A.fragmentShader,c.update(A),oe=c.getVertexShaderID(A),Y=c.getFragmentShaderID(A);let G=s.getRenderTarget(),J=s.state.buffers.depth.getReversed(),_e=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,Ie=!!A.map,we=!!A.matcap,Ee=!!X,ke=!!A.aoMap,q=!!A.lightMap,He=!!A.bumpMap,ce=!!A.normalMap,de=!!A.displacementMap,ge=!!A.emissiveMap,Le=!!A.metalnessMap,le=!!A.roughnessMap,Z=A.anisotropy>0,E=A.clearcoat>0,M=A.dispersion>0,H=A.iridescence>0,ee=A.sheen>0,ue=A.transmission>0,re=Z&&!!A.anisotropyMap,O=E&&!!A.clearcoatMap,z=E&&!!A.clearcoatNormalMap,ne=E&&!!A.clearcoatRoughnessMap,ae=H&&!!A.iridescenceMap,$=H&&!!A.iridescenceThicknessMap,me=ee&&!!A.sheenColorMap,Ae=ee&&!!A.sheenRoughnessMap,Te=!!A.specularMap,be=!!A.specularColorMap,Ue=!!A.specularIntensityMap,j=ue&&!!A.transmissionMap,pe=ue&&!!A.thicknessMap,ye=!!A.gradientMap,Se=!!A.alphaMap,Me=A.alphaTest>0,xe=!!A.alphaHash,Oe=!!A.extensions,Ke=Ai;A.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ke=s.toneMapping);let St={shaderID:U,shaderType:A.type,shaderName:A.name,vertexShader:Q,fragmentShader:te,defines:A.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:_e,instancingColor:_e&&N.instanceColor!==null,instancingMorph:_e&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ot,alphaToCoverage:!!A.alphaToCoverage,map:Ie,matcap:we,envMap:Ee,envMapMode:Ee&&X.mapping,envMapCubeUVHeight:P,aoMap:ke,lightMap:q,bumpMap:He,normalMap:ce,displacementMap:d&&de,emissiveMap:ge,normalMapObjectSpace:ce&&A.normalMapType===kf,normalMapTangentSpace:ce&&A.normalMapType===bo,metalnessMap:Le,roughnessMap:le,anisotropy:Z,anisotropyMap:re,clearcoat:E,clearcoatMap:O,clearcoatNormalMap:z,clearcoatRoughnessMap:ne,dispersion:M,iridescence:H,iridescenceMap:ae,iridescenceThicknessMap:$,sheen:ee,sheenColorMap:me,sheenRoughnessMap:Ae,specularMap:Te,specularColorMap:be,specularIntensityMap:Ue,transmission:ue,transmissionMap:j,thicknessMap:pe,gradientMap:ye,opaque:A.transparent===!1&&A.blending===rs&&A.alphaToCoverage===!1,alphaMap:Se,alphaTest:Me,alphaHash:xe,combine:A.combine,mapUv:Ie&&g(A.map.channel),aoMapUv:ke&&g(A.aoMap.channel),lightMapUv:q&&g(A.lightMap.channel),bumpMapUv:He&&g(A.bumpMap.channel),normalMapUv:ce&&g(A.normalMap.channel),displacementMapUv:de&&g(A.displacementMap.channel),emissiveMapUv:ge&&g(A.emissiveMap.channel),metalnessMapUv:Le&&g(A.metalnessMap.channel),roughnessMapUv:le&&g(A.roughnessMap.channel),anisotropyMapUv:re&&g(A.anisotropyMap.channel),clearcoatMapUv:O&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:z&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:$&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(A.sheenRoughnessMap.channel),specularMapUv:Te&&g(A.specularMap.channel),specularColorMapUv:be&&g(A.specularColorMap.channel),specularIntensityMapUv:Ue&&g(A.specularIntensityMap.channel),transmissionMapUv:j&&g(A.transmissionMap.channel),thicknessMapUv:pe&&g(A.thicknessMap.channel),alphaMapUv:Se&&g(A.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ce||Z),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Ie||Se),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:V,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Ie&&A.map.isVideoTexture===!0&&lt.getTransfer(A.map.colorSpace)===xt,decodeVideoTextureEmissive:ge&&A.emissiveMap.isVideoTexture===!0&&lt.getTransfer(A.emissiveMap.colorSpace)===xt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===At,flipSided:A.side===sn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Oe&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&A.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let R in A.defines)S.push(R),S.push(A.defines[R]);return A.isRawShaderMaterial===!1&&(y(S,A),v(S,A),S.push(s.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function v(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function _(A){let S=x[A.type],R;if(S){let D=ri[S];R=dr.clone(D.uniforms)}else R=A.uniforms;return R}function w(A,S){let R;for(let D=0,N=h.length;D<N;D++){let k=h[D];if(k.cacheKey===S){R=k,++R.usedTimes;break}}return R===void 0&&(R=new hy(s,S,A,r),h.push(R)),R}function b(A){if(--A.usedTimes===0){let S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function T(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function py(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function my(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function vd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,x,g,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||my),n.length>1&&n.sort(d||vd),i.length>1&&i.sort(d||vd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function xy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new yd,s.set(n,[o])):i>=r.length?(o=new yd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function gy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Re};break;case"SpotLight":t={position:new F,direction:new F,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function vy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var yy=0;function _y(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function by(s){let e=new gy,t=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new De,o=new De;function a(l){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,y=0,v=0,_=0,w=0,b=0,T=0;l.sort(_y);for(let A=0,S=l.length;A<S;A++){let R=l[A],D=R.color,N=R.intensity,k=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,d+=D.b*N;else if(R.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(R.sh.coefficients[I],N);T++}else if(R.isDirectionalLight){let I=e.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,P=t.get(R);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize=X.mapSize,n.directionalShadow[f]=P,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=I,f++}else if(R.isSpotLight){let I=e.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(D).multiplyScalar(N),I.distance=k,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,n.spot[g]=I;let X=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,X.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[g]=X.matrix,R.castShadow){let P=t.get(R);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize=X.mapSize,n.spotShadow[g]=P,n.spotShadowMap[g]=W,_++}g++}else if(R.isRectAreaLight){let I=e.get(R);I.color.copy(D).multiplyScalar(N),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=I,m++}else if(R.isPointLight){let I=e.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){let X=R.shadow,P=t.get(R);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize=X.mapSize,P.shadowCameraNear=X.camera.near,P.shadowCameraFar=X.camera.far,n.pointShadow[x]=P,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=R.shadow.matrix,v++}n.point[x]=I,x++}else if(R.isHemisphereLight){let I=e.get(R);I.skyColor.copy(R.color).multiplyScalar(N),I.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=I,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=f,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=T,n.version=yy++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function _d(s){let e=new by(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function My(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new _d(s),e.set(i,[a])):r>=o.length?(a=new _d(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function Ty(s,e,t){let n=new Jn,i=new Be,r=new Be,o=new je,a=new va({depthPacking:zf}),c=new ya,l={},h=t.maxTextureSize,u={[Hn]:sn,[sn]:Hn,[At]:At},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new st;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new qe(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let p=this.type;this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let A=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ln),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==si&&this.type===si,k=p===si&&this.type!==si;for(let W=0,I=b.length;W<I;W++){let X=b[W],P=X.shadow;if(P===void 0){Ve("WebGLShadowMap:",X,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let U=P.getFrameExtents();if(i.multiply(U),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,P.mapSize.y=r.y)),P.map===null||N===!0||k===!0){let K=this.type!==si?{minFilter:Ft,magFilter:Ft}:{};P.map!==null&&P.map.dispose(),P.map=new Gt(i.x,i.y,K),P.map.texture.name=X.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let B=P.getViewportCount();for(let K=0;K<B;K++){let V=P.getViewport(K);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),D.viewport(o),P.updateMatrices(X,K),n=P.getFrustum(),_(T,C,P.camera,X,this.type)}P.isPointLightShadow!==!0&&this.type===si&&y(P,C),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(A,S,R)};function y(b,T){let C=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Gt(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,f,g,null)}function v(b,T,C,A){let S=null,R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=S.uuid,N=T.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let W=k[N];W===void 0&&(W=S.clone(),k[N]=W,T.addEventListener("dispose",w)),S=W}if(S.visible=T.visible,S.wireframe=T.wireframe,A===si?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=s.properties.get(S);D.light=C}return S}function _(b,T,C,A,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===si)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let N=e.update(b),k=b.material;if(Array.isArray(k)){let W=N.groups;for(let I=0,X=W.length;I<X;I++){let P=W[I],U=k[P.materialIndex];if(U&&U.visible){let B=v(b,U,A,S);b.onBeforeShadow(s,b,T,C,N,B,P),s.renderBufferDirect(C,null,N,B,b,P),b.onAfterShadow(s,b,T,C,N,B,P)}}}else if(k.visible){let W=v(b,k,A,S);b.onBeforeShadow(s,b,T,C,N,W,null),s.renderBufferDirect(C,null,N,W,b,null),b.onAfterShadow(s,b,T,C,N,W,null)}}let D=b.children;for(let N=0,k=D.length;N<k;N++)_(D[N],T,C,A,S)}function w(b){b.target.removeEventListener("dispose",w);for(let C in l){let A=l[C],S=b.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var Ay={[Ra]:Ia,[Pa]:Ua,[La]:Na,[os]:Da,[Ia]:Ra,[Ua]:Pa,[Na]:La,[Da]:os};function Ey(s,e){function t(){let j=!1,pe=new je,ye=null,Se=new je(0,0,0,0);return{setMask:function(Me){ye!==Me&&!j&&(s.colorMask(Me,Me,Me,Me),ye=Me)},setLocked:function(Me){j=Me},setClear:function(Me,xe,Oe,Ke,St){St===!0&&(Me*=Ke,xe*=Ke,Oe*=Ke),pe.set(Me,xe,Oe,Ke),Se.equals(pe)===!1&&(s.clearColor(Me,xe,Oe,Ke),Se.copy(pe))},reset:function(){j=!1,ye=null,Se.set(-1,0,0,0)}}}function n(){let j=!1,pe=!1,ye=null,Se=null,Me=null;return{setReversed:function(xe){if(pe!==xe){let Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),pe=xe;let Ke=Me;Me=null,this.setClear(Ke)}},getReversed:function(){return pe},setTest:function(xe){xe?G(s.DEPTH_TEST):J(s.DEPTH_TEST)},setMask:function(xe){ye!==xe&&!j&&(s.depthMask(xe),ye=xe)},setFunc:function(xe){if(pe&&(xe=Ay[xe]),Se!==xe){switch(xe){case Ra:s.depthFunc(s.NEVER);break;case Ia:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case La:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Ua:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=xe}},setLocked:function(xe){j=xe},setClear:function(xe){Me!==xe&&(pe&&(xe=1-xe),s.clearDepth(xe),Me=xe)},reset:function(){j=!1,ye=null,Se=null,Me=null,pe=!1}}}function i(){let j=!1,pe=null,ye=null,Se=null,Me=null,xe=null,Oe=null,Ke=null,St=null;return{setTest:function(gt){j||(gt?G(s.STENCIL_TEST):J(s.STENCIL_TEST))},setMask:function(gt){pe!==gt&&!j&&(s.stencilMask(gt),pe=gt)},setFunc:function(gt,jn,On){(ye!==gt||Se!==jn||Me!==On)&&(s.stencilFunc(gt,jn,On),ye=gt,Se=jn,Me=On)},setOp:function(gt,jn,On){(xe!==gt||Oe!==jn||Ke!==On)&&(s.stencilOp(gt,jn,On),xe=gt,Oe=jn,Ke=On)},setLocked:function(gt){j=gt},setClear:function(gt){St!==gt&&(s.clearStencil(gt),St=gt)},reset:function(){j=!1,pe=null,ye=null,Se=null,Me=null,xe=null,Oe=null,Ke=null,St=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,_=null,w=null,b=null,T=new Re(0,0,0),C=0,A=!1,S=null,R=null,D=null,N=null,k=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,X=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),I=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),I=X>=2);let U=null,B={},K=s.getParameter(s.SCISSOR_BOX),V=s.getParameter(s.VIEWPORT),Q=new je().fromArray(K),te=new je().fromArray(V);function oe(j,pe,ye,Se){let Me=new Uint8Array(4),xe=s.createTexture();s.bindTexture(j,xe),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<ye;Oe++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(pe+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return xe}let Y={};Y[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(os),He(!1),ce(Dl),G(s.CULL_FACE),ke(Ln);function G(j){h[j]!==!0&&(s.enable(j),h[j]=!0)}function J(j){h[j]!==!1&&(s.disable(j),h[j]=!1)}function _e(j,pe){return u[j]!==pe?(s.bindFramebuffer(j,pe),u[j]=pe,j===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pe),j===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function ve(j,pe){let ye=f,Se=!1;if(j){ye=d.get(pe),ye===void 0&&(ye=[],d.set(pe,ye));let Me=j.textures;if(ye.length!==Me.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Oe=Me.length;xe<Oe;xe++)ye[xe]=s.COLOR_ATTACHMENT0+xe;ye.length=Me.length,Se=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,Se=!0);Se&&s.drawBuffers(ye)}function Ie(j){return x!==j?(s.useProgram(j),x=j,!0):!1}let we={[ki]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[df]:s.FUNC_REVERSE_SUBTRACT};we[pf]=s.MIN,we[Ca]=s.MAX;let Ee={[mf]:s.ZERO,[fo]:s.ONE,[xf]:s.SRC_COLOR,[ua]:s.SRC_ALPHA,[Mf]:s.SRC_ALPHA_SATURATE,[_f]:s.DST_COLOR,[vf]:s.DST_ALPHA,[gf]:s.ONE_MINUS_SRC_COLOR,[ha]:s.ONE_MINUS_SRC_ALPHA,[bf]:s.ONE_MINUS_DST_COLOR,[yf]:s.ONE_MINUS_DST_ALPHA,[Sf]:s.CONSTANT_COLOR,[wf]:s.ONE_MINUS_CONSTANT_COLOR,[Tf]:s.CONSTANT_ALPHA,[Af]:s.ONE_MINUS_CONSTANT_ALPHA};function ke(j,pe,ye,Se,Me,xe,Oe,Ke,St,gt){if(j===Ln){g===!0&&(J(s.BLEND),g=!1);return}if(g===!1&&(G(s.BLEND),g=!0),j!==Ea){if(j!==m||gt!==A){if((p!==ki||_!==ki)&&(s.blendEquation(s.FUNC_ADD),p=ki,_=ki),gt)switch(j){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ms:s.blendFunc(s.ONE,s.ONE);break;case Nl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:it("WebGLState: Invalid blending: ",j);break}else switch(j){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nl:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",j);break}y=null,v=null,w=null,b=null,T.set(0,0,0),C=0,m=j,A=gt}return}Me=Me||pe,xe=xe||ye,Oe=Oe||Se,(pe!==p||Me!==_)&&(s.blendEquationSeparate(we[pe],we[Me]),p=pe,_=Me),(ye!==y||Se!==v||xe!==w||Oe!==b)&&(s.blendFuncSeparate(Ee[ye],Ee[Se],Ee[xe],Ee[Oe]),y=ye,v=Se,w=xe,b=Oe),(Ke.equals(T)===!1||St!==C)&&(s.blendColor(Ke.r,Ke.g,Ke.b,St),T.copy(Ke),C=St),m=j,A=!1}function q(j,pe){j.side===At?J(s.CULL_FACE):G(s.CULL_FACE);let ye=j.side===sn;pe&&(ye=!ye),He(ye),j.blending===rs&&j.transparent===!1?ke(Ln):ke(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Se=j.stencilWrite;a.setTest(Se),Se&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ge(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):J(s.SAMPLE_ALPHA_TO_COVERAGE)}function He(j){S!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),S=j)}function ce(j){j!==lf?(G(s.CULL_FACE),j!==R&&(j===Dl?s.cullFace(s.BACK):j===uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):J(s.CULL_FACE),R=j}function de(j){j!==D&&(I&&s.lineWidth(j),D=j)}function ge(j,pe,ye){j?(G(s.POLYGON_OFFSET_FILL),(N!==pe||k!==ye)&&(s.polygonOffset(pe,ye),N=pe,k=ye)):J(s.POLYGON_OFFSET_FILL)}function Le(j){j?G(s.SCISSOR_TEST):J(s.SCISSOR_TEST)}function le(j){j===void 0&&(j=s.TEXTURE0+W-1),U!==j&&(s.activeTexture(j),U=j)}function Z(j,pe,ye){ye===void 0&&(U===null?ye=s.TEXTURE0+W-1:ye=U);let Se=B[ye];Se===void 0&&(Se={type:void 0,texture:void 0},B[ye]=Se),(Se.type!==j||Se.texture!==pe)&&(U!==ye&&(s.activeTexture(ye),U=ye),s.bindTexture(j,pe||Y[j]),Se.type=j,Se.texture=pe)}function E(){let j=B[U];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function ee(){try{s.texSubImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function ue(){try{s.texSubImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function O(){try{s.compressedTexSubImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function z(){try{s.texStorage2D(...arguments)}catch(j){j("WebGLState:",j)}}function ne(){try{s.texStorage3D(...arguments)}catch(j){j("WebGLState:",j)}}function ae(){try{s.texImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function $(){try{s.texImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function me(j){Q.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Q.copy(j))}function Ae(j){te.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),te.copy(j))}function Te(j,pe){let ye=l.get(pe);ye===void 0&&(ye=new WeakMap,l.set(pe,ye));let Se=ye.get(j);Se===void 0&&(Se=s.getUniformBlockIndex(pe,j.name),ye.set(j,Se))}function be(j,pe){let Se=l.get(pe).get(j);c.get(pe)!==Se&&(s.uniformBlockBinding(pe,Se,j.__bindingPointIndex),c.set(pe,Se))}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},U=null,B={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,_=null,w=null,b=null,T=new Re(0,0,0),C=0,A=!1,S=null,R=null,D=null,N=null,k=null,Q.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:J,bindFramebuffer:_e,drawBuffers:ve,useProgram:Ie,setBlending:ke,setMaterial:q,setFlipSided:He,setCullFace:ce,setLineWidth:de,setPolygonOffset:ge,setScissorTest:Le,activeTexture:le,bindTexture:Z,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:ae,texImage3D:$,updateUBOMapping:Te,uniformBlockBinding:be,texStorage2D:z,texStorage3D:ne,texSubImage2D:ee,texSubImage3D:ue,compressedTexSubImage2D:re,compressedTexSubImage3D:O,scissor:me,viewport:Ae,reset:Ue}}function Cy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return f?new OffscreenCanvas(E,M):Ks("canvas")}function g(E,M,H){let ee=1,ue=Z(E);if((ue.width>H||ue.height>H)&&(ee=H/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(ee*ue.width),O=Math.floor(ee*ue.height);u===void 0&&(u=x(re,O));let z=M?x(re,O):u;return z.width=re,z.height=O,z.getContext("2d").drawImage(E,0,0,re,O),Ve("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+re+"x"+O+")."),z}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(E,M,H,ee,ue=!1){if(E!==null){if(s[E]!==void 0)return s[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let re=M;if(M===s.RED&&(H===s.FLOAT&&(re=s.R32F),H===s.HALF_FLOAT&&(re=s.R16F),H===s.UNSIGNED_BYTE&&(re=s.R8)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.R8UI),H===s.UNSIGNED_SHORT&&(re=s.R16UI),H===s.UNSIGNED_INT&&(re=s.R32UI),H===s.BYTE&&(re=s.R8I),H===s.SHORT&&(re=s.R16I),H===s.INT&&(re=s.R32I)),M===s.RG&&(H===s.FLOAT&&(re=s.RG32F),H===s.HALF_FLOAT&&(re=s.RG16F),H===s.UNSIGNED_BYTE&&(re=s.RG8)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.RG8UI),H===s.UNSIGNED_SHORT&&(re=s.RG16UI),H===s.UNSIGNED_INT&&(re=s.RG32UI),H===s.BYTE&&(re=s.RG8I),H===s.SHORT&&(re=s.RG16I),H===s.INT&&(re=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.RGB8UI),H===s.UNSIGNED_SHORT&&(re=s.RGB16UI),H===s.UNSIGNED_INT&&(re=s.RGB32UI),H===s.BYTE&&(re=s.RGB8I),H===s.SHORT&&(re=s.RGB16I),H===s.INT&&(re=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),H===s.UNSIGNED_INT&&(re=s.RGBA32UI),H===s.BYTE&&(re=s.RGBA8I),H===s.SHORT&&(re=s.RGBA16I),H===s.INT&&(re=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(re=s.R11F_G11F_B10F)),M===s.RGBA){let O=ue?zr:lt.getTransfer(ee);H===s.FLOAT&&(re=s.RGBA32F),H===s.HALF_FLOAT&&(re=s.RGBA16F),H===s.UNSIGNED_BYTE&&(re=O===xt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(E,M){let H;return E?M===null||M===Yi||M===lr?H=s.DEPTH24_STENCIL8:M===gn?H=s.DEPTH32F_STENCIL8:M===cr&&(H=s.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===lr?H=s.DEPTH_COMPONENT24:M===gn?H=s.DEPTH_COMPONENT32F:M===cr&&(H=s.DEPTH_COMPONENT16),H}function w(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==wt?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function b(E){let M=E.target;M.removeEventListener("dispose",b),C(M),M.isVideoTexture&&h.delete(M)}function T(E){let M=E.target;M.removeEventListener("dispose",T),S(M)}function C(E){let M=n.get(E);if(M.__webglInit===void 0)return;let H=E.source,ee=d.get(H);if(ee){let ue=ee[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&A(E),Object.keys(ee).length===0&&d.delete(H)}n.remove(E)}function A(E){let M=n.get(E);s.deleteTexture(M.__webglTexture);let H=E.source,ee=d.get(H);delete ee[M.__cacheKey],o.memory.textures--}function S(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ue=0;ue<M.__webglFramebuffer[ee].length;ue++)s.deleteFramebuffer(M.__webglFramebuffer[ee][ue]);else s.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)s.deleteFramebuffer(M.__webglFramebuffer[ee]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=E.textures;for(let ee=0,ue=H.length;ee<ue;ee++){let re=n.get(H[ee]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(H[ee])}n.remove(E)}let R=0;function D(){R=0}function N(){let E=R;return E>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),R+=1,E}function k(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function W(E,M){let H=n.get(E);if(E.isVideoTexture&&Le(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let ee=E.image;if(ee===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,E,M);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function I(E,M){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Y(H,E,M);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function X(E,M){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Y(H,E,M);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function P(E,M){let H=n.get(E);if(E.version>0&&H.__version!==E.version){G(H,E,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let U={[Kn]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[js]:s.MIRRORED_REPEAT},B={[Ft]:s.NEAREST,[Ba]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[wt]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[rn]:s.LINEAR_MIPMAP_LINEAR},K={[Vf]:s.NEVER,[Yf]:s.ALWAYS,[Gf]:s.LESS,[Xl]:s.LEQUAL,[Hf]:s.EQUAL,[qf]:s.GEQUAL,[Wf]:s.GREATER,[Xf]:s.NOTEQUAL};function V(E,M){if(M.type===gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===wt||M.magFilter===ar||M.magFilter===vs||M.magFilter===rn||M.minFilter===wt||M.minFilter===ar||M.minFilter===vs||M.minFilter===rn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,U[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,U[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,U[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,B[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,B[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,K[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ft||M.minFilter!==vs&&M.minFilter!==rn||M.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Q(E,M){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",b));let ee=M.source,ue=d.get(ee);ue===void 0&&(ue={},d.set(ee,ue));let re=k(M);if(re!==E.__cacheKey){ue[re]===void 0&&(ue[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ue[re].usedTimes++;let O=ue[E.__cacheKey];O!==void 0&&(ue[E.__cacheKey].usedTimes--,O.usedTimes===0&&A(M)),E.__cacheKey=re,E.__webglTexture=ue[re].texture}return H}function te(E,M,H){return Math.floor(Math.floor(E/H)/M)}function oe(E,M,H,ee){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,ee,M.data);else{re.sort(($,me)=>$.start-me.start);let O=0;for(let $=1;$<re.length;$++){let me=re[O],Ae=re[$],Te=me.start+me.count,be=te(Ae.start,M.width,4),Ue=te(me.start,M.width,4);Ae.start<=Te+1&&be===Ue&&te(Ae.start+Ae.count-1,M.width,4)===be?me.count=Math.max(me.count,Ae.start+Ae.count-me.start):(++O,re[O]=Ae)}re.length=O+1;let z=s.getParameter(s.UNPACK_ROW_LENGTH),ne=s.getParameter(s.UNPACK_SKIP_PIXELS),ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let $=0,me=re.length;$<me;$++){let Ae=re[$],Te=Math.floor(Ae.start/4),be=Math.ceil(Ae.count/4),Ue=Te%M.width,j=Math.floor(Te/M.width),pe=be,ye=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,j),t.texSubImage2D(s.TEXTURE_2D,0,Ue,j,pe,ye,H,ee,M.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,z),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,ae)}}function Y(E,M,H){let ee=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=s.TEXTURE_3D);let ue=Q(E,M),re=M.source;t.bindTexture(ee,E.__webglTexture,s.TEXTURE0+H);let O=n.get(re);if(re.version!==O.__version||ue===!0){t.activeTexture(s.TEXTURE0+H);let z=lt.getPrimaries(lt.workingColorSpace),ne=M.colorSpace===Ei?null:lt.getPrimaries(M.colorSpace),ae=M.colorSpace===Ei||z===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let $=g(M.image,!1,i.maxTextureSize);$=le(M,$);let me=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),Te=v(M.internalFormat,me,Ae,M.colorSpace,M.isVideoTexture);V(ee,M);let be,Ue=M.mipmaps,j=M.isVideoTexture!==!0,pe=O.__version===void 0||ue===!0,ye=re.dataReady,Se=w(M,$);if(M.isDepthTexture)Te=_(M.format===ur,M.type),pe&&(j?t.texStorage2D(s.TEXTURE_2D,1,Te,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Te,$.width,$.height,0,me,Ae,null));else if(M.isDataTexture)if(Ue.length>0){j&&pe&&t.texStorage2D(s.TEXTURE_2D,Se,Te,Ue[0].width,Ue[0].height);for(let Me=0,xe=Ue.length;Me<xe;Me++)be=Ue[Me],j?ye&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,be.width,be.height,me,Ae,be.data):t.texImage2D(s.TEXTURE_2D,Me,Te,be.width,be.height,0,me,Ae,be.data);M.generateMipmaps=!1}else j?(pe&&t.texStorage2D(s.TEXTURE_2D,Se,Te,$.width,$.height),ye&&oe(M,$,me,Ae)):t.texImage2D(s.TEXTURE_2D,0,Te,$.width,$.height,0,me,Ae,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){j&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,Te,Ue[0].width,Ue[0].height,$.depth);for(let Me=0,xe=Ue.length;Me<xe;Me++)if(be=Ue[Me],M.format!==on)if(me!==null)if(j){if(ye)if(M.layerUpdates.size>0){let Oe=Ql(be.width,be.height,M.format,M.type);for(let Ke of M.layerUpdates){let St=be.data.subarray(Ke*Oe/be.data.BYTES_PER_ELEMENT,(Ke+1)*Oe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,Ke,be.width,be.height,1,me,St)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,be.width,be.height,$.depth,me,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,Te,be.width,be.height,$.depth,0,be.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,be.width,be.height,$.depth,me,Ae,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,Te,be.width,be.height,$.depth,0,me,Ae,be.data)}else{j&&pe&&t.texStorage2D(s.TEXTURE_2D,Se,Te,Ue[0].width,Ue[0].height);for(let Me=0,xe=Ue.length;Me<xe;Me++)be=Ue[Me],M.format!==on?me!==null?j?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,be.width,be.height,me,be.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,Te,be.width,be.height,0,be.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?ye&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,be.width,be.height,me,Ae,be.data):t.texImage2D(s.TEXTURE_2D,Me,Te,be.width,be.height,0,me,Ae,be.data)}else if(M.isDataArrayTexture)if(j){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,Te,$.width,$.height,$.depth),ye)if(M.layerUpdates.size>0){let Me=Ql($.width,$.height,M.format,M.type);for(let xe of M.layerUpdates){let Oe=$.data.subarray(xe*Me/$.data.BYTES_PER_ELEMENT,(xe+1)*Me/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,$.width,$.height,1,me,Ae,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,me,Ae,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,$.width,$.height,$.depth,0,me,Ae,$.data);else if(M.isData3DTexture)j?(pe&&t.texStorage3D(s.TEXTURE_3D,Se,Te,$.width,$.height,$.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,me,Ae,$.data)):t.texImage3D(s.TEXTURE_3D,0,Te,$.width,$.height,$.depth,0,me,Ae,$.data);else if(M.isFramebufferTexture){if(pe)if(j)t.texStorage2D(s.TEXTURE_2D,Se,Te,$.width,$.height);else{let Me=$.width,xe=$.height;for(let Oe=0;Oe<Se;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Te,Me,xe,0,me,Ae,null),Me>>=1,xe>>=1}}else if(Ue.length>0){if(j&&pe){let Me=Z(Ue[0]);t.texStorage2D(s.TEXTURE_2D,Se,Te,Me.width,Me.height)}for(let Me=0,xe=Ue.length;Me<xe;Me++)be=Ue[Me],j?ye&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,me,Ae,be):t.texImage2D(s.TEXTURE_2D,Me,Te,me,Ae,be);M.generateMipmaps=!1}else if(j){if(pe){let Me=Z($);t.texStorage2D(s.TEXTURE_2D,Se,Te,Me.width,Me.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ae,$)}else t.texImage2D(s.TEXTURE_2D,0,Te,me,Ae,$);m(M)&&p(ee),O.__version=re.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function G(E,M,H){if(M.image.length!==6)return;let ee=Q(E,M),ue=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+H);let re=n.get(ue);if(ue.version!==re.__version||ee===!0){t.activeTexture(s.TEXTURE0+H);let O=lt.getPrimaries(lt.workingColorSpace),z=M.colorSpace===Ei?null:lt.getPrimaries(M.colorSpace),ne=M.colorSpace===Ei||O===z?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ae=M.isCompressedTexture||M.image[0].isCompressedTexture,$=M.image[0]&&M.image[0].isDataTexture,me=[];for(let xe=0;xe<6;xe++)!ae&&!$?me[xe]=g(M.image[xe],!0,i.maxCubemapSize):me[xe]=$?M.image[xe].image:M.image[xe],me[xe]=le(M,me[xe]);let Ae=me[0],Te=r.convert(M.format,M.colorSpace),be=r.convert(M.type),Ue=v(M.internalFormat,Te,be,M.colorSpace),j=M.isVideoTexture!==!0,pe=re.__version===void 0||ee===!0,ye=ue.dataReady,Se=w(M,Ae);V(s.TEXTURE_CUBE_MAP,M);let Me;if(ae){j&&pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Ue,Ae.width,Ae.height);for(let xe=0;xe<6;xe++){Me=me[xe].mipmaps;for(let Oe=0;Oe<Me.length;Oe++){let Ke=Me[Oe];M.format!==on?Te!==null?j?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Ke.width,Ke.height,Te,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,Ue,Ke.width,Ke.height,0,Ke.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Ke.width,Ke.height,Te,be,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,Ue,Ke.width,Ke.height,0,Te,be,Ke.data)}}}else{if(Me=M.mipmaps,j&&pe){Me.length>0&&Se++;let xe=Z(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Ue,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if($){j?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me[xe].width,me[xe].height,Te,be,me[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ue,me[xe].width,me[xe].height,0,Te,be,me[xe].data);for(let Oe=0;Oe<Me.length;Oe++){let St=Me[Oe].image[xe].image;j?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,St.width,St.height,Te,be,St.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,Ue,St.width,St.height,0,Te,be,St.data)}}else{j?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te,be,me[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ue,Te,be,me[xe]);for(let Oe=0;Oe<Me.length;Oe++){let Ke=Me[Oe];j?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,Te,be,Ke.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,Ue,Te,be,Ke.image[xe])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),re.__version=ue.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function J(E,M,H,ee,ue,re){let O=r.convert(H.format,H.colorSpace),z=r.convert(H.type),ne=v(H.internalFormat,O,z,H.colorSpace),ae=n.get(M),$=n.get(H);if($.__renderTarget=M,!ae.__hasExternalTextures){let me=Math.max(1,M.width>>re),Ae=Math.max(1,M.height>>re);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,re,ne,me,Ae,M.depth,0,O,z,null):t.texImage2D(ue,re,ne,me,Ae,0,O,z,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,ue,$.__webglTexture,0,de(M)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,ue,$.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(E,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){let ee=M.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,re=_(M.stencilBuffer,ue),O=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=de(M);ge(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,z,re,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,z,re,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,re,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,E)}else{let ee=M.textures;for(let ue=0;ue<ee.length;ue++){let re=ee[ue],O=r.convert(re.format,re.colorSpace),z=r.convert(re.type),ne=v(re.internalFormat,O,z,re.colorSpace),ae=de(M);H&&ge(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,ne,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,ne,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ne,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let ue=ee.__webglTexture,re=de(M);if(M.depthTexture.format===Zs)ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(M.depthTexture.format===ur)ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(E){let M=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){let ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=ee}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ee=E.texture.mipmaps;ee&&ee.length>0?ve(M.__webglFramebuffer[0],E):ve(M.__webglFramebuffer,E)}else if(H){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=s.createRenderbuffer(),_e(M.__webglDepthbuffer[ee],E,!1);else{let ue=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,re)}}else{let ee=E.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),_e(M.__webglDepthbuffer,E,!1);else{let ue=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(E,M,H){let ee=n.get(E);M!==void 0&&J(ee.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ie(E)}function Ee(E){let M=E.texture,H=n.get(E),ee=n.get(M);E.addEventListener("dispose",T);let ue=E.textures,re=E.isWebGLCubeRenderTarget===!0,O=ue.length>1;if(O||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=M.version,o.memory.textures++),re){H.__webglFramebuffer=[];for(let z=0;z<6;z++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[z]=[];for(let ne=0;ne<M.mipmaps.length;ne++)H.__webglFramebuffer[z][ne]=s.createFramebuffer()}else H.__webglFramebuffer[z]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let z=0;z<M.mipmaps.length;z++)H.__webglFramebuffer[z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(O)for(let z=0,ne=ue.length;z<ne;z++){let ae=n.get(ue[z]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&ge(E)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let z=0;z<ue.length;z++){let ne=ue[z];H.__webglColorRenderbuffer[z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[z]);let ae=r.convert(ne.format,ne.colorSpace),$=r.convert(ne.type),me=v(ne.internalFormat,ae,$,ne.colorSpace,E.isXRRenderTarget===!0),Ae=de(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+z,s.RENDERBUFFER,H.__webglColorRenderbuffer[z])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),V(s.TEXTURE_CUBE_MAP,M);for(let z=0;z<6;z++)if(M.mipmaps&&M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)J(H.__webglFramebuffer[z][ne],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,ne);else J(H.__webglFramebuffer[z],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let z=0,ne=ue.length;z<ne;z++){let ae=ue[z],$=n.get(ae),me=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,$.__webglTexture),V(me,ae),J(H.__webglFramebuffer,E,ae,s.COLOR_ATTACHMENT0+z,me,0),m(ae)&&p(me)}t.unbindTexture()}else{let z=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(z=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(z,ee.__webglTexture),V(z,M),M.mipmaps&&M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)J(H.__webglFramebuffer[ne],E,M,s.COLOR_ATTACHMENT0,z,ne);else J(H.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,z,0);m(M)&&p(z),t.unbindTexture()}E.depthBuffer&&Ie(E)}function ke(E){let M=E.textures;for(let H=0,ee=M.length;H<ee;H++){let ue=M[H];if(m(ue)){let re=y(E),O=n.get(ue).__webglTexture;t.bindTexture(re,O),p(re),t.unbindTexture()}}}let q=[],He=[];function ce(E){if(E.samples>0){if(ge(E)===!1){let M=E.textures,H=E.width,ee=E.height,ue=s.COLOR_BUFFER_BIT,re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=n.get(E),z=M.length>1;if(z)for(let ae=0;ae<M.length;ae++)t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let ne=E.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let $=n.get(M[ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,H,ee,0,0,H,ee,ue,s.NEAREST),c===!0&&(q.length=0,He.length=0,q.push(s.COLOR_ATTACHMENT0+ae),E.depthBuffer&&E.resolveDepthBuffer===!1&&(q.push(re),He.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,He)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),z)for(let ae=0;ae<M.length;ae++){t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let $=n.get(M[ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,$,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function de(E){return Math.min(i.maxSamples,E.samples)}function ge(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function le(E,M){let H=E.colorSpace,ee=E.format,ue=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Ot&&H!==Ei&&(lt.getTransfer(H)===xt?(ee!==on||ue!==Wn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",H)),M}function Z(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=I,this.setTexture3D=X,this.setTextureCube=P,this.rebindTextures=we,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ge}function Ry(s,e){function t(n,i=Ei){let r,o=lt.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===ka)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return s.BYTE;if(n===zl)return s.SHORT;if(n===cr)return s.UNSIGNED_SHORT;if(n===za)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Xn)return s.HALF_FLOAT;if(n===Gl)return s.ALPHA;if(n===Hl)return s.RGB;if(n===on)return s.RGBA;if(n===Zs)return s.DEPTH_COMPONENT;if(n===ur)return s.DEPTH_STENCIL;if(n===hr)return s.RED;if(n===Ga)return s.RED_INTEGER;if(n===Ha)return s.RG;if(n===Wa)return s.RG_INTEGER;if(n===Xa)return s.RGBA_INTEGER;if(n===xo||n===go||n===vo||n===yo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===ja||n===Za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===$a||n===Ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===$a)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===gc||n===vc||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends vi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new hu,p={},y=t.getContextAttributes(),v=null,_=null,w=[],b=[],T=new Be,C=null,A=new yt;A.viewport=new je;let S=new yt;S.viewport=new je;let R=[A,S],D=new Aa,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let G=w[Y];return G===void 0&&(G=new sr,w[Y]=G),G.getTargetRaySpace()},this.getControllerGrip=function(Y){let G=w[Y];return G===void 0&&(G=new sr,w[Y]=G),G.getGripSpace()},this.getHand=function(Y){let G=w[Y];return G===void 0&&(G=new sr,w[Y]=G),G.getHandSpace()};function W(Y){let G=b.indexOf(Y.inputSource);if(G===-1)return;let J=w[G];J!==void 0&&(J.update(Y.inputSource,Y.frame,l||o),J.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",X);for(let Y=0;Y<w.length;Y++){let G=b[Y];G!==null&&(b[Y]=null,w[Y].disconnect(G))}N=null,k=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),f=null,d=null,u=null,i=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",I),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,_e=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?ur:Zs,_e=y.stencil?lr:Yi);let Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Gt(d.textureWidth,d.textureHeight,{format:on,type:Wn,depthTexture:new Qr(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Gt(f.framebufferWidth,f.framebufferHeight,{format:on,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Y){for(let G=0;G<Y.removed.length;G++){let J=Y.removed[G],_e=b.indexOf(J);_e>=0&&(b[_e]=null,w[_e].disconnect(J))}for(let G=0;G<Y.added.length;G++){let J=Y.added[G],_e=b.indexOf(J);if(_e===-1){for(let Ie=0;Ie<w.length;Ie++)if(Ie>=b.length){b.push(J),_e=Ie;break}else if(b[Ie]===null){b[Ie]=J,_e=Ie;break}if(_e===-1)break}let ve=w[_e];ve&&ve.connect(J)}}let P=new F,U=new F;function B(Y,G,J){P.setFromMatrixPosition(G.matrixWorld),U.setFromMatrixPosition(J.matrixWorld);let _e=P.distanceTo(U),ve=G.projectionMatrix.elements,Ie=J.projectionMatrix.elements,we=ve[14]/(ve[10]-1),Ee=ve[14]/(ve[10]+1),ke=(ve[9]+1)/ve[5],q=(ve[9]-1)/ve[5],He=(ve[8]-1)/ve[0],ce=(Ie[8]+1)/Ie[0],de=we*He,ge=we*ce,Le=_e/(-He+ce),le=Le*-He;if(G.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(le),Y.translateZ(Le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(G.projectionMatrix),Y.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Z=we+Le,E=Ee+Le,M=de-le,H=ge+(_e-le),ee=ke*Ee/E*Z,ue=q*Ee/E*Z;Y.projectionMatrix.makePerspective(M,H,ee,ue,Z,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,G){G===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(G.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let G=Y.near,J=Y.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=S.near=A.near=G,D.far=S.far=A.far=J,(N!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,k=D.far),D.layers.mask=Y.layers.mask|6,A.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let _e=Y.parent,ve=D.cameras;K(D,_e);for(let Ie=0;Ie<ve.length;Ie++)K(ve[Ie],_e);ve.length===2?B(D,A,S):D.projectionMatrix.copy(A.projectionMatrix),V(Y,D,_e)};function V(Y,G,J){J===null?Y.matrix.copy(G.matrixWorld):(Y.matrix.copy(J.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(G.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(G.projectionMatrix),Y.projectionMatrixInverse.copy(G.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ls*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let Q=null;function te(Y,G){if(h=G.getViewerPose(l||o),x=G,h!==null){let J=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let _e=!1;J.length!==D.cameras.length&&(D.cameras.length=0,_e=!0);for(let Ee=0;Ee<J.length;Ee++){let ke=J[Ee],q=null;if(f!==null)q=f.getViewport(ke);else{let ce=u.getViewSubImage(d,ke);q=ce.viewport,Ee===0&&(e.setRenderTargetTextures(_,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(_))}let He=R[Ee];He===void 0&&(He=new yt,He.layers.enable(Ee),He.viewport=new je,R[Ee]=He),He.matrix.fromArray(ke.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(ke.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(q.x,q.y,q.width,q.height),Ee===0&&(D.matrix.copy(He.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_e===!0&&D.cameras.push(He)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Ee=u.getDepthInformation(J[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,i.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<J.length;Ee++){let ke=J[Ee].camera;if(ke){let q=p[ke];q||(q=new eo,p[ke]=q);let He=u.getCameraImage(ke);q.sourceTexture=He}}}}for(let J=0;J<w.length;J++){let _e=b[J],ve=w[J];_e!==null&&ve!==void 0&&ve.update(_e,G,l||o)}Q&&Q(Y,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let oe=new bd;oe.setAnimationLoop(te),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},bs=new Ht,Ly=new De;function Dy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,bs.copy(_),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(bs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(x(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(y,w);let b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){let v=u();y.__bindingPointIndex=v;let _=s.createBuffer(),w=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],_=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,T=_.length;b<T;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let A=0,S=C.length;A<S;A++){let R=C[A];if(f(R,b,A,w)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],k=0;for(let W=0;W<N.length;W++){let I=N[W],X=g(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,D+k,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,w){let b=y.value,T=v+"_"+_;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{let C=w[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function x(y){let v=y.uniforms,_=0,w=16;for(let T=0,C=v.length;T<C;T++){let A=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,R=A.length;S<R;S++){let D=A[S],N=Array.isArray(D.value)?D.value:[D.value];for(let k=0,W=N.length;k<W;k++){let I=N[k],X=g(I),P=_%w,U=P%X.boundary,B=P+U;_+=U,B!==0&&w-B<X.storage&&(_+=w-B),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=X.storage}}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ve("WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ny=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ci=null;function Fy(){return Ci===null&&(Ci=new Hi(Ny,32,32,Ha,Xn),Ci.minFilter=wt,Ci.magFilter=wt,Ci.wrapS=In,Ci.wrapT=In,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Sc=class{constructor(e={}){let{canvas:t=jf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Set([Xa,Wa,Ga]),g=new Set([Wn,Yi,cr,lr,ka,Va]),m=new Uint32Array(4),p=new Int32Array(4),y=null,v=null,_=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=mt;let C=0,A=0,S=null,R=-1,D=null,N=new je,k=new je,W=null,I=new Re(0),X=0,P=t.width,U=t.height,B=1,K=null,V=null,Q=new je(0,0,P,U),te=new je(0,0,P,U),oe=!1,Y=new Jn,G=!1,J=!1,_e=new De,ve=new F,Ie=new je,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function ke(){return S===null?B:1}let q=n;function He(L,ie){return t.getContext(L,ie)}try{let L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),q===null){let ie="webgl2";if(q=He(ie,L),q===null)throw He(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw L("WebGLRenderer: "+L.message),L}let ce,de,ge,Le,le,Z,E,M,H,ee,ue,re,O,z,ne,ae,$,me,Ae,Te,be,Ue,j,pe;function ye(){ce=new Jg(q),ce.init(),Ue=new Ry(q,ce),de=new Hg(q,ce,e,Ue),ge=new Ey(q,ce),de.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),Le=new tv(q),le=new py,Z=new Cy(q,ce,ge,le,de,Ue,Le),E=new Xg(b),M=new $g(b),H=new r0(q),j=new Vg(q,H),ee=new Qg(q,H,Le,j),ue=new iv(q,ee,H,Le),Ae=new nv(q,de,Z),ae=new Wg(le),re=new dy(b,E,M,ce,de,j,ae),O=new Dy(b,le),z=new xy,ne=new My(ce),me=new kg(b,E,M,ge,ue,f,c),$=new Ty(b,ue,de),pe=new Uy(q,Le,de,ge),Te=new Gg(q,ce,Le),be=new ev(q,ce,Le),Le.programs=re.programs,b.capabilities=de,b.extensions=ce,b.properties=le,b.renderLists=z,b.shadowMap=$,b.state=ge,b.info=Le}ye();let Se=new fu(b,q);this.xr=Se,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(L){L!==void 0&&(B=L,this.setSize(P,U,!1))},this.getSize=function(L){return L.set(P,U)},this.setSize=function(L,ie,he=!0){if(Se.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}P=L,U=ie,t.width=Math.floor(L*B),t.height=Math.floor(ie*B),he===!0&&(t.style.width=L+"px",t.style.height=ie+"px"),this.setViewport(0,0,L,ie)},this.getDrawingBufferSize=function(L){return L.set(P*B,U*B).floor()},this.setDrawingBufferSize=function(L,ie,he){P=L,U=ie,B=he,t.width=Math.floor(L*he),t.height=Math.floor(ie*he),this.setViewport(0,0,L,ie)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(Q)},this.setViewport=function(L,ie,he,fe){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,ie,he,fe),ge.viewport(N.copy(Q).multiplyScalar(B).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,ie,he,fe){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,ie,he,fe),ge.scissor(k.copy(te).multiplyScalar(B).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(L){ge.setScissorTest(oe=L)},this.setOpaqueSort=function(L){K=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(L=!0,ie=!0,he=!0){let fe=0;if(L){let se=!1;if(S!==null){let Ce=S.texture.format;se=x.has(Ce)}if(se){let Ce=S.texture.type,Ne=g.has(Ce),ze=me.getClearColor(),Fe=me.getClearAlpha(),Ye=ze.r,$e=ze.g,We=ze.b;Ne?(m[0]=Ye,m[1]=$e,m[2]=We,m[3]=Fe,q.clearBufferuiv(q.COLOR,0,m)):(p[0]=Ye,p[1]=$e,p[2]=We,p[3]=Fe,q.clearBufferiv(q.COLOR,0,p))}else fe|=q.COLOR_BUFFER_BIT}ie&&(fe|=q.DEPTH_BUFFER_BIT),he&&(fe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),me.dispose(),z.dispose(),ne.dispose(),le.dispose(),E.dispose(),M.dispose(),ue.dispose(),j.dispose(),pe.dispose(),re.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",gh),Se.removeEventListener("sessionend",vh),Ji.stop()};function Me(L){L.preventDefault(),Vr("WebGLRenderer: Context Lost."),T=!0}function xe(){Vr("WebGLRenderer: Context Restored."),T=!1;let L=Le.autoReset,ie=$.enabled,he=$.autoUpdate,fe=$.needsUpdate,se=$.type;ye(),Le.autoReset=L,$.enabled=ie,$.autoUpdate=he,$.needsUpdate=fe,$.type=se}function Oe(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ke(L){let ie=L.target;ie.removeEventListener("dispose",Ke),St(ie)}function St(L){gt(L),le.remove(L)}function gt(L){let ie=le.get(L).programs;ie!==void 0&&(ie.forEach(function(he){re.releaseProgram(he)}),L.isShaderMaterial&&re.releaseShaderCache(L))}this.renderBufferDirect=function(L,ie,he,fe,se,Ce){ie===null&&(ie=we);let Ne=se.isMesh&&se.matrixWorld.determinant()<0,ze=Jp(L,ie,he,fe,se);ge.setMaterial(fe,Ne);let Fe=he.index,Ye=1;if(fe.wireframe===!0){if(Fe=ee.getWireframeAttribute(he),Fe===void 0)return;Ye=2}let $e=he.drawRange,We=he.attributes.position,ct=$e.start*Ye,vt=($e.start+$e.count)*Ye;Ce!==null&&(ct=Math.max(ct,Ce.start*Ye),vt=Math.min(vt,(Ce.start+Ce.count)*Ye)),Fe!==null?(ct=Math.max(ct,0),vt=Math.min(vt,Fe.count)):We!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,We.count));let Lt=vt-ct;if(Lt<0||Lt===1/0)return;j.setup(se,fe,ze,he,Fe);let Dt,_t=Te;if(Fe!==null&&(Dt=H.get(Fe),_t=be,_t.setIndex(Dt)),se.isMesh)fe.wireframe===!0?(ge.setLineWidth(fe.wireframeLinewidth*ke()),_t.setMode(q.LINES)):_t.setMode(q.TRIANGLES);else if(se.isLine){let Xe=fe.linewidth;Xe===void 0&&(Xe=1),ge.setLineWidth(Xe*ke()),se.isLineSegments?_t.setMode(q.LINES):se.isLineLoop?_t.setMode(q.LINE_LOOP):_t.setMode(q.LINE_STRIP)}else se.isPoints?_t.setMode(q.POINTS):se.isSprite&&_t.setMode(q.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Js("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))_t.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Xe=se._multiDrawStarts,Et=se._multiDrawCounts,dt=se._multiDrawCount,vn=Fe?H.get(Fe).bytesPerElement:1,Ls=le.get(fe).currentProgram.getUniforms();for(let yn=0;yn<dt;yn++)Ls.setValue(q,"_gl_DrawID",yn),_t.render(Xe[yn]/vn,Et[yn])}else if(se.isInstancedMesh)_t.renderInstances(ct,Lt,se.count);else if(he.isInstancedBufferGeometry){let Xe=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Et=Math.min(he.instanceCount,Xe);_t.renderInstances(ct,Lt,Et)}else _t.render(ct,Lt)};function jn(L,ie,he){L.transparent===!0&&L.side===At&&L.forceSinglePass===!1?(L.side=sn,L.needsUpdate=!0,Fo(L,ie,he),L.side=Hn,L.needsUpdate=!0,Fo(L,ie,he),L.side=At):Fo(L,ie,he)}this.compile=function(L,ie,he=null){he===null&&(he=L),v=ne.get(he),v.init(ie),w.push(v),he.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(v.pushLight(se),se.castShadow&&v.pushShadow(se))}),L!==he&&L.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(v.pushLight(se),se.castShadow&&v.pushShadow(se))}),v.setupLights();let fe=new Set;return L.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ce=se.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let ze=Ce[Ne];jn(ze,he,se),fe.add(ze)}else jn(Ce,he,se),fe.add(Ce)}),v=w.pop(),fe},this.compileAsync=function(L,ie,he=null){let fe=this.compile(L,ie,he);return new Promise(se=>{function Ce(){if(fe.forEach(function(Ne){le.get(Ne).currentProgram.isReady()&&fe.delete(Ne)}),fe.size===0){se(L);return}setTimeout(Ce,10)}ce.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let On=null;function $p(L){On&&On(L)}function gh(){Ji.stop()}function vh(){Ji.start()}let Ji=new bd;Ji.setAnimationLoop($p),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(L){On=L,Se.setAnimationLoop(L),L===null?Ji.stop():Ji.start()},Se.addEventListener("sessionstart",gh),Se.addEventListener("sessionend",vh),this.render=function(L,ie){if(ie!==void 0&&ie.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(ie),ie=Se.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,ie,S),v=ne.get(L,w.length),v.init(ie),w.push(v),_e.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Y.setFromProjectionMatrix(_e,Vn,ie.reversedDepth),J=this.localClippingEnabled,G=ae.init(this.clippingPlanes,J),y=z.get(L,_.length),y.init(),_.push(y),Se.enabled===!0&&Se.isPresenting===!0){let Ce=b.xr.getDepthSensingMesh();Ce!==null&&Hc(Ce,ie,-1/0,b.sortObjects)}Hc(L,ie,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(K,V),Ee=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ee&&me.addToRenderList(y,L),this.info.render.frame++,G===!0&&ae.beginShadows();let he=v.state.shadowsArray;$.render(he,L,ie),G===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=y.opaque,se=y.transmissive;if(v.setupLights(),ie.isArrayCamera){let Ce=ie.cameras;if(se.length>0)for(let Ne=0,ze=Ce.length;Ne<ze;Ne++){let Fe=Ce[Ne];_h(fe,se,L,Fe)}Ee&&me.render(L);for(let Ne=0,ze=Ce.length;Ne<ze;Ne++){let Fe=Ce[Ne];yh(y,L,Fe,Fe.viewport)}}else se.length>0&&_h(fe,se,L,ie),Ee&&me.render(L),yh(y,L,ie);S!==null&&A===0&&(Z.updateMultisampleRenderTarget(S),Z.updateRenderTargetMipmap(S)),L.isScene===!0&&L.onAfterRender(b,L,ie),j.resetDefaultState(),R=-1,D=null,w.pop(),w.length>0?(v=w[w.length-1],G===!0&&ae.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?y=_[_.length-1]:y=null};function Hc(L,ie,he,fe){if(L.visible===!1)return;if(L.layers.test(ie.layers)){if(L.isGroup)he=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ie);else if(L.isLight)v.pushLight(L),L.castShadow&&v.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Y.intersectsSprite(L)){fe&&Ie.setFromMatrixPosition(L.matrixWorld).applyMatrix4(_e);let Ne=ue.update(L),ze=L.material;ze.visible&&y.push(L,Ne,ze,he,Ie.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Y.intersectsObject(L))){let Ne=ue.update(L),ze=L.material;if(fe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ie.copy(L.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ie.copy(Ne.boundingSphere.center)),Ie.applyMatrix4(L.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let Fe=Ne.groups;for(let Ye=0,$e=Fe.length;Ye<$e;Ye++){let We=Fe[Ye],ct=ze[We.materialIndex];ct&&ct.visible&&y.push(L,Ne,ct,he,Ie.z,We)}}else ze.visible&&y.push(L,Ne,ze,he,Ie.z,null)}}let Ce=L.children;for(let Ne=0,ze=Ce.length;Ne<ze;Ne++)Hc(Ce[Ne],ie,he,fe)}function yh(L,ie,he,fe){let{opaque:se,transmissive:Ce,transparent:Ne}=L;v.setupLightsView(he),G===!0&&ae.setGlobalState(b.clippingPlanes,he),fe&&ge.viewport(N.copy(fe)),se.length>0&&No(se,ie,he),Ce.length>0&&No(Ce,ie,he),Ne.length>0&&No(Ne,ie,he),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function _h(L,ie,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[fe.id]===void 0&&(v.state.transmissionRenderTarget[fe.id]=new Gt(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Xn:Wn,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Ce=v.state.transmissionRenderTarget[fe.id],Ne=fe.viewport||N;Ce.setSize(Ne.z*b.transmissionResolutionScale,Ne.w*b.transmissionResolutionScale);let ze=b.getRenderTarget(),Fe=b.getActiveCubeFace(),Ye=b.getActiveMipmapLevel();b.setRenderTarget(Ce),b.getClearColor(I),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),Ee&&me.render(he);let $e=b.toneMapping;b.toneMapping=Ai;let We=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),v.setupLightsView(fe),G===!0&&ae.setGlobalState(b.clippingPlanes,fe),No(L,he,fe),Z.updateMultisampleRenderTarget(Ce),Z.updateRenderTargetMipmap(Ce),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let vt=0,Lt=ie.length;vt<Lt;vt++){let Dt=ie[vt],{object:_t,geometry:Xe,material:Et,group:dt}=Dt;if(Et.side===At&&_t.layers.test(fe.layers)){let vn=Et.side;Et.side=sn,Et.needsUpdate=!0,bh(_t,he,fe,Xe,Et,dt),Et.side=vn,Et.needsUpdate=!0,ct=!0}}ct===!0&&(Z.updateMultisampleRenderTarget(Ce),Z.updateRenderTargetMipmap(Ce))}b.setRenderTarget(ze,Fe,Ye),b.setClearColor(I,X),We!==void 0&&(fe.viewport=We),b.toneMapping=$e}function No(L,ie,he){let fe=ie.isScene===!0?ie.overrideMaterial:null;for(let se=0,Ce=L.length;se<Ce;se++){let Ne=L[se],{object:ze,geometry:Fe,group:Ye}=Ne,$e=Ne.material;$e.allowOverride===!0&&fe!==null&&($e=fe),ze.layers.test(he.layers)&&bh(ze,ie,he,Fe,$e,Ye)}}function bh(L,ie,he,fe,se,Ce){L.onBeforeRender(b,ie,he,fe,se,Ce),L.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),se.onBeforeRender(b,ie,he,fe,L,Ce),se.transparent===!0&&se.side===At&&se.forceSinglePass===!1?(se.side=sn,se.needsUpdate=!0,b.renderBufferDirect(he,ie,fe,se,L,Ce),se.side=Hn,se.needsUpdate=!0,b.renderBufferDirect(he,ie,fe,se,L,Ce),se.side=At):b.renderBufferDirect(he,ie,fe,se,L,Ce),L.onAfterRender(b,ie,he,fe,se,Ce)}function Fo(L,ie,he){ie.isScene!==!0&&(ie=we);let fe=le.get(L),se=v.state.lights,Ce=v.state.shadowsArray,Ne=se.state.version,ze=re.getParameters(L,se.state,Ce,ie,he),Fe=re.getProgramCacheKey(ze),Ye=fe.programs;fe.environment=L.isMeshStandardMaterial?ie.environment:null,fe.fog=ie.fog,fe.envMap=(L.isMeshStandardMaterial?M:E).get(L.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&L.envMap===null?ie.environmentRotation:L.envMapRotation,Ye===void 0&&(L.addEventListener("dispose",Ke),Ye=new Map,fe.programs=Ye);let $e=Ye.get(Fe);if($e!==void 0){if(fe.currentProgram===$e&&fe.lightsStateVersion===Ne)return Sh(L,ze),$e}else ze.uniforms=re.getUniforms(L),L.onBeforeCompile(ze,b),$e=re.acquireProgram(ze,Fe),Ye.set(Fe,$e),fe.uniforms=ze.uniforms;let We=fe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(We.clippingPlanes=ae.uniform),Sh(L,ze),fe.needsLights=em(L),fe.lightsStateVersion=Ne,fe.needsLights&&(We.ambientLightColor.value=se.state.ambient,We.lightProbe.value=se.state.probe,We.directionalLights.value=se.state.directional,We.directionalLightShadows.value=se.state.directionalShadow,We.spotLights.value=se.state.spot,We.spotLightShadows.value=se.state.spotShadow,We.rectAreaLights.value=se.state.rectArea,We.ltc_1.value=se.state.rectAreaLTC1,We.ltc_2.value=se.state.rectAreaLTC2,We.pointLights.value=se.state.point,We.pointLightShadows.value=se.state.pointShadow,We.hemisphereLights.value=se.state.hemi,We.directionalShadowMap.value=se.state.directionalShadowMap,We.directionalShadowMatrix.value=se.state.directionalShadowMatrix,We.spotShadowMap.value=se.state.spotShadowMap,We.spotLightMatrix.value=se.state.spotLightMatrix,We.spotLightMap.value=se.state.spotLightMap,We.pointShadowMap.value=se.state.pointShadowMap,We.pointShadowMatrix.value=se.state.pointShadowMatrix),fe.currentProgram=$e,fe.uniformsList=null,$e}function Mh(L){if(L.uniformsList===null){let ie=L.currentProgram.getUniforms();L.uniformsList=mr.seqWithValue(ie.seq,L.uniforms)}return L.uniformsList}function Sh(L,ie){let he=le.get(L);he.outputColorSpace=ie.outputColorSpace,he.batching=ie.batching,he.batchingColor=ie.batchingColor,he.instancing=ie.instancing,he.instancingColor=ie.instancingColor,he.instancingMorph=ie.instancingMorph,he.skinning=ie.skinning,he.morphTargets=ie.morphTargets,he.morphNormals=ie.morphNormals,he.morphColors=ie.morphColors,he.morphTargetsCount=ie.morphTargetsCount,he.numClippingPlanes=ie.numClippingPlanes,he.numIntersection=ie.numClipIntersection,he.vertexAlphas=ie.vertexAlphas,he.vertexTangents=ie.vertexTangents,he.toneMapping=ie.toneMapping}function Jp(L,ie,he,fe,se){ie.isScene!==!0&&(ie=we),Z.resetTextureUnits();let Ce=ie.fog,Ne=fe.isMeshStandardMaterial?ie.environment:null,ze=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ot,Fe=(fe.isMeshStandardMaterial?M:E).get(fe.envMap||Ne),Ye=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,$e=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),We=!!he.morphAttributes.position,ct=!!he.morphAttributes.normal,vt=!!he.morphAttributes.color,Lt=Ai;fe.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Lt=b.toneMapping);let Dt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,_t=Dt!==void 0?Dt.length:0,Xe=le.get(fe),Et=v.state.lights;if(G===!0&&(J===!0||L!==D)){let Qt=L===D&&fe.id===R;ae.setState(fe,L,Qt)}let dt=!1;fe.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Et.state.version||Xe.outputColorSpace!==ze||se.isBatchedMesh&&Xe.batching===!1||!se.isBatchedMesh&&Xe.batching===!0||se.isBatchedMesh&&Xe.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Xe.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Xe.instancing===!1||!se.isInstancedMesh&&Xe.instancing===!0||se.isSkinnedMesh&&Xe.skinning===!1||!se.isSkinnedMesh&&Xe.skinning===!0||se.isInstancedMesh&&Xe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Xe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Xe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Xe.instancingMorph===!1&&se.morphTexture!==null||Xe.envMap!==Fe||fe.fog===!0&&Xe.fog!==Ce||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ae.numPlanes||Xe.numIntersection!==ae.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==$e||Xe.morphTargets!==We||Xe.morphNormals!==ct||Xe.morphColors!==vt||Xe.toneMapping!==Lt||Xe.morphTargetsCount!==_t)&&(dt=!0):(dt=!0,Xe.__version=fe.version);let vn=Xe.currentProgram;dt===!0&&(vn=Fo(fe,ie,se));let Ls=!1,yn=!1,Cr=!1,Ct=vn.getUniforms(),un=Xe.uniforms;if(ge.useProgram(vn.program)&&(Ls=!0,yn=!0,Cr=!0),fe.id!==R&&(R=fe.id,yn=!0),Ls||D!==L){ge.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ct.setValue(q,"projectionMatrix",L.projectionMatrix),Ct.setValue(q,"viewMatrix",L.matrixWorldInverse);let hn=Ct.map.cameraPosition;hn!==void 0&&hn.setValue(q,ve.setFromMatrixPosition(L.matrixWorld)),de.logarithmicDepthBuffer&&Ct.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Ct.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),D!==L&&(D=L,yn=!0,Cr=!0)}if(se.isSkinnedMesh){Ct.setOptional(q,se,"bindMatrix"),Ct.setOptional(q,se,"bindMatrixInverse");let Qt=se.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ct.setValue(q,"boneTexture",Qt.boneTexture,Z))}se.isBatchedMesh&&(Ct.setOptional(q,se,"batchingTexture"),Ct.setValue(q,"batchingTexture",se._matricesTexture,Z),Ct.setOptional(q,se,"batchingIdTexture"),Ct.setValue(q,"batchingIdTexture",se._indirectTexture,Z),Ct.setOptional(q,se,"batchingColorTexture"),se._colorsTexture!==null&&Ct.setValue(q,"batchingColorTexture",se._colorsTexture,Z));let Cn=he.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Ae.update(se,he,vn),(yn||Xe.receiveShadow!==se.receiveShadow)&&(Xe.receiveShadow=se.receiveShadow,Ct.setValue(q,"receiveShadow",se.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(un.envMap.value=Fe,un.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ie.environment!==null&&(un.envMapIntensity.value=ie.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Fy()),yn&&(Ct.setValue(q,"toneMappingExposure",b.toneMappingExposure),Xe.needsLights&&Qp(un,Cr),Ce&&fe.fog===!0&&O.refreshFogUniforms(un,Ce),O.refreshMaterialUniforms(un,fe,B,U,v.state.transmissionRenderTarget[L.id]),mr.upload(q,Mh(Xe),un,Z)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(mr.upload(q,Mh(Xe),un,Z),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Ct.setValue(q,"center",se.center),Ct.setValue(q,"modelViewMatrix",se.modelViewMatrix),Ct.setValue(q,"normalMatrix",se.normalMatrix),Ct.setValue(q,"modelMatrix",se.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Qt=fe.uniformsGroups;for(let hn=0,Wc=Qt.length;hn<Wc;hn++){let Qi=Qt[hn];pe.update(Qi,vn),pe.bind(Qi,vn)}}return vn}function Qp(L,ie){L.ambientLightColor.needsUpdate=ie,L.lightProbe.needsUpdate=ie,L.directionalLights.needsUpdate=ie,L.directionalLightShadows.needsUpdate=ie,L.pointLights.needsUpdate=ie,L.pointLightShadows.needsUpdate=ie,L.spotLights.needsUpdate=ie,L.spotLightShadows.needsUpdate=ie,L.rectAreaLights.needsUpdate=ie,L.hemisphereLights.needsUpdate=ie}function em(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(L,ie,he){let fe=le.get(L);fe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),le.get(L.texture).__webglTexture=ie,le.get(L.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:he,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ie){let he=le.get(L);he.__webglFramebuffer=ie,he.__useDefaultFramebuffer=ie===void 0};let tm=q.createFramebuffer();this.setRenderTarget=function(L,ie=0,he=0){S=L,C=ie,A=he;let fe=!0,se=null,Ce=!1,Ne=!1;if(L){let Fe=le.get(L);if(Fe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(q.FRAMEBUFFER,null),fe=!1;else if(Fe.__webglFramebuffer===void 0)Z.setupRenderTarget(L);else if(Fe.__hasExternalTextures)Z.rebindTextures(L,le.get(L.texture).__webglTexture,le.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let We=L.depthTexture;if(Fe.__boundDepthTexture!==We){if(We!==null&&le.has(We)&&(L.width!==We.image.width||L.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(L)}}let Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ne=!0);let $e=le.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($e[ie])?se=$e[ie][he]:se=$e[ie],Ce=!0):L.samples>0&&Z.useMultisampledRTT(L)===!1?se=le.get(L).__webglMultisampledFramebuffer:Array.isArray($e)?se=$e[he]:se=$e,N.copy(L.viewport),k.copy(L.scissor),W=L.scissorTest}else N.copy(Q).multiplyScalar(B).floor(),k.copy(te).multiplyScalar(B).floor(),W=oe;if(he!==0&&(se=tm),ge.bindFramebuffer(q.FRAMEBUFFER,se)&&fe&&ge.drawBuffers(L,se),ge.viewport(N),ge.scissor(k),ge.setScissorTest(W),Ce){let Fe=le.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe.__webglTexture,he)}else if(Ne){let Fe=ie;for(let Ye=0;Ye<L.textures.length;Ye++){let $e=le.get(L.textures[Ye]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ye,$e.__webglTexture,he,Fe)}}else if(L!==null&&he!==0){let Fe=le.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Fe.__webglTexture,he)}R=-1},this.readRenderTargetPixels=function(L,ie,he,fe,se,Ce,Ne,ze=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=le.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe){ge.bindFramebuffer(q.FRAMEBUFFER,Fe);try{let Ye=L.textures[ze],$e=Ye.format,We=Ye.type;if(!de.textureFormatReadable($e)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(We)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=L.width-fe&&he>=0&&he<=L.height-se&&(L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ze),q.readPixels(ie,he,fe,se,Ue.convert($e),Ue.convert(We),Ce))}finally{let Ye=S!==null?le.get(S).__webglFramebuffer:null;ge.bindFramebuffer(q.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(L,ie,he,fe,se,Ce,Ne,ze=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=le.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe)if(ie>=0&&ie<=L.width-fe&&he>=0&&he<=L.height-se){ge.bindFramebuffer(q.FRAMEBUFFER,Fe);let Ye=L.textures[ze],$e=Ye.format,We=Ye.type;if(!de.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ct),q.bufferData(q.PIXEL_PACK_BUFFER,Ce.byteLength,q.STREAM_READ),L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ze),q.readPixels(ie,he,fe,se,Ue.convert($e),Ue.convert(We),0);let vt=S!==null?le.get(S).__webglFramebuffer:null;ge.bindFramebuffer(q.FRAMEBUFFER,vt);let Lt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Zf(q,Lt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ct),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ce),q.deleteBuffer(ct),q.deleteSync(Lt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ie=null,he=0){let fe=Math.pow(2,-he),se=Math.floor(L.image.width*fe),Ce=Math.floor(L.image.height*fe),Ne=ie!==null?ie.x:0,ze=ie!==null?ie.y:0;Z.setTexture2D(L,0),q.copyTexSubImage2D(q.TEXTURE_2D,he,0,0,Ne,ze,se,Ce),ge.unbindTexture()};let nm=q.createFramebuffer(),im=q.createFramebuffer();this.copyTextureToTexture=function(L,ie,he=null,fe=null,se=0,Ce=null){Ce===null&&(se!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=se,se=0):Ce=0);let Ne,ze,Fe,Ye,$e,We,ct,vt,Lt,Dt=L.isCompressedTexture?L.mipmaps[Ce]:L.image;if(he!==null)Ne=he.max.x-he.min.x,ze=he.max.y-he.min.y,Fe=he.isBox3?he.max.z-he.min.z:1,Ye=he.min.x,$e=he.min.y,We=he.isBox3?he.min.z:0;else{let Cn=Math.pow(2,-se);Ne=Math.floor(Dt.width*Cn),ze=Math.floor(Dt.height*Cn),L.isDataArrayTexture?Fe=Dt.depth:L.isData3DTexture?Fe=Math.floor(Dt.depth*Cn):Fe=1,Ye=0,$e=0,We=0}fe!==null?(ct=fe.x,vt=fe.y,Lt=fe.z):(ct=0,vt=0,Lt=0);let _t=Ue.convert(ie.format),Xe=Ue.convert(ie.type),Et;ie.isData3DTexture?(Z.setTexture3D(ie,0),Et=q.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(Z.setTexture2DArray(ie,0),Et=q.TEXTURE_2D_ARRAY):(Z.setTexture2D(ie,0),Et=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ie.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,ie.unpackAlignment);let dt=q.getParameter(q.UNPACK_ROW_LENGTH),vn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ls=q.getParameter(q.UNPACK_SKIP_PIXELS),yn=q.getParameter(q.UNPACK_SKIP_ROWS),Cr=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Dt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Dt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ye),q.pixelStorei(q.UNPACK_SKIP_ROWS,$e),q.pixelStorei(q.UNPACK_SKIP_IMAGES,We);let Ct=L.isDataArrayTexture||L.isData3DTexture,un=ie.isDataArrayTexture||ie.isData3DTexture;if(L.isDepthTexture){let Cn=le.get(L),Qt=le.get(ie),hn=le.get(Cn.__renderTarget),Wc=le.get(Qt.__renderTarget);ge.bindFramebuffer(q.READ_FRAMEBUFFER,hn.__webglFramebuffer),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,Wc.__webglFramebuffer);for(let Qi=0;Qi<Fe;Qi++)Ct&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,le.get(L).__webglTexture,se,We+Qi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,le.get(ie).__webglTexture,Ce,Lt+Qi)),q.blitFramebuffer(Ye,$e,Ne,ze,ct,vt,Ne,ze,q.DEPTH_BUFFER_BIT,q.NEAREST);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(se!==0||L.isRenderTargetTexture||le.has(L)){let Cn=le.get(L),Qt=le.get(ie);ge.bindFramebuffer(q.READ_FRAMEBUFFER,nm),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,im);for(let hn=0;hn<Fe;hn++)Ct?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Cn.__webglTexture,se,We+hn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Cn.__webglTexture,se),un?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qt.__webglTexture,Ce,Lt+hn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Qt.__webglTexture,Ce),se!==0?q.blitFramebuffer(Ye,$e,Ne,ze,ct,vt,Ne,ze,q.COLOR_BUFFER_BIT,q.NEAREST):un?q.copyTexSubImage3D(Et,Ce,ct,vt,Lt+hn,Ye,$e,Ne,ze):q.copyTexSubImage2D(Et,Ce,ct,vt,Ye,$e,Ne,ze);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else un?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Et,Ce,ct,vt,Lt,Ne,ze,Fe,_t,Xe,Dt.data):ie.isCompressedArrayTexture?q.compressedTexSubImage3D(Et,Ce,ct,vt,Lt,Ne,ze,Fe,_t,Dt.data):q.texSubImage3D(Et,Ce,ct,vt,Lt,Ne,ze,Fe,_t,Xe,Dt):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ce,ct,vt,Ne,ze,_t,Xe,Dt.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ce,ct,vt,Dt.width,Dt.height,_t,Dt.data):q.texSubImage2D(q.TEXTURE_2D,Ce,ct,vt,Ne,ze,_t,Xe,Dt);q.pixelStorei(q.UNPACK_ROW_LENGTH,dt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,vn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ls),q.pixelStorei(q.UNPACK_SKIP_ROWS,yn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Cr),Ce===0&&ie.generateMipmaps&&q.generateMipmap(Et),ge.unbindTexture()},this.initRenderTarget=function(L){le.get(L).__webglFramebuffer===void 0&&Z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Z.setTextureCube(L,0):L.isData3DTexture?Z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Z.setTexture2DArray(L,0):Z.setTexture2D(L,0),ge.unbindTexture()},this.resetState=function(){C=0,A=0,S=null,ge.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Ad=`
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
`;function Ed(s,e,t){let n=t?1024:2048,i=new Gt(n,n/4,{depthBuffer:!1,generateMipmaps:!0,minFilter:rn});e.u.movingMap.value=i.texture;let r=new dn;r.background=new Re(0);let o=new wi(-8,8,2,-2,0,3);o.position.set(.84,3,.16),o.rotation.x=-Math.PI/2;let a=new rt({side:At,depthWrite:!1,depthTest:!1,blending:Ea,blendEquation:Ca,blendSrc:fo,blendDst:fo,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`void main(){
      gl_FragColor=vec4(1.-gl_FragCoord.z,gl_FragCoord.z,1.,1.);
    }`}),c=[];for(let[u,d]of e.groups)if(/^(fridge|freezer|drawer:.+|lift|pillow:.+|kettlebell:.+|loose:(broom|extinguisher|plush)|ball|chair|bathDoor|closet[LR]|shower)$/.test(u))for(let f of d.children){if(!f.isMesh||f.userData.flag!=="opaque")continue;let x=new qe(f.geometry,a);x.matrixAutoUpdate=!1,r.add(x),c.push({group:d,source:f,proxy:x,version:-1})}let l=-1,h=new De;return u=>{if(t&&u-l<1/35)return;let d=!1;for(let x of c){let{group:g,source:m,proxy:p}=x;g.updateMatrix(),m.updateMatrix(),h.multiplyMatrices(g.matrix,m.matrix);let y=m.geometry.attributes.position.version;x.version===y&&h.elements.every((v,_)=>Math.abs(v-p.matrix.elements[_])<5e-4)||(x.version=y,p.matrix.copy(h),p.matrixWorldNeedsUpdate=!0,d=!0)}if(!d)return;let f=s.getRenderTarget();s.setRenderTarget(i),s.render(r,o),s.setRenderTarget(f),l=u}}var Cd=`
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
`;function Rd(s,e,t){let n=new st,i=new Float32Array((t?1300:2800)*3),r=7;function o(){return r=r*16807%2147483647,r/2147483647}for(let l=0;l<i.length;l+=3)i[l]=(l%2?-6.21:4.03)+3.78*o(),i[l+1]=2.55*o(),i[l+2]=2.82*o()-1.21;n.setAttribute("position",new Ge(i,3));let a=new rt({transparent:!0,depthWrite:!1,blending:ms,uniforms:{time:e.time,day:e.day,dusk:e.dusk,solar:e.solar,blinds:e.blinds,projector:e.projector,air:e.air},vertexShader:`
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
      }`}),c=new wn(n,a);return s.add(c),l=>{c.visible=(l<-1.9||l>3.1)&&e.day.value+e.dusk.value+e.projector.value>.05}}var Oy=`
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
}`,By=`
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
${Ad}
${Cd}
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
}`;function Id(s){let e=r=>({value:r}),t={floodMap:null,floodGrid:new je,submerged:0,roomImage:null,capture:0,bounds:new je,origin:new F,ceilingMap:s.get("overhead"),lampMap:s.get("task"),coreMap:s.get("interior"),tintMap:s.get("bleed"),skyMap:s.get("sky"),solar:new Be(1,.5),tvLight:new Re(0),movingMap:null,film:null,projector:0,breeze:new F,time:0,day:1,dusk:0,air:1,fire:0,fridge:0,monitors:1,hue:new Be(1,1),candles:[new je,new je],switches:new je(1,1,1,0),lamps:new je(1,1,1,1),extra:new F(1,1,1),blinds:new je(.46,1,.18,.21),cloud:new Be(.92,1),sunlight:s.get("sun.jpg"),shadows:s.get("shade.jpg")},n=Object.fromEntries(Object.entries(t).map(([r,o])=>[r,e(o)]));function i(r,o,a){let c=a==="glass",l={"burgundy.webp":.0013,"corduroy.webp":.0021,"oak.webp":.0015,"walnut.webp":.0013,"duvet.webp":.0023,"olive.webp":.0018,"rattan.webp":.0015,"brick.webp":.002,"tile.webp":8e-4,"art-kilim_rug.webp":.0013}[o]||0,h=o?{TEXTURED:1}:{};o==="sticker_linen.webp"&&(h.SHADE=1),(["duvet.webp","corduroy.webp","burgundy.webp","olive.webp","heather.webp"].includes(o)||o.endsWith("_flannel.webp"))&&(h.TEXTILE=1);let u=new rt({vertexShader:Oy,fragmentShader:By,side:At,transparent:c,depthWrite:!c,defines:h,uniforms:{...n,relief:e(l),surface:e(s.get(o)),alpha:e(c?.21:1),outside:e(+(r==="outside")),glow:e(0)}});return c&&(u.forceSinglePass=!0),u}return{u:n,paint:i}}var Ld=s=>"./assets/"+s+"?v=15";async function Dd(s){let e=await fetch(Ld(s));if(!e.ok)throw new Error(s+" "+e.status);return e}async function Pd(s){let e=await Dd(s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Ud(s,e){let t=new Map,n=new Map,i=new Map,r=new fs,o=Pd("flat.bin"),a=Pd("bounce.bin"),[c,l]=await Promise.all(["flat.json","survey.json"].map(async v=>(await Dd(v)).json())),h=new Set(["sun.jpg","shade.jpg",...c.batches.map(v=>v[2]).filter(Boolean)]),u=Promise.all([...h].map(async v=>{let _=await r.loadAsync(Ld(v));v.endsWith(".jpg")?_.flipY=!1:(_.colorSpace=mt,_.wrapS=_.wrapT=Kn,_.anisotropy=4),t.set(v,_),e(.12+.52*t.size/h.size)})),[d,f]=await Promise.all([o,a,u]),x=4260*32*4;if(f.byteLength!==5*x)throw new Error("Bad light volume");for(let[v,_]of["overhead","task","interior","sky","bleed"].entries()){let w=new er(new Uint8Array(f,v*x,x),142,30,32);w.format=on,w.minFilter=w.magFilter=wt,w.needsUpdate=!0,t.set(_,w)}e(.7);let{u:g,paint:m}=Id(t),p=0;function y(v,_,w=1){let b=new v(_*w),T=new Uint8Array(b.buffer),C=w*v.BYTES_PER_ELEMENT,A=new Uint8Array(d,p,T.length);p+=T.length;let S=0;for(let R=0;R<C;R++)for(let D=R;D<T.length;D+=C)T[D]=A[S++];for(let R=w;R<b.length;R++)b[R]+=b[R-w];return b}for(let[v,_,w,b,T,C,A,S]of c.batches){let R=new st,D=y(Uint16Array,T,3),N=new Float32Array(3*T);for(let U=0;U<N.length;U++)N[U]=A[U%3]+S[U%3]*D[U]/65535;R.setAttribute("position",new Ge(N,3)),R.setAttribute("normal",new Ge(y(Int8Array,T,3),3,!0));let k=y(Uint16Array,T,2);R.setAttribute("uv",new Xr(k,2)),R.setAttribute("island",new Ge(y(Uint16Array,T,2),2,!0));let W=new Vi(y(Uint8Array,T,12),12);["paint","finish","transport","visibility"].forEach((U,B)=>{R.setAttribute(U,new Gi(W,3,B*3,!0))}),R.setIndex(new Ge(y(T<65536?Uint16Array:Uint32Array,C),1)),R.computeBoundingSphere();let I=new qe(R,m(v,w,b));I.name=_,I.userData={file:w,flag:b,zone:v};let X=_?n:i,P=_||v;if(!X.has(P)){let U=new Rt;U.name=P,X.set(P,U),s.add(U)}X.get(P).add(I)}if(p!==d.byteLength)throw new Error("Mismatched geometry index");for(let[v,_]of n){c.pivots[v]?_.position.fromArray(c.pivots[v]):new Ze().setFromObject(_).getCenter(_.position);for(let w of _.children)w.position.copy(_.position).negate();_.userData.origin=_.position.clone()}return s.updateMatrixWorld(),{groups:n,rooms:i,u:g,survey:l}}function Nd(s,e,t,n,i){let r=()=>new ir(i?96:192,{generateMipmaps:!0,minFilter:rn,magFilter:wt}),o=r(),a=r(),c=new nr(.055,44,a);c.coordinateSystem=s.coordinateSystem,c.updateCoordinateSystem();for(let m of c.children)m.userData.reflection=!0;let l=[[-6.16,-3.5,-1.34,1.6,-4.8,1.38,.2],[-3.5,-.8,-1.33,1.52,-2.11,1.38,.06],[-.72,1.41,-1.2,.25,.14,1.36,-.26],[-.82,1.48,.28,1.26,.68,1.41,.87],[1.48,4,-1.35,1.26,2.55,1.48,.27],[4,7.8,-.93,1.63,6.25,1.46,.05]],h=0,u="",d="",f=null,x=!1,g=-1;return(m,p)=>{let{x:y,z:v}=t.position,_=y<-3.5?0:y<-.79?1:y<1.48?v<.28?2:3:y<4?4:5,w=l[_],b=[_,Math.round(8*n.day.value),Math.round(8*n.dusk.value),...Object.values(p.lights),...Object.values(p.lamps),p.monitors,p.hues.L,p.hues.R,...p.candles.list.map(C=>C.on),p.screens.getMode(),p.projector,...p.drawers,p.lift,p.fridge,p.freezer,p.shower,p.bathDoor,p.closetL,p.closetR,...Object.values(p.blinds)].join("/");if(d!==b&&(h=0,d=b,g=m,(!p.anyLight()||f!==w)&&(n.capture.value=0)),!h){if(u===b){n.capture.value=1;return}if(m-g<(x?.29:.09))return;f=w,c.position.set(...f.slice(4)),c.updateMatrixWorld(!0)}let T=n.capture.value;n.capture.value=0,a.texture.generateMipmaps=h===5,s.setRenderTarget(a,h),s.render(e,c.children[h]),s.setRenderTarget(null),n.capture.value=T,++h===6&&([o,a]=[a,o],n.roomImage.value=o.texture,n.capture.value=1,n.origin.value.copy(c.position),n.bounds.value.set(...f.slice(0,4)),h=0,x=!0,u=d)}}var zy=[["x",-.8,-1.41,.29],["x",1.51,-1.32,.29],["z",.28,-.73,-.6],["z",.28,.04,1.46],["x",4,-1.42,.42],["x",4,1.22,1.7],["x",4.6,-1,.42],["z",.4,4.06,4.53]],ky=[[-6.16,-.96,-.32,1.12],[-6.16,.53,1.23,.85],[7.81,-1.04,-.34,.85],[7.81,.44,1.14,.85]].map(([s,e,t,n])=>new Ze(new F(s-.12,n-.05,e-.05),new F(s+.12,2.53,t+.05)));function Vy(s,e,t){let{min:n,max:i}=s;for(let[r,o,a,c]of zy){let l=o-e[r];if(Math.abs(l)<t||(l>0?n[r]<=o:i[r]>=o))continue;let h=l/(n[r]-e[r]),u=l/(i[r]-e[r]),d=r==="x"?"z":"x",f=e[d],x=n[d]-f,g=i[d]-f;if(f+Math.min(x*h,x*u)<=a||f+Math.max(g*h,g*u)>=c)continue;let m=n.y-e.y,p=i.y-e.y;if(e.y+Math.min(m*h,m*u)>.01&&e.y+Math.max(p*h,p*u)<2.805)return!0}return!1}function Gy(s){let{index:e,attributes:{position:t}}=s,n=e.count>9e4?3750:e.count,i=[],r=e.array,o=t.array;for(let a=0;a<e.count;a+=n){let c=Math.min(n,e.count-a),l=new Ze,{min:h,max:u}=l;for(let d=a;d<a+c;d++){let f=r[d]*3,x=o[f],g=o[f+1],m=o[f+2];h.x=Math.min(x,h.x),h.y=Math.min(g,h.y),h.z=Math.min(m,h.z),u.x=Math.max(x,u.x),u.y=Math.max(g,u.y),u.z=Math.max(m,u.z)}i.push({start:a,count:c,box:l.expandByScalar(.05)})}return i}function Fd(s,e,t){let n=new Jn,i=new De,r=[];for(let[d,f]of t.rooms)if(d!=="shell")for(let x of f.children){let g=x.geometry;if(!g?.index||g.groups.length||x.material.transparent||Array.isArray(x.material)||g.attributes.position.isInterleavedBufferAttribute||g.attributes.position.itemSize!==3)continue;let m=Gy(g),p=()=>({ranges:m.map(()=>({start:0,count:0,materialIndex:0})),groups:[]});r.push({mesh:x,zone:d,parts:m,main:p(),nested:p(),all:g.groups,material:[x.material]})}let o=[];for(let[d,f]of t.groups)d.startsWith("mirror:")&&o.push({mesh:f,box:new Ze().setFromObject(f).expandByScalar(.04)});let a=[],c=[];function l(){for(let d of a)d.visible=!0;for(let d of c)d.mesh.material=d.material[0],d.mesh.geometry.groups=d.all;a.length=c.length=0}let h=s.onBeforeRender,u=s.onAfterRender;s.onBeforeRender=function(d,f,x,g){l(),h.call(this,d,f,x,g);let m=x===e,p=x.userData.reflection===!0;if(!m&&!p||f.overrideMaterial)return;let y=x.position,v=x.projectionMatrix;n.setFromProjectionMatrix(i.multiplyMatrices(v,x.matrixWorldInverse),d.coordinateSystem);let _=m?.035+e.near*Math.hypot(1,1/v.elements[0],1/v.elements[5]):0,w=m?T=>n.intersectsBox(T)&&!Vy(T,y,_):T=>n.intersectsBox(T),b=!m||y.x<-6.15+_||y.x>7.8-_||y.y<_||y.y>2.81-_||y.z<-1.35||y.z>1.63||ky.some(w);if(m)for(let T of o)T.mesh.visible&&!w(T.box)&&(T.mesh.visible=!1,a.push(T.mesh));for(let T of r){let{mesh:C,zone:A,parts:S}=T;if(!C.visible)continue;let{ranges:R,groups:D}=m?T.main:T.nested;if(D.length=0,A!=="outside"||b){let N=null;for(let k of S)w(k.box)&&((!N||k.start-N.start-N.count>3750)&&(N=R[D.length],N.start=k.start,N.count=0,D.push(N)),N.count=k.start+k.count-N.start)}D.length?(D.length>1||D[0].count!==C.geometry.index.count)&&(C.geometry.groups=D,C.material=T.material,c.push(T)):(C.visible=!1,a.push(C))}},s.onAfterRender=function(d,f,x){l(),u.call(this,d,f,x)}}var Od=.0025000000000000005,Ss=1/60,{max:an,min:cn,abs:du,round:Ri,floor:pu,sqrt:Hy}=Math;function Wy(s,e){if(s<-6.155||s>7.804)return 3;if(s<-.85){let t=cn(1,an(0,(s+2.22)/.84)),n=s<-4.69?-1.343:s<-3.5?-.92:-1.333;return e<n||e>1.604-.342*t*t*(3-2*t)?3:s<-5.81&&e>-.28&&e<.6?.685:s>=-3.5&&e<-.68?s<-2.86?1.84:s>=-2.55&&s<-1.8?.965:.94:s>-1.47&&e<.34?.94:0}return s<1.54?e>1.262?3:e>.31?0:e>.24?s>-.58&&s<.01?.0165:3:e<-1.2||s<-.71||s>1.41?3:s>=.677?.4805:s>-.074&&s<.61&&e<-.68?.843:s>-.51&&s<-.09&&e<-.46?e<-.94?.84:.44:.004:s<3.96?e>1.262||e<-1.349?3:s<1.93&&e>-.71&&e<.32?.99:0:s<4.04?e>.44&&e<1.2?.008:3:e>1.628||e<(s<4.65?.44:s<7.56?-.918:-1.12)?3:s<4.61&&e>1.24?.54:s>4.66&&s<5.1&&e>1.36?.465:s>5.17&&s<5.67&&e>1.18?.58:0}function Bd(){let s=()=>new Float32Array(19596),e=s(),t=s(),n=s(),i=s(),r=s(),o=s(),a=s(),c=[],l=[],h=[],u=[],d=Ri((.25- -1.45)/.05);for(let N=0,k=0;N<69;N++)for(let W=0;W<284;W++,k++)if(e[k]=Wy(-6.25+W*.05,-1.45+N*.05),e[k]!==3&&(c.push(k),e[k-1]<3&&l.push(k-1),e[k-284]<3)){let I=-6.25+W*.05;(N===d+1&&I>-.58&&I<.01?u:h).push(k-284)}let f=Uint16Array.from(c),x=Uint16Array.from(l),g=Uint16Array.from(h),m=Uint16Array.from(u),p=s(),y=0,v=!1,_=!1;function w(){y=0,v=_=!1,t.set(e);for(let N of[n,i,o,a,r,p])N.fill(0)}w();function b(N,k,W){if(!(W>0))return;let I=Ri((N- -6.25)/.05),X=Ri((k- -1.45)/.05);if(I<0||X<0||I>=284||X>=69)return;let P=X*284+I;if(e[P]===3)return;let U=0;for(let B=0;B<2;B++)for(let K=-4;K<=4;K++)for(let V=-4;V<=4;V++){let Q=17-V*V-K*K,te=P+K*284+V;Q<=0||!(e[te]<=e[P]+.002)||(B?p[te]+=W*Q/(Od*U):U+=Q)}v=_=!0}function T(N,k,W){let I=Ri((N- -6.25)/.05),X=Ri((k- -1.45)/.05);if(!v||!(W>0)||I<0||X<0||I>=284||X>=69)return 0;let P=e[X*284+I],U=0;for(let B=0;B<2;B++)for(let K=-3;K<=3;K++)for(let V=-3;V<=3;V++){let Q=(X+K)*284+I+V;if(V*V+K*K>9||!(e[Q]<3))continue;let te=t[Q]-an(P,e[Q]);te<=0||(B?t[Q]-=te*cn(1,W/U):U+=te*Od)}return cn(U,W)}function C(N,k,W){for(let I=0;I<N.length;I++){let X=N[I],P=X+k,U=t[X],B=t[P],K=an(e[X],e[P]),V=an(U,B)-K;if(V<=0){W[X]=0;continue}let Q=U-B,te=W[X]*.993+9.81*Ss/.05*cn(.25,V)*Q;te=cn(an(0,U-K)*.74,an(-an(0,B-K)*.74,te)),W[X]=te;let oe=Ss/.05*te;r[X]-=oe,r[P]+=oe}}function A(N){let k=cn(1,du(N)/1.52);for(let W=0;W<m.length;W++){let I=m[W],X=I+284,P=t[I]-t[X],U=an(t[I],t[X])-e[I],B=cn(U,.022+.018*U+.12*an(0,U-1.6)),K=Math.sign(P)*cn(du(P)*.74,.74*B*Hy(19.62*du(P))),V=a[I]*.993+9.81*Ss/.05*cn(.25,U)*P,Q=K+(V-K)*k,te=cn(.74*(t[I]-e[I]),an(-.74*(t[X]-e[X]),Q));a[I]=te,r[I]-=te*Ss/.05,r[X]+=te*Ss/.05}}function S(N,k=0){if(!v)return;y+=3*cn(N,.25);let W=pu(y/Ss);if(W){y-=W*Ss;for(let I=0;I<W;I++){C(x,1,o),C(g,284,a),A(k);for(let X=0;X<f.length;X++){let P=f[X],U=_?p[P]/W:0;t[P]=cn(2.65,an(e[P],t[P]+r[P]+U)),r[P]=0}}_&&(p.fill(0),_=!1);for(let I=0;I<f.length;I++){let X=f[I],P=t[X]-e[X],U=P>0?.5/an(.005,P):0;n[X]=(o[X]+o[X-1])*U,i[X]=(a[X]+a[X-284])*U}}}function R(N,k,W){let I=(N- -6.25)/.05,X=(k- -1.45)/.05,P=pu(I),U=pu(X),B=0,K=0,V=0,Q=0,te=0;if(v&&P>=0&&U>=0&&P<283&&U<68)for(let oe=0;oe<2;oe++)for(let Y=0;Y<2;Y++){let G=(U+oe)*284+P+Y;if(t[G]<=e[G])continue;let J=(Y?I-P:1-I+P)*(oe?X-U:1-X+U);B+=J,K+=t[G]*J,te+=(t[G]-e[G])*J,V+=n[G]*J,Q+=i[G]*J}return W.level=B?K/B:0,W.depth=B?te/B:0,W.vx=B?V/B:0,W.vz=B?Q/B:0,W}function D(N,k,W){if(!v)return;let I=(N- -6.25)/.05,X=(k- -1.45)/.05;for(let P=an(0,Ri(X)-3);P<=cn(67,Ri(X)+3);P++)for(let U=an(0,Ri(I)-3);U<=cn(282,Ri(I)+3);U++){let B=P*284+U,K=cn(.25,t[B]-e[B]);if(K<=0)continue;let V=U-I,Q=P-X,te=K*W*an(0,1-(V*V+Q*Q)/9);e[B+1]<3&&(o[B]+=te*(V+.5)),e[B+284]<3&&(a[B]+=te*(Q+.5))}}return{nx:284,nz:69,step:.05,x0:-6.25,z0:-1.45,bed:e,level:t,vx:n,vz:i,add:b,remove:T,update:S,reset:w,sample:R,disturb:D,get wet(){return v}}}var Ii=class s extends qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new yt;let n=this,i=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new fn,u=new F,d=new F,f=new F,x=new De,g=new F(0,0,-1),m=new je,p=new F,y=new F,v=new je,_=new De,w=this.camera,b=new Gt(r,o,{samples:l,type:Xn}),T=new rt({name:c.name!==void 0?c.name:"unspecified",uniforms:dr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(C,A,S){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),x.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),x.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(f),y.subVectors(d,g),y.reflect(u).negate(),y.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(x),w.up.reflect(u),w.lookAt(y),w.far=S.far,w.updateMatrixWorld(),w.projectionMatrix.copy(S.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(w.projectionMatrix),_.multiply(w.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=w.projectionMatrix;v.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],v.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],v.z=-1,v.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(v)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;let N=C.getRenderTarget(),k=C.xr.enabled,W=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(A,w),C.xr.enabled=k,C.shadowMap.autoUpdate=W,C.setRenderTarget(N);let I=S.viewport;I!==void 0&&C.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};Ii.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Xy=`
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
`,qy=`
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
`;function zd(s,e,t,n,i,r){let{nx:o,nz:a,step:c,x0:l,z0:h,bed:u,level:d,vx:f,vz:x}=t,g=new nn(c*(o-1),c*(a-1),o-1,a-1);g.rotateX(-Math.PI/2).translate(l+c*(o-1)/2,0,h+c*(a-1)/2),g.setAttribute("depth",new Ge(new Float32Array(o*a),1)),g.setAttribute("current",new Ge(new Float32Array(o*a*2),2));let{position:m,normal:p,depth:y,current:v}=g.attributes,_=Math.round((.25-h)/c)*o;for(let U=0;U<o;U++){let B=m.getX(U);B<-.62||B>.04||(m.setZ(_+U,.261),m.setZ(_+o+U,.281))}for(let U of[m,p,y,v])U.setUsage(Bt);g.computeBoundingSphere(),g.boundingSphere.radius+=2.75;let w=new Hi(new Float32Array(o*a),o,a,hr,gn);n.floodMap.value=w,n.floodGrid.value.set(l,h,1/c,0);let b=new Ii(new nn(1,1),{textureWidth:r?336:688,textureHeight:r?452:432,multisample:0,clipBias:2e-4});b.rotation.x=-Math.PI/2,b.camera.userData.reflection=!0;let T={clock:n.time,light:{value:1},hasScene:{value:0},backgroundImage:{value:null},planar:{value:0},projection:{value:new De},reflectionMap:{value:b.getRenderTarget().texture}},C=new rt({uniforms:T,vertexShader:Xy,fragmentShader:qy,side:At,transparent:!0,depthWrite:!1});C.forceSinglePass=!0;let A=new qe(g,C);A.renderOrder=-3,A.visible=!1,s.add(A);let S=-100,R=0,D=!1,N=0,k=[-1,1,-o,o],W=new De,I={};A.onBeforeRender=(U,B,K)=>{if(T.planar.value=T.hasScene.value=0,!(K!==e||U.getRenderTarget())){if(R>.003&&Math.abs(R-K.position.y)>.035){let V=R>K.position.y?Math.PI/2:-Math.PI/2,Q=n.time.value;(b.rotation.x!==V||Q-S>(r?.091:.041)||Math.abs(R-b.position.y)>.055)&&(S=Q,A.visible=!1,b.rotation.x=V,b.position.y=R,b.updateMatrixWorld(),b.onBeforeRender(U,B,K),A.visible=!0,W.copy(b.matrixWorld).invert(),T.projection.value.multiplyMatrices(b.material.uniforms.textureMatrix.value,W)),T.planar.value=1}i(U,K,T)}};let X=Yy(s);function P(U,B,K){if(T.light.value=K,A.visible=t.wet,n.floodGrid.value.w=+t.wet,!t.wet)return S=-100,n.submerged.value=0,R=0,D=!1,N=0,X.reset(),0;let V=e.position;t.sample(V.x,V.z,I),R=I.level,(D?V.y>R+.012:V.y<R-.012)&&(D=!D),N=ot.damp(N,+D,14,U),Math.abs(N-+D)<.002&&(N=+D),n.submerged.value=N,X.update(U,B,V,R,N,K);let Q=w.image.data;for(let te=0;te<d.length;te++){let oe=d[te],Y=oe-u[te];if(Y<1e-5&&(oe=0,u[te]>.005))for(let G=0;G<4;G++){let J=te+k[G];if(d[J]>u[J]+1e-5){oe=d[J],Y=oe-u[J];break}}Q[te]=oe,m.array[te*3+1]=oe+.0019,y.array[te]=Y,v.array[2*te]=f[te],v.array[2*te+1]=x[te]}for(let te=0;te<Q.length;te++){let oe=Q[te];p.array[3*te]=((Q[te-1]||oe)-(Q[te+1]||oe))/(2*c),p.array[3*te+2]=((Q[te-o]||oe)-(Q[te+o]||oe))/(2*c)}return w.needsUpdate=m.needsUpdate=p.needsUpdate=y.needsUpdate=v.needsUpdate=!0,N}return P}function Yy(s){let t=new Float32Array(1680),n=new st,i=new Ge(t,3);n.setAttribute("position",i);let r=new rt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
      }`}),o=new wn(n,r);return o.frustumCulled=!1,o.visible=!1,s.add(o),{reset(){o.visible=!1},update(a,c,l,h,u,d){if(o.visible=u>0,!!o.visible){r.uniforms.strength.value=u*Math.sqrt(d);for(let f=0;f<560;f++){let x=f*2.39996,g=3.1*Math.sqrt(f*.7864%1),m=l.x+g*Math.sin(x)+.026*Math.sin(f+2*c),p=l.z+g*Math.cos(x),y=h-((f*.763-c*(.18+.09*Math.sin(x)))%3+3)%3;i.setXYZ(f,m,y,p)}i.needsUpdate=!0}}}}function Vd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new st,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=kd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let x=kd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function kd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ge(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<t;x++){let g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function mu(s,e){if(e===Wl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fr||e===_o){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===fr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var{sin:Dn,cos:ws,atan2:Gd,hypot:Hd,exp:jy,max:gu,PI:wo}=Math,{damp:Wd,clamp:Xd}=ot,xu=F;function Zy(){let i=[];function r(f,x,g,m,p,y,v,_=0,w=0,b=0,T=null,C=12){let A=new _i(1,C,C/2),S=A.attributes.position,R=new Re(f),D=new Ge(new Float32Array(S.count*3),3);for(let N=0;N<S.count;N++){let k=S.getX(N),W=S.getY(N),I=S.getZ(N),X=.86+.14*W;D.setXYZ(N,R.r*X,R.g*X,R.b*X),T&&S.setXYZ(N,...T(k,W,I))}T&&A.computeVertexNormals(),A.setAttribute("color",D),A.scale(p,y,v).rotateX(_).rotateY(w).rotateZ(b).translate(x,g,m),i.push(A)}function o(){let f=Vd(i);return i.length=0,f.scale(.001,.001,.001)}r(16766242,0,2,-8,49,41,69,0,0,0,(f,x,g)=>{let m=gu(0,-g)**5;return[f*(1-.31*m),x*(1-.24*m)+m*.86,g-.09*m]},28);for(let f of[-1,1]){r(16756490,40*f,8,-15,11,19,35,.22,-.16*f),r(16768829,42*f,10,-14,11,18,34,.22,-.16*f,0,null,20);for(let x=0;x<3;x++)r(16767518,48*f,4+5*x,-19-x*4,5,5,19,.12+.1*x,-.11*f)}let a=o();r(16766242,0,26,1,40,39,39,0,0,0,(f,x,g)=>[f*(1-.07*x),x,g],28);for(let f of[-1,1])r(16753451,27*f,18,27,8,4,2,0,f*.76),r(2233895,21*f,32,33,5,6.4,3,0,f*.61,0,null,16),r(16775659,21*f-1,34,36,1.5,1.6,1.3);r(16736531,0,20,43,23,6.8,16,0,0,0,(f,x,g)=>[f,x+.42*f*f+.21*g*g,g],20);for(let f of[-1,1])r(11419153,f*6,26,46,1.4,.8,1.9);r(9384477,0,16.7,43,21,1.9,15);let c=o();r(16741396,0,13,43,20,4.3,14,-.04,0,0,null,18);let l=o();r(1848926,1,59,-1,31,6,32,.08,0,.17),r(16776435,0,65,-2,32,10,32,.08,0,.17),r(1451843,0,58,28,24,2.1,12,.09,0,.17),r(16756490,0,63,29,4.5,4.5,2);let h=o();for(let f of[-1,1])r(2233895,22*f,32,35,19,14,4,0,.53*f),r(2504009,23*f,32,38,15,11,3,0,.53*f),r(7577005,21*f,36,41,9,1.5,1,0,.52*f,.28),r(2233895,39*f,34,9,2.3,2.4,23,.12,-.04*f);r(2233895,0,34,42,10,2.1,2.3);let u=o();for(let f=0;f<6;f++)r(16776693,28+8*ws(f*wo/3),51+8*Dn(f*wo/3),16,6,6,4,0,.77);r(16736531,30,53,20,5,5,4);let d=o();return{body:a,head:c,bill:l,hat:h,shades:u,flower:d}}var gr=[1,.71,.64,.93,.8,1,.77],Ky=[[-1.78,.14,.055,-.87],[.35,-.32,.055,-.43],[-2.21,.36,.105,.48],[-.29,.77,.125,-1.7],[-3.71,.19,.15,1.1],[2.15,.65,.17,-1.4],[5.1,.43,.19,-1.2]];function qd(s,e,t,n=[]){let i=[],r=new It({vertexColors:!0,roughness:.29}),o=Object.values(Zy()).map(I=>{let X=new pn(I,r,gr.length);return X.count=0,X.frustumCulled=!1,X.visible=!1,X.instanceMatrix.setUsage(Bt),s.add(X),X}),[a,c,l,h,u,d]=o,f=[h,null,d,u,null,h,u],x=new ft,g=new ft,m=new ft;x.add(g),g.add(m),g.position.set(0,.032,.023);let p={},y={},v=new xu,_=new ht,w=new Set,b=s.getObjectByName("bathDoor"),T=0;function C(I,X,P,U){if(e.sample(I,P,y),y.depth<.025||Math.abs(y.level-X)>.14)return!1;for(let B of n)if(B.max.y>X-.02&&B.min.y<X+.11&&I>B.min.x-U&&I<B.max.x+U&&P>B.min.z-U&&P<B.max.z+U)return!1;return!0}function A(I){for(let X of Ky){if(w.has(X))continue;let[P,U,B,K]=X;if(e.sample(P,U,p),!(p.depth<B||!C(P,p.level,U,.075))){w.add(X),i.push({p:new xu(P,p.level-.073,U),v:new xu(0,.9,0),yaw:K,heading:K,turn:I+1.1,splash:I,quack:0}),T=I+1.4,e.disturb(P,U,.13);break}}}function S(I,X,P,U){let{p:B,v:K}=I,V=.083*gr[X];e.sample(B.x,B.z,p),P>=I.turn&&(I.heading+=1.72*Dn(P*2.3+X*7),I.turn=P+1.9+.8*ws(X+P)),I.answer&&P>=I.answer&&(I.answer=0,N(I,.84));let Q=.081+.033*Dn(P*6+X)+.17*I.quack,te=Dn(I.heading)*Q+Xd(p.vx,-.48,.48),oe=ws(I.heading)*Q+Xd(p.vz,-.48,.48);for(let J of i){if(I===J)continue;let _e=B.x-J.p.x,ve=B.z-J.p.z,Ie=gu(.001,Hd(_e,ve));Ie<.23&&(te+=_e/Ie*(.23-Ie)*1.9,oe+=ve/Ie*(.23-Ie)*1.9)}K.x=Wd(K.x,te,3,U),K.z=Wd(K.z,oe,3,U);let Y=p.level,G=(Y-B.y)*135-13*K.y;if(K.y+=G*U,B.y+=K.y*U,C(B.x+K.x*U,Y,B.z,V)?B.x+=K.x*U:(K.x*=-.65,I.heading=-I.heading),C(B.x,Y,B.z+K.z*U,V)?B.z+=K.z*U:(K.z*=-.65,I.heading=wo-I.heading),b&&Y<2.1){let J=ws(b.rotation.y),_e=Dn(b.rotation.y),ve=B.x-b.position.x,Ie=B.z-b.position.z,we=J*ve-_e*Ie,Ee=_e*ve+J*Ie-.019,ke=V+.029-Math.abs(Ee);if(we>-V&&we<.572+V&&ke>0){let q=Ee<0?-1:1;B.x+=_e*ke*q,B.z+=J*ke*q,I.heading=b.rotation.y+(q>0?0:wo)}}if(Hd(K.x,K.z)>.016){let J=Gd(K.x,K.z)-I.yaw;I.yaw+=Gd(Dn(J),ws(J))*(1-jy(-4*U))}P>I.splash&&(e.disturb(B.x-V*.7*Dn(I.yaw),B.z-V*.7*ws(I.yaw),.035),I.splash=P+.32),I.quack=gu(0,I.quack-U*1.85)}function R(I,X){if(e.wet){i.length<gr.length&&I>=T&&A(I);for(let P of o)P.count=0;for(let[P,U]of i.entries()){S(U,P,I,X);let B=I*3.7+P*1.7,K=U.quack*Dn(U.quack*wo*4);x.position.copy(U.p),x.position.y+=.004*Dn(B),x.scale.setScalar(gr[P]),x.rotation.set(-U.v.y*.25+.062*Dn(B*.9),U.yaw,.09*Dn(B)+.26*K,"YXZ"),g.rotation.set(-.24*K,.29*Dn(B*.62),.08*ws(B*.74)),m.position.y=-.012*Math.abs(K),x.updateMatrixWorld(),a.setMatrixAt(a.count++,x.matrixWorld),c.setMatrixAt(c.count++,g.matrixWorld),l.setMatrixAt(l.count++,m.matrixWorld);let V=f[P];V&&V.setMatrixAt(V.count++,g.matrixWorld)}for(let P of o)P.visible=P.count>0,P.visible&&(P.instanceMatrix.needsUpdate=!0)}}function D(I,X){let P=-1;for(let[U,B]of i.entries()){if(_.center.copy(B.p),_.center.y+=.034*gr[U],_.radius=.082*gr[U],!I.intersectSphere(_,v))continue;let K=v.distanceTo(I.origin);K<X&&(P=U,X=K)}return P}function N(I,X){I.quack=1,I.v.y=1.29*X,I.heading+=.74,e.disturb(I.p.x,I.p.z,.32*X),t("duck",I.p)}function k(I,X){let P=i[I];if(!P)return;N(P,1),P.answer=0;let U=.31;for(let B of i)B===P||B.p.distanceTo(P.p)>2.7||(B.answer=X+U,U+=.23)}function W(){i.length=0,w.clear(),T=0;for(let I of o)I.visible=!1,I.count=0}return{update:R,reset:W,pick:D,activate:k}}var An={kitchen:{x:-1.15,z:.07,drain:[-1.15,.754,.07],outlet:[-1.124,1.074,.063],sections:[[.743,.213,.203,0],[.918,.213,.203,0],[.94,.22,.21,0]],flow:27e-5,speed:8,radius:.016,spacing:.009},bath:{x:.267,z:-.9,drain:[.267,.71,-.9],outlet:[.267,.912,-.907],sections:[[.702,.022,.022,1],[.706,.076,.054,.86],[.717,.155,.098,.53],[.729,.19,.121,.53],[.75,.218,.135,.53],[.782,.234,.146,.53],[.83,.246,.157,.53],[.839,.25,.162,.53],[.843,.26,.169,.38]],flow:18e-5,speed:7,radius:.014,spacing:.0085},tub:{x:1.0435,z:-.476,drain:[1.05,.1595,-1.013],outlet:[1.05,.573,-1.003],sections:[[.1525,.2925,.6305,0],[.4805,.2925,.6305,0]],flow:45e-5,speed:22,radius:.022,spacing:.014}},{min:oi,max:vr,sqrt:$y,abs:Yd,exp:jd,PI:Zd}=Math,Un=1/120,Kd=9.81;function Jy(s,e,t){let n=0,i=s[0][0];for(let[r,o,a,c]of s){let l=c?((e/o)**(2/c)+(t/a)**(2/c))**(c/2):vr(e/o,t/a);if(l<=1)return n?i+(r-i)*(n-1)/(n-l||1):r;n=l,i=r}return i}function $d(s){let e=An[s],{x:t,z:n,sections:i,spacing:r}=e,[o,a,c]=i.at(-1),l=i[0][0],h=2*Math.ceil(a/r)+1,u=2*Math.ceil(c/r)+1,d=h*u,f=2*a/(h-1),x=2*c/(u-1),g=new Float32Array(d),m=new Float32Array(d),p=new Float32Array(d),y=t-a,v=n-c;for(let I=0;I<u;I++)for(let X=0;X<h;X++)g[X+I*h]=Jy(i,Yd(X*f-a),Yd(I*x-c));let _=[0],w=[l],b=0;for(let I=0;I<i.length;I++){let[X,P,U,B]=i[I],K=4;if(B){K=0;let Q=P,te=0;for(let oe=1;oe<=12;oe++){let Y=oe*Zd/24,G=P*Math.cos(Y)**B,J=U*Math.sin(Y)**B;K+=2*(Q-G)*(te+J)/(P*U),Q=G,te=J}}let V=K*P*U;I&&(_.push(_[I-1]+(b+V)*.5*(X-w[I-1])),w.push(X)),b=V}let T=_.at(-1),C={kind:s,nx:h,nz:u,ground:g,h:m,dx:f,dz:x,left:y,back:v,rim:o,floor:l,full:T,reset:R,tick:W,impact:N,open:!1},A=0,S=0;function R(){A=S=0,p.fill(0),m.fill(0),Object.assign(C,{volume:0,level:l,open:!1,outflow:0,spill:0,active:!1})}R();function D(I,X){let P=C.volume+I*X,U=vr(0,C.level-l),B=C.open?.62*Zd*e.radius**2*$y(2*Kd*U):0,K=oi(P,I*e.speed*B);C.outflow=K/I;let V=P-K;C.spill=vr(0,V-T)/I,C.volume=oi(T,V);let Q=1;for(;_[Q]<C.volume;)Q++;C.level=w[Q-1]+(w[Q]-w[Q-1])*(C.volume-_[Q-1])/(_[Q]-_[Q-1])}function N(I,X,P,U){let B=(I-y)/f,K=(X-v)/x;if(C.volume===0)return;let V=Math.ceil(2.6*U/oi(f,x)),Q=vr(0,Math.floor(B)-V),te=oi(h-1,Math.ceil(B)+V),oe=vr(0,Math.floor(K)-V),Y=oi(u-1,Math.ceil(K)+V),G=0,J=0;for(let _e=oe;_e<=Y;_e++)for(let ve=Q;ve<=te;ve++){let Ie=ve+_e*h;if(g[Ie]>=C.level)continue;let we=(((ve-B)*f)**2+((_e-K)*x)**2)/(U*U),Ee=(we-1)*jd(-we)*P;G+=Ee,p[Ie]+=Ee,J++}if(J)for(let _e=oe;_e<=Y;_e++)for(let ve=Q;ve<=te;ve++){let Ie=ve+_e*h;g[Ie]<C.level&&(p[Ie]-=G/J)}S=0}function k(){let I=C.level,X=oi(Kd*(I-l),.44*(oi(f,x)/Un)**2),P=X*Un/(f*f),U=X*Un/(x*x),B=jd(-Un*(s==="tub"?2.3:3.8)),K=0,V=0;for(let te=0,oe=0;te<u;te++)for(let Y=0;Y<h;Y++,oe++){if(g[oe]>=I){p[oe]=m[oe]=0;continue}let G=m[oe],J=Y&&g[oe-1]<I?m[oe-1]:G,_e=Y<h-1&&g[oe+1]<I?m[oe+1]:G,ve=te&&g[oe-h]<I?m[oe-h]:G,Ie=te<u-1&&g[oe+h]<I?m[oe+h]:G;p[oe]=(p[oe]+P*(J+_e-2*G)+U*(ve+Ie-2*G))*B,K+=G+p[oe]*Un,V++}let Q=V?K/V:0;for(let te=0;te<d;te++)if(g[te]<I){let oe=oi(.014,.87*(I-g[te]));m[te]=oi(oe,vr(-oe,m[te]+p[te]*Un-Q))}}function W(I,X){A+=oi(I,.25);let P=0,U=0;for(;A>=Un;)D(Un,X),P+=C.spill*Un,C.volume>0&&S<4?(k(),S+=Un):C.active&&(p.fill(0),m.fill(0)),C.active=C.volume>0&&S<4,A-=Un,U+=Un;U&&(C.spill=P/U)}return C}function Jd(s){let e=new Be,t,n;return(i,r,o)=>{o.hasScene.value=0,!(r!==s||i.getRenderTarget()||o.center&&r.position.distanceToSquared(o.center.value)>8)&&(n!==o.clock.value&&(i.getDrawingBufferSize(e),(!t||t.image.width!==e.x||t.image.height!==e.y)&&(t?.dispose(),t=new Jr(e.x,e.y),t.minFilter=t.magFilter=wt),i.state.activeTexture(i.getContext().TEXTURE0),i.copyFramebufferToTexture(t),n=o.clock.value),o.backgroundImage.value=t,o.hasScene.value=1)}}var Qy=`
  attribute float bed;
  varying vec3 world,up;
  varying float depth;
  void main(){
    world=position;
    depth=world.y-bed;
    up=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,e1=`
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
`;function Qd(s,e,t,n){let{nx:i,nz:r,dx:o,dz:a,left:c,back:l,ground:h,h:u,kind:d}=e,{x:f,z:x,sections:g,drain:m,outlet:p}=An[d],[,y,v]=g.at(-1),_=new nn(y*2,v*2,i-1,r-1);_.rotateX(-Math.PI/2).translate(f,e.floor,x),_.setAttribute("bed",new Ge(h,1));let{position:w,normal:b}=_.attributes;w.setUsage(Bt),b.setUsage(Bt);let T=new F(f,(e.rim+e.floor)/2,x);_.boundingSphere=new ht(T,Math.hypot(y,v,T.y-e.floor)+.025);let C={center:{value:T},halfSize:{value:new Be(y,v)},bulb:{value:d==="kitchen"?new F(-1.18,1.44,.22):new F(.26,2.06,-1.05)},jet:{value:new Be(p[0],p[2])},drain:{value:new Be(m[0],m[2])},clock:t.time,roomImage:t.roomImage,capture:t.capture,bounds:t.bounds,origin:t.origin,backgroundImage:{value:null},hasScene:{value:0},light:{value:1},flow:{value:0},suction:{value:0},opacity:{value:0}},A=new rt({uniforms:C,vertexShader:Qy,fragmentShader:e1,transparent:!0,depthWrite:!1}),S=new qe(_,A);S.visible=!1,S.renderOrder=-4,S.onBeforeRender=(N,k,W)=>n(N,W,C),s.add(S);let R=-1,D=!1;return(N,k,W)=>{let{level:I,volume:X,active:P,outflow:U}=e;if(S.visible=X>0&&!W,!X){R=-1;return}C.opacity.value=ot.smoothstep(I-e.floor,0,.004),C.light.value=N,C.flow.value=k;let B=Math.min(1,U/(d==="tub"?.018:.004));if(C.suction.value=B,!P&&!D&&R===I&&B===0)return;D=P||B>0,R=I;for(let V=0,Q=0;V<r;V++)for(let te=0;te<i;te++,Q++){let oe=(c+o*te-m[0])**2+(l+a*V-m[2])**2,Y=B*.018/(1+oe*1200);w.setY(Q,I+u[Q]-Y)}let K=w.array;for(let V=0,Q=1;V<r;V++)for(let te=0;te<i;te++,Q+=3){let oe=(K[te>0?Q-3:Q]-K[te<i-1?Q+3:Q])/(2*o),Y=(K[V>0?Q-3*i:Q]-K[V<r-1?Q+3*i:Q])/(2*a);b.setXYZ((Q-1)/3,oe,1,Y)}b.needsUpdate=w.needsUpdate=!0}}var{min:yr,max:_r,sin:qn,cos:br,sqrt:vu}=Math,t1={kitchen:[-1.48,.94,.07,.117,.353,.0022],bath:[.267,.843,-.677,.071,.314,.0011],tub:[.677,.4805,-.147,.081,.407,.01]},n1=`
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
`;function i1(s){return{light:{value:0},time:{value:0},capture:s?.capture||{value:0},roomImage:s?.roomImage||{value:null},origin:s?.origin||{value:new F},bounds:s?.bounds||{value:new je}}}function ep(s,e,t,n){let[i,r,o,a,c,l]=t1[e],h=e==="bath",u={},d=e==="kitchen"?[-1.62,.07]:h?[.267,-.55]:[.53,-.147],f=e==="kitchen"?150:h?210:48,x=0,g=e==="kitchen"?.02:h?.006:.025,m=7,p=30,y=7,v=new st,_=[],w=new Ge(new Float32Array(p*y*m*3),3);w.setUsage(Bt);let b=new Ge(new Float32Array(p*y*m*2),2),T=a/.37,C=[];for(let K=0;K<m;K++){let V=.15+.28*qn(K*2.41)**2,Q=(K-3)*c/m,te=1.6*K,oe=.032*Math.abs(K-3);C.push({velocity:V,center:Q,offset:te,delay:oe});for(let Y=0;Y<p;Y++)for(let G=0;G<y;G++){let J=(K*p+Y)*y+G;b.setXY(J,G/(y-1),Y/(p-1)),G&&Y&&_.push(J-y-1,J-y,J,J-y-1,J,J-1)}}v.setIndex(_),v.setAttribute("position",w),v.setAttribute("uv",b),v.boundingSphere=new ht(new F(i,r/2,o),.65);let A=new rt({transparent:!0,depthWrite:!1,side:At,uniforms:i1(t),vertexShader:`
      varying vec3 p;
      varying vec2 coord;
      void main(){
        p=position;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:n1+`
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
      }`});A.forceSinglePass=!0;let S=new qe(v,A);S.visible=!1,s.add(S);let R=new st,D=new Ge(new Float32Array(m*64*6),3).setUsage(Bt);R.setAttribute("position",D),R.boundingSphere=v.boundingSphere;let N=new yi(R,new Qn({transparent:!0,opacity:.31,depthWrite:!1}));N.visible=!1,s.add(N);let k=new Float32Array(96),W=0,I=0,X=0;function P(K){let V=_r(0,K*60-I),Q=Math.floor(V),te=(W+k.length-Q)%k.length;return k[te]+(k[(te+k.length-1)%k.length]-k[te])*(V-Q)}function U(K,V,Q,te){V=yr(.1,_r(0,V));let[oe,Y]=d,G=n.sample(oe,Y,u).level,J=_r(g,yr(r,G+.002)),_e=vu(2*(r-J)/9.81);x=Q>0?yr(6,x+V):_r(0,x-V);let ve=1+(f-1)*ot.smoothstep(x,1.25,5.4);if(G>=r){n.add(oe,Y,Q*ve*V),S.visible=N.visible=!1,k.fill(0),X=0;return}if(Q>1e-8)X=1.25;else if(X<=0)return;for(X-=V,I+=V*60;I>=1;)W=(W+1)%k.length,k[W]=Q,I--;let Ie=0,we=0,Ee=!1;for(let{center:ke,offset:q,velocity:He,delay:ce}of C){let de=i+(h?ke:-He*_e),ge=o+(h?He*_e:ke);for(let H=0;H<p;H++){let ee=_r(0,(H-7)/(p-8)),ue=_e*ee,re=T*yr(H/7,1)+ue+ce,O=P(re);O>0&&(Ee=!0);let z=(K-re)*13+q,ne=yr(1,vu(O/l)),ae=.77+.29*qn(q)+.19*br(2.47*z)+.17*qn(z),me=c/m*ne*(1+ee*(ae-1)+.11*qn(z))*(H<7?1.15:1/vu(1+4.5*ee)),Ae=yr(0,H/7-1)*a+He*ue,Te=ee*(.023*qn(q+K*2.6-ee*1.7)+.013*br(z*.42));for(let be=0;be<y;be++){let Ue=O>1e-8?be/(y-1)-.5:0,j=.0018*br(Ue*9+z)+.0014*qn(Ue*16+2*z),pe=ke+me*Ue+Te,ye=Ae+ee*(j+.009*qn(z*.27))-.006*Ue*Ue,Se=r+.0015+ne*(.003+j)*(1-ee)-4.905*ue*ue;w.setXYZ(Ie++,i+(h?pe:-ye),Se,o+(h?ye:pe))}}let Le=P(T+_e+ce),le=.023*qn(q+K*2.6-1.7)+.013*br(((K-T-_e-ce)*13+q)*.42),Z=de+(h?le:0),E=ge+(h?0:le);if(Le>0){let H=1-_e/.44;n.add(Z+(oe-Z)*H,E+(Y-E)*H,Le*V*ve/m)}for(let H=0;H<22;H++){let ee=(K+.0763*H+q)%.24;if(P(T+_e+ce+ee)<l*.008)continue;let ue=2.4*H+q,re=.42+.68*qn(ue*17)**2;if(!(ee>2*re/9.81))for(let O=0;O<2;O++){let z=ee+O*.007;D.setXYZ(we++,Z+z*.39*br(ue),J+_r(0,z*(re-4.905*z)),E+z*.39*qn(ue))}}let M=(K+.817*q)%.33;if(M<.23&&P(T+_e+ce+M)>l*.06)for(let H=0;H<22;H++)for(let ee=H;ee<=H+1;ee++){let ue=ee*Math.PI/11,re=.008+.19*M;D.setXYZ(we++,de+re*br(ue),J+.002,ge+re*qn(ue))}}S.visible=Ee,Ee&&(w.needsUpdate=!0,A.uniforms.light.value=te,A.uniforms.time.value=K),N.visible=we>0,we&&(D.needsUpdate=!0,R.setDrawRange(0,we),N.material.color.setRGB(.85*te,.94*te,te))}function B(){k.fill(0),X=I=W=0,S.visible=N.visible=!1,x=0}return{update:U,reset:B,destination:d}}var{sin:Xt,cos:Nn,sqrt:Ac,min:_u,max:tp,PI:np}=Math,{smoothstep:Ts,clamp:s1,damp:ip}=ot,To=2*np,sp=(s,e)=>(Ac(e*e+19.62*s)-e)/9.81;function bu(s,e,t){let n=new st,i=new Ge(new Float32Array(e*6),3).setUsage(Bt);n.setAttribute("position",i);let r=new yi(n,new Qn({transparent:!0,opacity:t,depthWrite:!1}));r.visible=!1,r.frustumCulled=!1,s.add(r);let o=0;return{point(a,c,l){i.setXYZ(o++,a,c,l)},ripple(a,c,l,h){for(let u=0;u<12;u++){let d=u*To/12,f=(u+1)*To/12;i.setXYZ(o++,a+h*Nn(d),c,l+h*Xt(d)),i.setXYZ(o++,a+h*Nn(f),c,l+h*Xt(f))}},draw(a){r.visible=o>0,o&&(n.setDrawRange(0,o),i.needsUpdate=!0,r.material.color.setRGB(a*.86,a*.95,a),o=0)}}}function r1(s,e){let t=bu(s,2e3,.38),n=Array.from({length:54},(l,h)=>{let u=h<18?1:.9*Ac((h-17)/36),d=h<18?h*To/18:2.39996*h,f=u*Nn(d),x=u*Xt(d),g=1.953+x*.027,m=1.69-.41*x;return{x:1.05+.038*f,y:g,z:-.958+.027*x,vx:.435*f,vy:m,vz:1.53+.41*x}}),i=0,r=-10,o=!1,a=0,c=0;return(l,h,u,d,f)=>{if(d&&(i=a=0,r=-10,o=!1),h!==o&&(h?i=l:r=l,o=h),!h&&l-r>.85)return t.draw(u),0;let x=tp(e.level,.154,f),g=0;for(let m=0;m<n.length;m++){let p=n[m];if(p.y<=x){g+=+h;continue}p.end=sp(p.y-x,p.vy),l>=i+p.end&&(h||l<r+p.end)&&(g++,l>=a&&m===c&&(e.impact(p.x+p.vx*p.end,p.z+p.vz*p.end,.24,.027),a=l+.012,c=(c+17)%n.length));for(let v=0;v<24;v++){let _=2.39996*v+m,w=(l+.618*m+(v+.21*Xt(_))*.027)%.648;if(w>l-i||!h&&w<l-r||w>p.end+.115)continue;let b=.017*Xt(89*(l-w)+_),T=w>p.end?.005:.008+.009*Nn(_)**2;for(let C=0;C<2;C++){let A=w+C*T,S=_u(A,p.end),R=A-S;t.point(p.x+(p.vx+b)*S+R*.44*Xt(_),p.y-S*(p.vy+4.905*S)+R*(.6-4.905*R),p.z+(p.vz+b)*S+R*.44*Nn(_))}}let y=(l+m*.107)%.28;x<.16&&m%2===0&&l-i>=p.end+y&&(h||l-r<=p.end+y)&&t.ripple(p.x+p.vx*p.end,x+.001,p.z+p.vz*p.end,.004+.15*y)}return t.draw(u),g/n.length}}function yu(s,e,t,n,i,r){let{outlet:[o,a,c],drain:l}=An[e.kind],h=1.07,u=new Tn(1,1,1,12,32,!0),d=u.attributes.position.setUsage(Bt),f=new Ge(new Float32Array(3*d.count),3).setUsage(Bt);u.setAttribute("color",f);let x=new qe(u,new Wt({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}));x.position.set(o,a,c),x.visible=!1,u.boundingSphere=new ht(new F(0,(l[1]-a)/2,0),a-l[1]),s.add(x);let g=bu(s,100,.68),m=0,p=-10,y=!1,v=0;return(_,w,b,T,C,A)=>{C&&(m=v=0,p=-10,y=!1);let S=tp(l[1],e.level,A);if(t&&(t.rotation[n]=ip(t.rotation[n],b?i:0,20,w)),b!==y&&(b?m=_:p=_,y=b),a<=S)return x.visible=!1,g.draw(T),+b;let R=sp(a-S,h);if(!b&&_-p>R+.32)return x.visible=!1,g.draw(T),0;let D=b?0:_-p,N=_u(R,_-m);if(x.visible=D<N,x.visible){for(let W=0;W<=32;W++){let I=D+(N-D)*W/32,X=(_-I)*79,P=I*(h+4.905*I),U=r*Ac(h/(h+9.81*I));for(let B=0;B<=12;B++){let K=B*To/12,V=W*13+B,Q=Xt(K*3+X)+.65*Nn(K*5-X*.79),te=U*(1+.065*Q);d.setXYZ(V,te*Xt(K)+.003*I*Xt(X),-P,te*Nn(K));let oe=.44+.49*Nn(3*K+.28*Q)**6+.084*Q;f.setXYZ(V,.69*oe,.89*oe,oe)}}d.needsUpdate=f.needsUpdate=!0,x.material.color.setScalar(T)}let k=_>=m+R&&(b||_<p+R);if(k&&_>=v){let W=Ac(h*h+19.62*(a-S));e.impact(o+.004*Xt(43*_),c+.003*Nn(35*_),W*(.2+.086*Xt(_*23)),r*1.45+.008),v=_+.035+.012*Xt(_*41)}for(let W=0;W<48;W++){let I=2.39996*W,X=(_+.0957*W)%.241,P=.52+.58*Xt(11*W)**2;if(!(X>_-m-R||!b&&X<_-p-R||X>2*P/9.81))for(let U=0;U<2;U++){let B=_u(2*P/9.81,X+U*.007),K=r*.7+(.16+.34*Nn(W)**2)*B;g.point(o+K*Xt(I),S+B*(P-4.905*B),c+K*Nn(I))}}if(e.level-e.floor<.004)for(let W=0;W<3;W++){let I=(_+.09*W)%.27;I<_-m-R&&(b||I>=_-p-R)&&g.ripple(o,S+.002,c,.009+.24*I)}return g.draw(T),+k}}function o1(s,e){let t={spin:{value:0},age:{value:0},light:{value:1}},n=new qe(new no(0,1,64,25),new rt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));n.rotation.x=-np/2,s.add(n);let i=bu(s,180,.75);return(r,o)=>{let a=Ts(r,0,.6)*(1-Ts(r,2.1,3.7)),c=.258+.048*Ts(r,0,.9)-.091*Ts(r,.9,2.45)+.043*Ts(r,2.45,5);e.rotation.x=.51*Ts(r,0,.11)*(1-Ts(r,.18,.48));let l=.084+.62*(c-.24)+.002+.007*a;if(n.position.set(-.301,c,-.695),n.scale.set(l,l*1.33,1),t.age.value=s1(r,0,5),t.spin.value=a,t.light.value=o,a>0)for(let h=0;h<156;h++){let u=(r*.89+.618*h)%1,d=.98-.8*u,f=To*u+h*1.716+Xt(h*9.45)*.32;for(let x=0;x<2;x++){let g=f+x*(.024+.065*Xt(h)**2)*a,m=c+a*(.008*d*d-.035*Math.exp(-10*d*d))+.0025;i.point(-.301+l*d*Nn(g),m,-.695-l*1.33*d*Xt(g))}}i.draw(o*a)}}function a1(s,e){let{drain:[t,n,i]}=An[e.kind],r=e.kind==="bath"?.021:e.kind==="tub"?.033:.034,o=new qe(new Tn(r*.88,r,.006,32),new It({color:12895944,metalness:.28,roughness:.22}));o.position.set(t,n+.003,i);let a=new qe(new Tn(r*.97,r*.97,.002,32),new It({color:2697259}));a.position.y=-.003,o.add(a);let c=new qe(new Tn(.004,.004,.025,10),o.material);return c.position.y=-.015,o.add(c),s.add(o),l=>{o.position.y=ip(o.position.y,n+(e.open?.024:.004),17,l)}}function rp(s,e,t,n,i){let r=Jd(n),o={},a=Object.keys(An).map(l=>{let h=o[l]=$d(l),u=An[l],d=l==="kitchen",f=l==="tub",x=d?yu(s,h,e.get("tapHandle"),"z",.57,.009):f?yu(s,h,null,null,0,.0116):yu(s,h,e.get("bathHandle"),"x",-.43,.0074),g=f?r1(s,h):null,m=Qd(s,h,t,r),p=ep(s,l,t,i),[y,v]=p.destination,_={},w=a1(s,h),b=!1;return{reset(){b=!0,h.reset(),p.reset()},update(T,C,A,S,R){d&&(S=R);let D=i.sample(y,v,_).level,N=x(T,C,d?A.tap:f?A.tubTap:A.bathTap,S,b,D),k=g?g(T,A.valve,S,b,D):0;h.tick(C,(u.flow*N+22e-5*k)*u.speed),h.submerged=D>h.rim,h.submerged&&(h.volume=h.full,h.level=h.rim,h.open&&i.remove(y,v,Math.min(h.outflow*15*C,(D-h.rim)*.1))),m(S,N,h.submerged),p.update(T,C,h.spill,S),w(C),b=!1}}}),c=o1(s,e.get("flush"));return{pools:o,copy:r,reset(){for(let l of a)l.reset()},update(l,h,u,d){let f=u.lamps.bath?.95:.019,x=u.lights.kitchen_uc||u.lights.kitchen_ceil?.98:.019+d*.48;for(let g of a)g.update(l,h,u,f,x);c(l-u.flushAt,f)}}}function op(s){let e=new pn(new _i(1,9,6),new so,110);e.instanceMatrix.setUsage(Bt),e.frustumCulled=!1,s.add(e);let t=new ft,n=new F(0,1,0),i=new F,r=new Re,o,a,c,l;function h(f,x,g,m,p,y,v,_=null){t.position.set(a+f,x-.72,c+g*l),t.scale.set(m,p,y),_?t.quaternion.setFromUnitVectors(n,_):t.quaternion.identity(),t.updateMatrix(),e.setMatrixAt(o,t.matrix),e.setColorAt(o++,r.setHex(v))}function u(f,x,g,m){i.set(x[0]-f[0],x[1]-f[1],(x[2]-f[2])*l),h((f[0]+x[0])*.5,(f[1]+x[1])*.5,(f[2]+x[2])*.5,g,i.length()*.57,g,m,i.normalize())}function d(f,x,g,m,p){l=x,a=l===1?-8.41:-9.86,c=l*(f*1.15%32-16);let y=f*5.52,v=Math.sin(y),_=.03*Math.cos(y*2),w=.864+_,b=3418404,T=2568259;h(0,w+.285,0,.205,.393,.16,g),h(0,w+.701,.026,.116,.16,.118,m),h(0,w+.777,-.014,.124,.117,.126,b),h(0,w+.705,.135,.032,.027,.032,m);let C=[.245,w+.125,.302];for(let D of[-1,1]){let N=[D*.104,w-.395,D*v*.156+.09],k=[D*.107,.073+.135*Math.max(0,D*Math.cos(y)),D*v*.336];u([D*.104,w,0],N,.094,T),u(N,k,.07,T),h(k[0],k[1]-.012,k[2]+.033,.074,.057,.132,15459288);let W=[D*.213,w+.181,-D*v*.096],I=D===1?C:[D*.221,w-.08,.072+v*.225];u([D*.153,w+.48,0],W,.079,g),u(W,I,.066,g),h(...I,.045,.075,.045,m)}let A=1+.087*Math.sin(f*2),S=.32+.022*Math.sin(y*3);h(.39,S,A,.117,.137,.285,p),h(.39,S+.122,A+.211,.126,.134,.133,p),h(.39,S+.09,A+.331,.076,.067,.111,p),h(.39,S+.118,A+.421,.04,.034,.027,b),u([.39,S,A-.19],[.39+.105*Math.sin(y*2),S+.163,A-.425],.043,p);for(let D of[-1,1]){h(.39+.103*D,S+.14,A+.19,.044,.099,.078,b);for(let N of[-1,1]){let k=.39+D*.075,W=A+.172*N;u([k,S,W],[k,.025+.077*Math.max(0,D*N*Math.sin(y*1.74)),W+.12*N*D*Math.cos(y*1.74)],.038,p)}}let R=[.33,.533,.65];u(C,R,.009,10106661),u(R,[.39,S+.076,A+.164],.009,10106661)}return(f,x,g,m)=>{e.visible=m.x<-2,e.visible&&(o=0,d(f+11,1,10900532,12946026,11761731),d(f*.91+24,-1,2510932,8672825,14141364),e.count=o,e.material.color.setScalar(.06+.86*x+.28*g),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0)}}var Je=(s,e)=>s+Math.random()*(e-s),As=s=>Math.min(1,Math.max(0,s)),Mu=([s,,e])=>s>-.75&&s<1.44&&e<.265,ap=[15500,2950,1150,470],cp=[1,.66,.38,.14],c1=["living","office","bedroom"];function l1(s,e,t){let n=.001,i=.999;for(let r=0;r<3;r++){let o=e[r]-s[r]||1e-10,a=(t[r]-s[r])/o,c=(t[r+3]-s[r])/o;if(n=Math.max(n,Math.min(a,c)),i=Math.min(i,Math.max(a,c)),i<n)return!1}return!0}function u1(s){let e=Math.ceil(s.sampleRate*5.73),t=s.createBuffer(1,e,s.sampleRate),n=s.createBuffer(1,e,s.sampleRate),i=t.getChannelData(0),r=n.getChannelData(0),o=0,a=0,c=0;for(let l=0;l<e;l++){let h=Math.random()*2-1;o=.997*o+.014*h,a=.964*a+.045*h,c=.61*c+.112*h,i[l]=h*.44,r[l]=o+a+c+.073*h}return{white:t,pink:n}}function h1(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(.34*e),e);for(let i=0;i<2;i++){let r=t.getChannelData(i);for(let o=Math.round(.019*e);o<r.length;o++)r[o]=Je(-1,1)*.03*Math.exp(-21*o/e);for(let o of[.006,.011,.017,.026,.041]){let a=Math.round(e*(o+Je(-.001,.001)));r[a]+=Je(.13,.22)*Math.exp(-25*o)}}let n=s.createConvolver();return n.normalize=!1,n.buffer=t,n}function lp(s,e){let t,n,i,r,o,a,c=!0,l,h,u=!0,d=-1,f=0,x=[0,0,0],g={},m={},p=[],y=new WeakMap;function v(ce){let de=t.createGain();return de.gain.value=ce,de}function _(ce,de,ge){let Le=t.createBiquadFilter();return Le.type=ce,Le.frequency.value=de,Le.Q.value=ge,Le}function w(ce,de,ge=.065){Math.abs((y.get(ce)??ce.value)-de)<1e-4||(y.set(ce,de),ce.setTargetAtTime(de,t.currentTime,ge))}function b(ce){let de=0;for(let ge of h||[])if(l1(x,ce,ge)&&++de===2)break;return Mu(x)!==Mu(ce)?u?de:Math.min(3,2+de):de?de+1:0}function T(ce,de=!1){let ge=t.createPanner();ge.panningModel="equalpower",ge.refDistance=.82,ge.rolloffFactor=.94,ge.setPosition(...ce);let Le=b(ce),le=v(cp[Le]),Z=_("lowpass",ap[Le],-3);return Z.connect(le).connect(ge).connect(i),de&&p.push({point:ce,level:le,eq:Z,h:Le}),Z}function C(ce,de,ge,Le,le="pink"){let Z=v(0);Z.connect(de);let E,M;le==="sine"?(E=t.createOscillator(),E.frequency.value=ge,E.connect(Z),E.start()):(E=t.createBufferSource(),E.buffer=a[le],E.loop=!0,E.playbackRate.value=Je(.96,1.04),M=_("lowpass",ge,-3),E.connect(M).connect(Z),E.start(0,Math.random()*E.buffer.duration)),g[ce]=(H,ee,ue)=>{w(Z.gain,H*Le*.61,ue),ee&&w((M||E).frequency,ee,ue)}}let A,S,R,D,N,k,W,I={};function X(){t=new AudioContext,i=v(1),n=v(0),r=v(.22),i.connect(h1(t)).connect(r).connect(n),i.connect(n);let ce=t.createDynamicsCompressor();ce.threshold.value=-13,ce.knee.value=8,ce.ratio.value=6,o=_("lowpass",18e3,-3),n.connect(o).connect(_("highpass",38,-3)).connect(ce).connect(t.destination),a=u1(t);let de=T([-6.11,1.46,.87],!0),ge=T([-6.11,1.26,-.64],!0);k=T([7.76,1.47,.43],!0),C("road",de,320,.36),C("compressor",ge,118,.021,"sine"),C("blower",ge,670,.48),C("tiresN",ge,900,.37,"white"),C("tiresS",de,900,.37,"white"),C("leaves",k,1750,.16),C("rain",de,4200,.27,"white"),C("rainEast",k,2900,.18,"white"),C("purifier",T([4.88,.34,1.41],!0),790,.19),C("desk",T([2.17,.79,-.87],!0),750,.135),C("depth",i,246,.54),C("glide",i,325,.088);for(let[H,ee,ue]of[["living",-4.75,.2],["office",2.76,-.1],["bedroom",6.2,.25]]){let re=T([ee,2.52,ue],!0);C(H,re,430,.35),C(H+"Motor",re,118,.011,"sine")}let Le=T([-3.16,.42,-.51],!0);C("fridge",Le,380,.158),C("hum",Le,59.93,.017,"sine"),C("coil",Le,120.09,.009,"sine"),R=T([-1.12,.92,.062],!0);let le=T([1.05,.67,-.37],!0);C("spray",le,4860,.53,"white"),C("tile",le,955,.36),C("water",R,5200,.46,"white"),C("drain",R,630,.255),D=T([.267,.83,-.907],!0),N=T([-.301,.41,-.695],!0),C("lavatory",D,4190,.39,"white"),C("porcelain",D,1060,.24),C("spout",le,2150,.55,"white");for(let[H,ee]of[["kitchen",R],["bath",D],["tub",le]])I[H]=ee,C(H+"Outlet",ee,560,.65),C(H+"Spill",ee,3270,.65,"white");C("swirl",N,940,.83),C("refill",N,3100,.33,"white"),C("gas",T([-2.17,.98,-.99],!0),2120,.195,"white");let Z=T([-5.39,.73,-.755],!0);S=v(0),S.connect(Z),A=v(0);let E=v(0),M=T([5.344,.76,1.36],!0);W=v(0),A.connect(E).connect(Z),A.connect(W).connect(M),g.tvFire=H=>w(E.gain,+H),C("projectorFan",M,1080,.13),C("embers",A,255,.39),C("fire",A,2150,.18,"white"),document.addEventListener("visibilitychange",P)}function P(){clearTimeout(l);let ce=c&&!document.hidden;ce&&t.resume().catch(()=>{}),n.gain.setTargetAtTime(ce?.85:0,t.currentTime,.023),ce||(l=setTimeout(()=>t.suspend().catch(()=>{}),160)),d=-1}function U(){return t||X(),c=!c,P(),dispatchEvent(new CustomEvent("roomsound",{detail:c})),c}let B=["pointerdown","keydown","touchend"];function K(){for(let ce of B)window.removeEventListener(ce,K,!0);t||X(),P()}for(let ce of B)window.addEventListener(ce,K,!0);let V,Q=0;function te(ce,de){t||X(),c||U(),!V&&(ce.crossOrigin="anonymous",V=v(0),t.createMediaElementSource(ce).connect(V).connect(T(de.toArray(),!0)))}function oe(ce){Q=ce,V&&w(V.gain,ce*.8,.08)}function Y(ce,de,ge,Le,le,Z){let E=t.currentTime+le,M=v(0);return M.gain.setValueAtTime(0,E),M.gain.linearRampToValueAtTime(ge,E+Z),M.gain.exponentialRampToValueAtTime(1e-5,E+Le),M.connect(ce),de.stop(E+Le+.01),M}function G(ce,de,ge,Le,le,Z=0,E=.004){let M=t.createOscillator();M.frequency.setValueAtTime(de,t.currentTime+Z),M.frequency.exponentialRampToValueAtTime(ge,t.currentTime+Z+le*.43),M.start(t.currentTime+Z),M.connect(Y(ce,M,Le,le,Z,E))}function J(ce,de,ge,Le,le=0,Z=.002){let E=t.createBufferSource();E.buffer=a.white,E.start(t.currentTime+le,Je(0,4)),E.connect(_("bandpass",de,.74)).connect(Y(ce,E,ge,Le,le,Z))}function _e(ce,de,ge=2.8){if(!t||!c||document.hidden)return;let Le=ce==="alexa"?[7.575,.78,1.385]:de?.toArray(),le=Le?T(Le):i,Z=.42+.58*As(ge/5);switch(ce.split(":")[0]){case"kick":case"bounce":{let E=ce==="kick"?1:Z*.72;J(le,830,.76*E,.14),G(le,151,68,.23*E,.19),G(le,255,194,.052*E,.255,.008);break}case"cloth":case"bump":J(le,545,Z*.68,.26,.006,.024),J(le,2660,Z*.095,.21),ce==="bump"&&G(le,104,48,Z*.12,.18);break;case"thud":G(le,96,41,Z*.62,.34),J(le,210,Z*.9,.16,0,.003),G(le,1310,1240,Z*.035,.42,.004);break;case"clank":G(le,880,850,.07,.3),G(le,1530,1490,.035,.22,.003),J(le,2900,.18,.05);break;case"clink":{let E=Je(1900,2600);G(le,E,E*.985,Z*.06,.32),G(le,E*2.71,E*2.68,Z*.03,.2,.002),J(le,4200,Z*.2,.03);break}case"clatter":for(let E=0;E<4;E++)G(le,Je(180,260),Je(110,150),Z*(.2-E*.04),.09,E*Je(.04,.07));J(le,1500,Z*.5,.18,.01,.01);break;case"roll":for(let E=0;E<6;E++)J(le,Je(320,510),.5-E*.052,.18,E*E*.012,.02);break;case"closetL":case"closetR":case"drawer":case"fridge":case"freezer":case"bathDoor":case"lift":J(le,1160,.45,.083),J(le,305,.67,.37,.015,.056),G(le,132,73,.116,.18,.254),J(le,712,.48,.14,.258);break;case"splash":J(le,690,1.2,.42,0,.024),J(le,2300,.48,.29,.06,.031);for(let E=0;E<6;E++){let M=Je(130,640);G(le,M,M*1.85,.063,.107,E*.039)}break;case"candle":ce==="candle:light"?(J(le,2900,.5,.09,0,.004),J(le,1300,.32,.16,.03,.01),J(le,520,.24,.55,.14,.08)):(J(le,480,.55,.32,0,.05),J(le,1500,.16,.22,.02,.04));break;case"duck":{let E=Je(438,589);for(let M=1;M<=5;M++)G(le,E*M*1.14,E*M*.69,.135/M,.26,0,.046);J(le,1250,.32,.21,.01,.051);break}case"drain":G(le,741,285,.076,.071),J(le,680,.61,.125,.012);break;case"flush":G(le,495,234,.09,.092),J(le,1950,.4,.115,.03),G(le,171,74,.08,.16,.24);break;case"shower":case"blind":J(le,1320,.26,.57,0,.038);for(let E=0;E<7;E++)J(le,Je(2600,4420),Je(.09,.21),.066,.048*E+Je(0,.021));break;case"stove":for(let E=0;E<3;E++)J(le,3020,.44,.035,.071*E);break;case"alexa":G(le,659,659,.067,.42),G(le,988,988,.062,.62,.108);break;case"screen":J(le,1610,.4,.072),G(le,420,305,.06,.048);break;default:J(le,2580,.43,.041),J(le,1340,.58,.056,.027),G(le,573,350,.064,.066,.025)}}function ve(ce,de,ge,Le){return de<(m[ce]||0)?!1:(m[ce]=de+Je(ge,Le),!0)}let Ie=[[45,64,71,72],[41,60,64,69],[48,64,67,71],[43,62,69,71]];function we(){let ce=f%8,de=Ie[Math.floor(f/8)%Ie.length];if(f++,ce===3||ce===7||ce===5&&Math.random()<.6)return;let Le=440*2**((de[[0,2,3,0,1,3,2,0][ce]]-69)/12),le=ce?Je(.029,.046):.057;G(S,Le,Le,le,ce?2.7:4.5,0,.028),G(S,Le*2.004,Le*2,le*.36,1.4,0,.009)}let Ee=0,ke=1;function q(ce,de,ge,Le){ve("car",ce,8,36-19*ge)&&(Ee=ce+Je(2.5,5),ke=Je(5,11)*(Math.random()<.5?-1:1));let le=(ce-Ee)*ke,Z=1/(1+((le+.64)/4.1)**2),E=1/(1+((le-.87)/4.1)**2),M=.35+.45*ge+.55*Le;g.road((.36+.46*ge)*de+E*.28,265+E*232),g.tiresN(Z*M,610+1100*Z),g.tiresS(E*M,610+1100*E)}function He(ce,de,ge=0,Le=12){if(!t||!c||document.hidden||ce-d<.032)return;let le=ce-d;if(w(o.frequency,18e3*Math.pow(.032,de.immersion),.055),g.depth(de.immersion,215+64*Math.sin(ce*1.57)),de.immersion>.2&&ve("bubble",ce,.13,.62)){let pe=Je(127,307);G(i,pe,pe*1.85,.064,.18,.006,.027)}let Z=s.position,E=Math.hypot(Z.x-x[0],Z.y-x[1],Z.z-x[2]);g.glide(le<.25?As(E/le/5):0,330,.11),d=ce;let M=t.listener,H=s.matrixWorld.elements;s.position.toArray(x),M.setPosition(...x),M.setOrientation(-H[8],-H[9],-H[10],H[4],H[5],H[6]);let ee=x[0];h||(h=de.boxes.filter(pe=>pe[1]<.1&&pe[4]>2.52)),u=de.bathDoor;for(let pe of p){let ye=b(pe.point);pe.h!==ye&&(pe.h=ye,w(pe.level.gain,cp[ye],.093),w(pe.eq.frequency,ap[ye],.095))}w(r.gain,Mu(x)?.59:ee>4||ee<-3.5?.18:.32);let ue=de.mode==="live"?As(Math.min(Le-5.5,22-Le)/2):{day:1,dusk:.58,night:0}[de.mode],re=ge>=51&&!(ge>=71&&ge<=77)?1:0,O=.86+.1*Math.sin(ce*.71)+.04*Math.sin(ce*1.91);if(q(ce,O,ue,re),g.rain(re*O),g.rainEast(re*O),g.leaves(O*(.47+.42*ue),780+760*O),m.birds??=ce+Je(5,19),ue>.2&&!re&&ve("birds",ce,19,58)){let pe=Je(1850,2350);G(k,pe,pe*1.28,.014,.19,.28,.031),G(k,pe*1.43,pe*.97,.011,.29,.484,.026)}g.purifier(de.purifier?O:0),g.compressor(+de.ac,118+Math.sin(ce)*2,.47),g.blower(+de.ac,710+Math.sin(ce*.736)*110,.51),g.desk(+de.monitors,665+78*Math.sin(.41*ce),.23);for(let pe of c1){let ye=e?.get("fan:"+pe),Se=(ye?.userData.rpm??[0,1.05,3.5,8.7][de.fans[pe]])/8.7,Me=.92+.08*Math.sin(5*(ye?.rotation.y??ce));g[pe](Math.sqrt(Se)*Me,235+700*Se),g[pe+"Motor"](Se*Me)}let z=de.fridge||de.freezer?1.34:.82;g.fridge(z),g.hum(z),g.coil(z);let{kitchen:ne,bath:ae,tub:$}=de.water,me=pe=>(pe.level-pe.floor)/(pe.rim-pe.floor);for(let pe of[ne,ae,$]){let ye=pe.kind,Se=pe.outflow/(ye==="tub"?.03:.006),Me=pe.submerged?0:pe.spill/(ye==="tub"?.01:.002);if(g[ye+"Outlet"](Math.sqrt(Se)*Je(.83,1.14),280+270*me(pe)),g[ye+"Spill"](Math.sqrt(Me)*Je(.9,1.13),Je(2440,3610),.17),Se>.035&&ve(ye+"Bubble",ce,.063,.27)){let xe=Je(98,241)*(1.34-.57*me(pe));G(I[ye],xe,xe*1.7,.042,.143)}}if(g.spout(+de.tubTap*Je(.95,1.07),2320-980*me($)),g.spray(+de.valve*Je(.96,1.04),Je(4190,5400)-1110*me($)),g.tile(+de.valve*Je(.92,1.08)),g.water(+de.tap*Je(.92,1.08),Je(3940,5860)),g.drain(+de.tap*Je(.77,1.1),485+540*me(ne)),de.tap&&ve("splash",ce,.075,.36)){let pe=Je(370,1350);G(R,pe,pe*1.7,.024,.059)}if(g.lavatory(+de.bathTap*Je(.91,1.08),Je(3900,4700)),g.porcelain(+de.bathTap*Je(.78,1.1),740+830*me(ae)),de.bathTap&&ve("porcelain",ce,.064,.22)){let pe=Je(650,1520);G(D,pe,pe*1.53,.021,.073)}let Ae=ce-de.flushAt,Te=As(Ae*2.4)*As((2.63-Ae)*2.6),be=As((Ae-2.18)*3)*As((5-Ae)*1.6);if(g.swirl(Te*Je(.9,1.1),530+890*Te+130*Math.sin(Ae*11)),g.refill(be+Te*.74,be?3400:2220),Ae>1.3&&Ae<2.75&&ve("gulp",ce,.035,.118)){let pe=Je(85,189);G(N,pe,pe*1.86,.093,.155,0,.014),J(N,pe*2.7,.86,.23,0,.018)}g.gas(+de.stove*Je(.95,1.05));let Ue=de.screens.getMode();w(S.gain,(Ue==="spotify")*(1-Q),.2),Ue==="spotify"&&Q<.5&&ve("note",ce,.46,.46)&&we();let j=Ue==="fireplace"||de.projector;w(A.gain,+j),g.tvFire(Ue==="fireplace"),w(W.gain,de.projector?.67:0),g.projectorFan(+de.projector,940,.42),j&&(g.embers(Je(.76,1.09)),g.fire(Je(.4,.9)),ve("crackle",ce,.13,1.43)&&(J(A,Je(980,3400),Je(.16,.46),Je(.04,.15)),Math.random()<.35&&J(A,2450,.15,.054,.064)))}return{update:He,foley:_e,toggle:U,vinyl:te,vinylLevel:oe,get enabled(){return c}}}var f1=new De().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Mr=new je,Ao=new Be,Sr=new F,wr=new F,Su=new F,Ec=new F,Cc=new F,Eo=new De,Co=new fn,Pi=new je,up=new je,hp=new De,fp=new De,dp=new De;function pp(s,{color:e,clipBias:t=0,samples:n=0}){let i=new qe(s);i.isReflector=!0;let r=new rt({name:"PlanarMirror",uniforms:dr.clone(Ii.ReflectorShader.uniforms),vertexShader:Ii.ReflectorShader.vertexShader,fragmentShader:Ii.ReflectorShader.fragmentShader}),o=new De,a=new Gt(1,1,{samples:n,type:Xn});r.uniforms.tDiffuse.value=a.texture,r.uniforms.color.value=new Re(e),r.uniforms.textureMatrix.value=o,i.material=r;let c=new yt;c.userData.reflection=!0,i.camera=c;let l=[];{let{position:u}=s.attributes,d=new Ze().setFromBufferAttribute(u),f=(d.min.z+d.max.z)/2;for(let x of[d.min.x,d.max.x])for(let g of[d.min.y,d.max.y])l.push(new F(x,g,f))}let h=0;return i.lastDrawn=-1e9,i.draw=(u,d,f,x,g)=>{if(wr.setFromMatrixPosition(i.matrixWorld),Su.setFromMatrixPosition(f.matrixWorld),Eo.extractRotation(i.matrixWorld),Sr.set(0,0,1).applyMatrix4(Eo),Ec.subVectors(wr,Su),Ec.dot(Sr)>0)return!1;Ec.reflect(Sr).negate().add(wr),Eo.extractRotation(f.matrixWorld),Cc.set(0,0,-1).applyMatrix4(Eo).add(Su),Cc.subVectors(wr,Cc).reflect(Sr).negate().add(wr),c.position.copy(Ec),c.up.set(0,1,0).applyMatrix4(Eo).reflect(Sr),c.lookAt(Cc),c.far=f.far,c.updateMatrixWorld(),c.projectionMatrix.copy(f.projectionMatrix),dp.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld);let m=1,p=-1,y=1,v=-1,_=!1;for(let P of l){if(Mr.set(P.x,P.y,P.z,1).applyMatrix4(dp),Mr.w<=1e-4){_=!0;break}let U=Mr.x/Mr.w,B=Mr.y/Mr.w;m=Math.min(m,U),p=Math.max(p,U),y=Math.min(y,B),v=Math.max(v,B)}_&&(m=y=-1,p=v=1),u.getDrawingBufferSize(Ao);let w=4/Ao.x,b=4/Ao.y;if(m=Math.max(-1,m-w),p=Math.min(1,p+w),y=Math.max(-1,y-b),v=Math.min(1,v+b),p-m<=w||v-y<=b)return!1;let T=(p-m)/2*Ao.x*x,C=(v-y)/2*Ao.y*x,A=Math.min(1,g/Math.max(T,C));T=Math.max(8,Math.ceil(T*A)),C=Math.max(8,Math.ceil(C*A));let S=P=>Math.min(Math.ceil(g/128)*128,Math.ceil(P/128)*128),R=a.width,D=a.height;h=T<R/2&&C<D/2?h+1:0,(T>R||C>D||h>90)&&(a.setSize(Math.max(S(T),h>90?0:R),Math.max(S(C),h>90?0:D)),h=0),a.viewport.set(0,0,T,C),a.scissor.set(0,0,T,C),a.scissorTest=!0;let N=2/(p-m),k=2/(v-y);hp.set(N,0,0,-(p+m)/(p-m),0,k,0,-(v+y)/(v-y),0,0,1,0,0,0,0,1),c.projectionMatrix.premultiply(hp),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),fp.makeScale(T/a.width,C/a.height,1),o.copy(fp).multiply(f1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(i.matrixWorld),Co.setFromNormalAndCoplanarPoint(Sr,wr).applyMatrix4(c.matrixWorldInverse),Pi.set(Co.normal.x,Co.normal.y,Co.normal.z,Co.constant);let W=c.projectionMatrix.elements;up.set((Math.sign(Pi.x)+W[8])/W[0],(Math.sign(Pi.y)+W[9])/W[5],-1,(1+W[10])/W[14]),Pi.multiplyScalar(2/Pi.dot(up)),W[2]=Pi.x,W[6]=Pi.y,W[10]=Pi.z+1-t,W[14]=Pi.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),i.visible=!1;let I=u.getRenderTarget(),X=u.xr.enabled;return u.xr.enabled=!1,u.setRenderTarget(a),u.state.buffers.depth.setMask(!0),u.autoClear===!1&&u.clear(),u.render(d,c),u.xr.enabled=X,u.setRenderTarget(I),f.viewport!==void 0&&u.state.viewport(f.viewport),i.visible=!0,i.lastDrawn=performance.now(),!0},i.release=()=>{a.width>1&&(a.setSize(1,1),a.dispose())},i.getRenderTarget=()=>a,i}var Rc=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Wu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ti.extractUrlBase(e);o=Ti.resolveURL(l,this.path)}else o=Ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new or(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yp){try{o[at.KHR_BINARY_GLTF]=new Xu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new Cu;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new qu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new Yu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new ju;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function d1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ot);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Pn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new lo(h),l.distance=u;break;case"spot":l=new co(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Cu=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},Ru=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Lu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Gu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Hu=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Wu=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let x of u){let g=new De,m=new F,p=new ut,y=new F(1,1,1),v=new pn(x.geometry,x.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,g.compose(m,p,y));for(let _ in c)if(_==="_COLOR_0"){let w=c[_];v.instanceColor=new Wi(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&x.geometry.setAttribute(_,c[_]);ft.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},yp="glTF",Ro=12,mp={JSON:1313821514,BIN:5130562},Xu=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ro,r=new DataView(e,Ro),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===mp.JSON){let l=new Uint8Array(e,Ro+o,a);this.content=n.decode(l)}else if(c===mp.BIN){let l=Ro+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Ku[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ku[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Tr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},a,l,Ot,d)})})}},Yu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ju=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Ic=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let _=0;_!==a;_++){let w=o[g+_+a],b=o[g+_+c]*h,T=o[x+_+a],C=o[x+_]*h;r[_]=y*w+v*b+m*T+p*C}return r}},p1=new ut,Zu=class extends Ic{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return p1.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xp={9728:Ft,9729:wt,9984:Ba,9985:ar,9986:vs,9987:rn},gp={33071:In,33648:js,10497:Kn},wu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m1={CUBICSPLINE:void 0,LINEAR:cs,STEP:as},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new It({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Es(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function g1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function v1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function y1(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Au(t.attributes):e=s.indices+":"+Au(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Au(s.targets[n]);return e}function Au(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function $u(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var b1=new De,Ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new d1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new fs(this.options.manager):this.textureLoader=new ho(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Es(r,a,i),ai(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ti.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=wu[i.type],a=Tr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ge(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=wu[i.type],l=Tr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(g=new l(a,p*f,i.count*f/h),v=new Vi(g,f/h),t.cache.add(y,v)),m=new Gi(v,c,d%f/h,x)}else a===null?g=new l(i.count*c):g=new l(a,d,i.count*c),m=new Ge(g,c,x);if(i.sparse!==void 0){let p=wu.SCALAR,y=Tr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new y(o[1],v,i.sparse.count*p),b=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new Ge(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=w.length;T<C;T++){let A=w[T];if(m.setX(A,b[T*c]),c>=2&&m.setY(A,b[T*c+1]),c>=3&&m.setZ(A,b[T*c+2]),c>=4&&m.setW(A,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=xp[d.magFilter]||wt,h.minFilter=xp[d.minFilter]||rn,h.wrapS=gp[d.wrapS]||Kn,h.wrapT=gp[d.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==wt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Tt(g);m.needsUpdate=!0,d(m)}),t.load(Ti.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ai(u,o),u.userData.mimeType=o.mimeType||_1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xi,Kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Qn,Kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return It}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ot),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=At);let h=r.alphaMode||Tu.OPAQUE;if(h===Tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wt){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],Ot)}return r.emissiveTexture!==void 0&&o!==Wt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Es(i,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return vp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=y1(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=vp(new st,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?x1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=o[f],p,y=l[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new jr(g,y):new qe(g,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?p.geometry=mu(p.geometry,_o):m.mode===Fn.TRIANGLE_FAN&&(p.geometry=mu(p.geometry,fr));else if(m.mode===Fn.LINES)p=new yi(g,y);else if(m.mode===Fn.LINE_STRIP)p=new us(g,y);else if(m.mode===Fn.LINE_LOOP)p=new Kr(g,y);else if(m.mode===Fn.POINTS)p=new wn(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&v1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ai(p,r),m.extensions&&Es(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Es(i,u[0],r),u[0];let d=new Rt;r.extensions&&Es(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(ot.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new De;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,y=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let v=0,_=d.length;v<_;v++){let w=d[v],b=f[v],T=x[v],C=g[v],A=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let S=n._createAnimationTracks(w,b,T,C,A);if(S)for(let R=0;R<S.length;R++)p.push(S[R])}let y=new oo(r,void 0,p);return ai(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,b1)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new rr:l.length>1?h=new Rt:l.length===1?h=l[0]:h=new ft,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ai(h,r),r.extensions&&Es(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),ai(r,n),n.extensions&&Es(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Kt||d instanceof Tt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Zi[r.path]===Zi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Zi[r.path]){case Zi.weights:l=ei;break;case Zi.rotation:l=ti;break;case Zi.translation:case Zi.scale:l=ni;break;default:n.itemSize===1?l=ei:l=ni;break}let h=i.interpolation!==void 0?m1[i.interpolation]:cs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let x=new l(c[d]+"."+Zi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$u(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?Zu:Ic;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M1(s,e,t){let n=e.attributes,i=new Ze;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let h=$u(Tr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=$u(Tr[d.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ht;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function vp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ku[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return lt.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),ai(s,e),M1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?g1(s,e.targets,t):s})}function _p(s,e,t,n){let i=new Rt;i.visible=!1,s.add(i);let r=new ds(16774113,10192760,2.1),o=new Pn(16773852,1.7);o.position.set(-2,4,-3),s.add(r,o);let a;new Rc().load("./assets/flying_benson.glb",u=>{i.add(u.scene),i.scale.setScalar(1.14);let d=u.scene.getObjectByName("benson_body");if(d?.isMesh){let f=d.geometry.attributes.position;a={pos:f,rest:f.array.slice()}}});let c=!1,l=[];for(let[u,d]of e){if(!u.startsWith("mirror:"))continue;let f=d.children[0],x=f.geometry.clone(),g=new F().fromBufferAttribute(x.attributes.normal,1).normalize();u==="mirror:knife"&&g.set(-.5,.078,-Math.sqrt(.75)).normalize(),u==="mirror:bed"&&g.set(1,0,0);let m=new ut().setFromUnitVectors(new F(0,0,1),g),p=new F().fromBufferAttribute(x.attributes.position,0).add(f.position).projectOnVector(g),y=f.position.clone().sub(p);x.translate(...y.toArray()).applyQuaternion(m.clone().invert());let v=pp(x,{color:12303807,clipBias:2e-4,samples:n?0:4});v.material.side=At,v.position.copy(p),v.quaternion.copy(m),f.visible=!1,d.add(v),v.onBeforeRender=(_,w,b)=>{if(!(c||b!==t)){c=!0,i.position.copy(b.position),i.position.y+=.019*Math.sin(performance.now()*.0035)-.043,i.rotation.set(.25*b.rotation.x,b.rotation.y,b.rotation.z,"YXZ");for(let T of l)T.mirror.visible=!1;i.visible=!0,v.draw(_,w,b,(n?.75:1)*h.quality,n?1280:2048),i.visible=!1;for(let T of l)T.mirror.visible=!0;c=!1}},l.push({face:f,mirror:v})}let h={quality:1};return h.illuminate=(u,d)=>{r.intensity=.055+1.05*u+Number(d),o.intensity=.027+.9*u+.81*Number(d)},h.tick=()=>{let u=performance.now();if(a&&l.some(d=>u-d.mirror.lastDrawn<500)){let{pos:d,rest:f}=a;for(let x=0;x<d.count;x++){let g=x*3,m=Math.max(0,Math.abs(f[g])-.04);m>0&&d.setY(x,f[g+1]+m*.35*Math.sin(u*.008))}d.needsUpdate=!0}for(let{mirror:d}of l)u-d.lastDrawn>4e3&&d.release()},h}var bp=new F,S1=new ut,Mp=new F,Pc=class extends ft{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var ci=new De,w1=new De,Lc=class{constructor(e={}){let t=this,n,i,r,o,a={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:n,height:i}},this.render=function(m,p){let y=p.projectionMatrix.elements[5]*o;p.view&&p.view.enabled?(l.style.transform=`translate( ${-p.view.offsetX*(n/p.view.width)}px, ${-p.view.offsetY*(i/p.view.height)}px )`,l.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):l.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let v,_;p.isOrthographicCamera&&(v=-(p.right+p.left)/2,_=(p.top+p.bottom)/2);let w=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,b=p.isOrthographicCamera?`scale( ${w} )scale(`+y+")translate("+u(v)+"px,"+u(_)+"px)"+d(p.matrixWorldInverse):`scale( ${w} )translateZ(`+y+"px)"+d(p.matrixWorldInverse),C=(p.isPerspectiveCamera?"perspective("+y+"px) ":"")+b+"translate("+r+"px,"+o+"px)";a.camera.style!==C&&(h.style.transform=C,a.camera.style=C),g(m,m,p,b)},this.setSize=function(m,p){n=m,i=p,r=n/2,o=i/2,c.style.width=m+"px",c.style.height=p+"px",l.style.width=m+"px",l.style.height=p+"px",h.style.width=m+"px",h.style.height=p+"px"};function u(m){return Math.abs(m)<1e-10?0:m}function d(m){let p=m.elements;return"matrix3d("+u(p[0])+","+u(-p[1])+","+u(p[2])+","+u(p[3])+","+u(p[4])+","+u(-p[5])+","+u(p[6])+","+u(p[7])+","+u(p[8])+","+u(-p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(-p[13])+","+u(p[14])+","+u(p[15])+")"}function f(m){let p=m.elements;return"translate(-50%,-50%)"+("matrix3d("+u(p[0])+","+u(p[1])+","+u(p[2])+","+u(p[3])+","+u(-p[4])+","+u(-p[5])+","+u(-p[6])+","+u(-p[7])+","+u(p[8])+","+u(p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(p[13])+","+u(p[14])+","+u(p[15])+")")}function x(m){m.isCSS3DObject&&(m.element.style.display="none");for(let p=0,y=m.children.length;p<y;p++)x(m.children[p])}function g(m,p,y,v){if(m.visible===!1){x(m);return}if(m.isCSS3DObject){let _=m.layers.test(y.layers)===!0,w=m.element;if(w.style.display=_===!0?"":"none",_===!0){m.onBeforeRender(t,p,y);let b;m.isCSS3DSprite?(ci.copy(y.matrixWorldInverse),ci.transpose(),m.rotation2D!==0&&ci.multiply(w1.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(bp,S1,Mp),ci.setPosition(bp),ci.scale(Mp),ci.elements[3]=0,ci.elements[7]=0,ci.elements[11]=0,ci.elements[15]=1,b=f(ci)):b=f(m.matrixWorld);let T=a.objects.get(m);if(T===void 0||T.style!==b){w.style.transform=b;let C={style:b};a.objects.set(m,C)}w.parentNode!==h&&h.appendChild(w),m.onAfterRender(t,p,y)}}for(let _=0,w=m.children.length;_<w;_++)g(m.children[_],p,y,v)}}};var Uc=new F(.011,.175,.216),T1=s=>.064+s.day.value*.58+s.dusk.value*.17+.3;function Ar(s,e){let t=s.onBeforeCompile;s.onBeforeCompile=(i,r)=>{t?.call(s,i,r);for(let o of["floodMap","floodGrid","submerged","day","dusk","time"])i.uniforms[o]=e[o];i.vertexShader=i.vertexShader.replace("void main() {",`varying vec3 vWater;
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
  vec3 tint=vec3(${Uc.toArray().join(",")})*(.064+day*.58+dusk*.17+.3);
  outgoingLight=mix(outgoingLight*mix(vec3(1.),vec3(.48,.84,.96),submerged),tint,scatter);
}
#include <opaque_fragment>`)};let n=String(t||"");s.customProgramCacheKey=()=>"underwater"+n,s.needsUpdate=!0}var Sp=new Re,Dc=new F,wp=s=>`rgb(${Math.round(s.r*255)},${Math.round(s.g*255)},${Math.round(s.b*255)})`;function Tp(s,e,t,n,i={}){let r=!!e?.wet,o=0;if(r){let l=e.sample(t.x,t.z,{});l?.level!==void 0&&(o=ot.smoothstep(l.level-t.y,0,.031))}let a=r?s.submerged.value:0;Dc.set(1,1,1).lerp(new F(.64,.91,.97),o).multiply(new F(1,1,1).lerp(new F(.48,.84,.96),a)),i.multiply=wp(Sp.setRGB(Dc.x,Dc.y,Dc.z,Ot).convertLinearToSRGB());let c=T1(s);return i.haze=wp(Sp.setRGB(Uc.x*c,Uc.y*c,Uc.z*c).convertLinearToSRGB()),i.opacity=a*(1-Math.exp(-n.distanceTo(t)*.42)),i.active=o>0||a>0,i}var A1=/(^|\.)bensonperry\.com$|^127\.0\.0\.1$/.test(location.hostname)?new URL("/",location.href).href:"https://bensonperry.com/",E1=6,Io=2,Ep=s=>`${s}.xyz*=max(.5,1.-.1/length(${s}.xyz));`;function Qu(s){s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Ep("mvPosition")+"gl_Position=projectionMatrix*mvPosition;")},s.needsUpdate=!0}var C1=new rt({vertexShader:"void main(){vec4 p=modelViewMatrix*vec4(position,1.);"+Ep("p")+"gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",blending:Ln});function R1(s){s.updateWorldMatrix(!0,!1);let e=s.geometry.attributes.position,t=s.geometry.attributes.uv,n=[[0,0],[1,0],[0,1]].map(()=>new F),i=[1e9,1e9,1e9],r=new F;for(let m=0;m<e.count;m++){r.fromBufferAttribute(e,m).applyMatrix4(s.matrixWorld);let p=t.getX(m),y=t.getY(m);[[0,0],[1,0],[0,1]].forEach(([v,_],w)=>{let b=Math.hypot(p-v,y-_);b<i[w]&&(i[w]=b,n[w].copy(r))})}let[o,a,c]=n,l=a.clone().sub(o),h=c.clone().sub(o),u=l.length(),d=h.length();l.normalize(),h.normalize();let f=new F().crossVectors(l,h).normalize(),x=o.clone().addScaledVector(l,u/2).addScaledVector(h,d/2),g=new De().makeBasis(l,h,f);return{center:x,normal:f,width:u,height:d,quaternion:new ut().setFromRotationMatrix(g),sphere:s.geometry.boundingSphere.clone().applyMatrix4(s.matrixWorld)}}var I1="(min-width: 0px)",P1="(max-width: 1px)";function Ap(s){let e=s?.mediaText;!e||!/prefers-color-scheme/.test(e)||(s.mediaText=e.replace(/\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g,I1).replace(/\(\s*prefers-color-scheme\s*:\s*light\s*\)/g,P1))}function L1(s){if(!s)return;let e=s.documentElement,t=new Set,n=new Set;e.style.colorScheme="dark";let i=r=>{for(let o of r){o.media&&Ap(o.media);let a=o.selectorText||"";for(let[,c]of a.matchAll(/\.(dark(?:-mode|-theme)?|theme-dark)\b/g))t.add(c);for(let[,c]of a.matchAll(/\[(data-(?:theme|mode|color-scheme|bs-theme))\s*=\s*["']?dark["']?\]/g))n.add(c);o.cssRules&&i(o.cssRules)}};for(let r of s.styleSheets){Ap(r.media);try{i(r.cssRules)}catch{}}for(let r of[e,s.body])if(r){for(let o of t)r.classList.add(o);for(let o of n)r.setAttribute(o,"dark")}}function Cp(s,e,t,n){let i=new Lc,r=i.domElement;r.id="sites",r.setAttribute("aria-hidden","true"),document.body.prepend(r);let o=new dn,a=new Jn,c=new De,l=new F,h=[];window.top!==window&&(e=[]);for(let[v,_]of e){let w=s.get(v)?.children.find(k=>k.isMesh);if(!w)continue;Qu(w.material),t&&Ar(w.material,t);let b=R1(w),T=_,C=Math.round(_*b.height/b.width),A=Math.round(T*Io*.06),S=document.createElement("div");S.className="site",S.style.cssText=`width:${T*Io+2*A}px;height:${C*Io+2*A}px;padding:${A}px`;let R=document.createElement("i"),D=document.createElement("i");R.className="tint",D.className="haze",S.append(R,D);let N=new Pc(S);N.position.copy(b.center),N.quaternion.copy(b.quaternion),N.scale.setScalar(b.width/(T*Io)),N.visible=!1,o.add(N),h.push({name:v,mesh:w,f:b,w:T,h:C,box:S,object:N,tint:R,haze:D,look:"",iframe:null,ready:!1,shown:!1,material:null})}function u(v){let _=document.createElement("iframe");_.title="bensonperry.com",_.tabIndex=-1,_.width=v.w,_.height=v.h,_.style.zoom=Io,_.onload=()=>{try{L1(_.contentDocument)}catch{}v.ready=!0},_.src=A1,v.box.append(_),v.iframe=_,v.box.style.display="none",r.querySelector("[style*=preserve-3d]").append(v.box)}function d(v){let _=h.find(w=>w.name===v);if(!_?.ready)return null;try{return{s:_,doc:_.iframe.contentDocument}}catch{return null}}function f(v,_){let w=d(v);if(!w?.doc||!_)return null;let{s:b,doc:T}=w,C=T.elementFromPoint(_.x*b.w,(1-_.y)*b.h);return C&&{el:C,doc:T,s:b}}let x=!1,g=0,m=0,p={};function y(v,_){Tp(t,n?.(),v.f.center,_,p);let w=p.active?p.multiply+p.haze+p.opacity.toFixed(3):"";w!==v.look&&(v.look=w,v.tint.style.background=p.active?p.multiply:"",v.haze.style.background=p.active?p.haze:"",v.haze.style.opacity=p.active?p.opacity:0)}return{link(v,_){let w=f(v,_);return w?!!w.el.closest("a[href],button,[onclick],[role=button],summary,label"):null},click(v,_){let w=f(v,_);if(!w)return!1;let b=w.el.closest("a[href]"),T=b&&b.hash&&b.pathname===w.doc.location.pathname&&b.origin===w.doc.location.origin;return b&&!T&&/^(https?:|mailto:)/.test(b.href)?window.open(b.href,"_blank","noopener,noreferrer"):w.el.click(),!0},scroll(v,_,w,b){let T=f(v,_);if(!T)return!1;let C=T.el;for(;C&&C!==T.doc.documentElement;){let A=T.doc.defaultView.getComputedStyle(C);if(/(auto|scroll)/.test(A.overflowY+A.overflowX)&&(C.scrollHeight>C.clientHeight+1||C.scrollWidth>C.clientWidth+1))break;C=C.parentElement}return(C&&C!==T.doc.documentElement?C:T.doc.scrollingElement)?.scrollBy(w,b),!0},render(v,_,w){c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),a.setFromProjectionMatrix(c);let b=!1;for(let T of h){l.subVectors(v.position,T.f.center);let C=_&&l.length()<E1&&l.dot(T.f.normal)>.04;C&&!T.iframe&&u(T);let A=T.mesh.visible;for(let S=T.mesh.parent;S&&A;S=S.parent)A=S.visible;T.shown=C&&T.ready&&A&&a.intersectsSphere(T.f.sphere),T.object.visible!==T.shown&&(T.object.visible=T.shown),T.shown&&(T.material=T.mesh.material,T.mesh.material=C1,b=!0,t&&y(T,v.position))}(b||x)&&(r.style.visibility=b?"visible":"hidden",(g!==innerWidth||m!==innerHeight)&&i.setSize(g=innerWidth,m=innerHeight),i.render(o,v)),x=b,w();for(let T of h)T.shown&&(T.mesh.material=T.material)}}}var Cs=[24,10,10],Nc=760,D1=560,U1=11,eh=(s,e,t)=>s+Cs[0]*(e+Cs[1]*t),Rp=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Ip=["#d8342c","#2f7de1","#2fb65a","#e8c22e","#e7e9ee","#18b8c4","#c844c9","#ef7a24"];function Pp(s,e){let t=new Gt(1024,454,{samples:4});t.texture.colorSpace=mt,t.texture.anisotropy=4;let n=new Wt({map:t.texture,toneMapped:!1});Qu(n),Ar(n,e);let i=s.get("monitor");i?.traverse(V=>{V.isMesh&&(V.material=n)});let r=i?new Ze().setFromObject(i).getCenter(new F):new F,o=new dn;o.background=new Re(0);let a=new yt(38,1024/454,.5,80);a.position.set(0,.8,21),a.lookAt(0,0,0),o.add(new uo(16777215,.5));let c=new Pn(16777215,2.6);c.position.set(4,7,9);let l=new Pn(12110079,.7);l.position.set(-6,-3,4),o.add(c,l);let h=new io({color:16777215,specular:10132122,shininess:70}),u=new pn(new Tn(.24,.24,1,16,1,!0),h,Nc),d=new pn(new _i(.34,18,12),h,Nc);for(let V of[u,d])V.count=0,V.frustumCulled=!1,o.add(V);u.setColorAt(0,new Re),d.setColorAt(0,new Re);let f=new Set,x=new De,g=new ut,m=new F(0,1,0),p=new F,y=new F,v=new F,_=new F,w=new F,b=new Re,T=null,C=0,A=-1,S=0,R=!1,D=(V,Q)=>Q.set(V[0]-(Cs[0]-1)/2,V[1]-(Cs[1]-1)/2,V[2]-(Cs[2]-1)/2),N=V=>V.every((Q,te)=>Q>=0&&Q<Cs[te]),k=V=>N(V)&&!f.has(eh(...V)),W=(V,Q)=>[V[0]+Q[0],V[1]+Q[1],V[2]+Q[2]];function I(V){d.count>=Nc||(D(V,p),d.setMatrixAt(d.count,x.compose(p,g.identity(),w.set(1,1,1))),d.setColorAt(d.count,b),d.count++,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}function X(V,Q,te,oe){D(Q,p),D(te,y),_.subVectors(y,p),v.copy(p).addScaledVector(_,oe/2),g.setFromUnitVectors(m,_.normalize()),u.setMatrixAt(V,x.compose(v,g,w.set(1,oe,1))),u.instanceMatrix.needsUpdate=!0}function P(){for(let V=0;V<60;V++){let Q=Cs.map(oe=>Math.floor(Math.random()*oe));if(!k(Q))continue;let te=Rp.filter(oe=>k(W(Q,oe)));if(te.length)return b.set(Ip[Math.floor(Math.random()*Ip.length)]),f.add(eh(...Q)),I(Q),T={cell:Q,dir:te[Math.floor(Math.random()*te.length)],run:0,life:25+Math.floor(Math.random()*45)},!0}return!1}function U(){f.clear(),u.count=d.count=0,T=null,C=0,S=0,R=!1}function B(){let V=W(T.cell,T.dir);if(f.add(eh(...V)),T.cell=V,T.run++,--T.life<=0){I(V),T=null;return}let Q=k(W(V,T.dir)),te=Rp.filter(oe=>oe[0]*T.dir[0]+oe[1]*T.dir[1]+oe[2]*T.dir[2]===0&&k(W(V,oe)));if(!(Q&&(T.run<2||Math.random()>.28||!te.length))){if(!te.length){I(V),T=null;return}I(V),T.dir=te[Math.floor(Math.random()*te.length)],T.run=0}}function K(V){if(S>0){S-=V,S<=0&&U();return}if(!T&&(u.count>=D1||!P())){S=1.6;return}for(C+=V*U1;C>=1&&T;)if(C-=1,X(u.count,T.cell,W(T.cell,T.dir),1),u.setColorAt(u.count,b),u.instanceColor.needsUpdate=!0,u.count++,B(),!T||u.count>=Nc-1){C=0;break}R=!!T,T&&(X(u.count,T.cell,W(T.cell,T.dir),Math.max(C,.001)),u.setColorAt(u.count,b),u.instanceColor.needsUpdate=!0,u.count++)}return{power(V){n.color.set(V?16777215:0)},restart:U,render(V,Q,te,oe){if(!i||!oe||Q.distanceTo(r)>7||Q.z<r.z||(A<0&&(A=te),te-A<1/31))return;let Y=Math.min(.1,te-A);A=te,R&&(u.count--,R=!1),K(Y);let G=V.getRenderTarget();V.setRenderTarget(t),V.render(o,a),V.setRenderTarget(G)}}}var nh="https://bensonperry.com/",Lp=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",hour12:!0});function Dp(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Jt(s,e,t,n,i,r,o){s.font=i,s.fillStyle=r;let a=String(e||"");if(o&&s.measureText(a).width>o){for(;a&&s.measureText(a+"\u2026").width>o;)a=a.slice(0,-1);a+="\u2026"}return s.fillText(a,t,n),s.measureText(a).width}function Bc(s,e,t,n){let i=Dp(t,n),r=new hs(i.canvas);r.colorSpace=mt,r.anisotropy=4;let o=new Wt({map:r,toneMapped:!1});return s.get(e)?.traverse(a=>{a.isMesh&&(a.material=o)}),{ctx:i,material:o,refresh(){r.needsUpdate=!0},power(a){o.color.set(a?16777215:0)}}}async function Oc(s,e=!1){let t=await fetch(new URL(s,nh),{cache:"no-cache",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw new Error(String(t.status));return e?t.text():t.json()}async function th(s){if(!/^data:image\/(jpeg|png|webp);base64,/.test(s))return null;let e=new Image;e.src=s;try{return await e.decode(),e}catch{return null}}async function N1(s){let e=new Image;e.crossOrigin="anonymous",e.src=s;try{return await e.decode(),e}catch{return null}}var Fc=new Map;function F1(s){if(!/^https:\/\/open\.spotify\.com\//.test(s||""))return Promise.resolve(null);if(!Fc.has(s)){let e="https://open.spotify.com/oembed?url="+encodeURIComponent(s);Fc.set(s,fetch(e,{signal:AbortSignal.timeout(12e3)}).then(t=>t.ok?t.json():null).then(t=>t?.thumbnail_url?N1(t.thumbnail_url.replace("ab67616d00001e02","ab67616d0000b273")):null).catch(()=>null).then(t=>(t||Fc.delete(s),t)))}return Fc.get(s)}async function O1(){let s=document.createElement("template");s.innerHTML=await Oc("/",!0);let e=r=>Array.from(s.content.querySelectorAll(r)),t=r=>e(r).map(o=>{let a=o.textContent.trim(),c=o.getAttribute("href"),l=new URL(c,nh);return l.pathname.startsWith("/cdn-cgi/l/email-protection")&&(l.href="mailto:benson.perry@gmail.com"),{label:a,href:l.href}}).filter(o=>/^(https:|mailto:)/.test(o.href)),n=r=>Promise.all(e(r+" .album-wrap").slice(0,5).map(async o=>({href:o.getAttribute("href"),title:o.querySelector("img")?.alt,artist:o.querySelector(".album-tip span:last-child")?.textContent,cover:await th(o.querySelector("img")?.getAttribute("src"))}))),i=new Map;return await Promise.all(e("#league-recent img").map(async r=>{i.set(r.alt,await th(r.getAttribute("src")))})),{nav:t("header nav a"),projects:t(".project-name a"),thoughts:t(".thoughts-section li a"),recent:await n("#spotify-recent"),repeat:await n("#spotify-top"),champions:i}}function B1(s,e,t){let n=s.createLinearGradient(0,0,110,675);n.addColorStop(0,"#19372e"),n.addColorStop(.55,"#111815"),n.addColorStop(1,"#080a0a"),s.fillStyle=n,s.fillRect(0,0,1200,675),s.fillStyle="#47da83",s.beginPath(),s.arc(65,49,21,0,Math.PI*2),s.fill(),s.strokeStyle="#122d22",s.lineWidth=3;for(let i=0;i<3;i++){let r=43+i*7;s.beginPath(),s.moveTo(51+i*2,r),s.quadraticCurveTo(67,r-5,79-i*2,r+3),s.stroke()}Jt(s,t?.app==="spotify"?"listening \xB7 spotify":"recent listens \xB7 spotify",100,60,"bold 34px Arial","#f7f9f7"),Jt(s,"on repeat",45,383,"bold 32px Arial","#f7f9f7");for(let[i,r]of[[88,e.recent],[408,e.repeat]])r.forEach((o,a)=>{let c=45+a*230;o.cover&&s.drawImage(o.cover,c,i,183,183),Jt(s,o.title,c,i+209,"bold 21px Arial","#ffffff",212),Jt(s,o.artist,c,i+233,"18px Arial","#bac4c0",217)})}function z1(s,e,t){s.fillStyle="#091322",s.fillRect(0,0,1200,675),Jt(s,"recent games",45,62,"bold 37px Georgia","#efc877"),Jt(s,"league of legends",836,61,"bold 34px Georgia","#f5ede4");let n=Math.max(1,...e.map(i=>i.damage||0));e.forEach((i,r)=>{let o=91+r*112,a=i.win?"#77ddcf":"#ed9388";s.fillStyle=i.win?"#102c34":"#30212b",s.fillRect(42,o,1116,102);let c=t.get(i.champion);c&&s.drawImage(c,55,o+10,82,82),Jt(s,i.champion,160,o+44,"bold 29px Georgia","#f8ede2",275),Jt(s,i.queue,160,o+77,"22px Arial","#a7bac9",275),Jt(s,i.win?"win":"loss",450,o+44,"bold 27px Arial",a),Jt(s,i.minutes+" min",450,o+77,"20px Arial","#a7bac9"),Jt(s,[i.kills,i.deaths,i.assists].join(" / "),626,o+62,"bold 29px monospace","#f8ede2"),Jt(s,Number(i.damage).toLocaleString("en-US")+" damage",901,o+46,"22px Arial","#e8e7e2"),s.fillStyle=a,s.fillRect(901,o+64,216*i.damage/n,7)})}function k1(s){let e=Bc(s,"tv",1200,675),t=["spotify","league","fireplace","off"],n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.preload="none",n.src="./assets/fireplace.mp4";let i=new $r(n);i.colorSpace=mt;let r=e.material.map,o=0,a=!1;function c(){a||t[o]==="fireplace"?n.play().catch(()=>{}):n.pause()}return{fire:i,project(l){a=l,c()},mode:()=>t[o],next(){o=(o+1)%t.length;let l=t[o]==="fireplace";e.material.map=l?i:r,e.material.needsUpdate=!0,c()},draw(l,h,u){t[o]!=="fireplace"&&(t[o]==="spotify"&&B1(e.ctx,l,u),t[o]==="league"&&z1(e.ctx,h,l.champions),t[o]==="off"&&(e.ctx.fillStyle="#060809",e.ctx.fillRect(0,0,1200,675)),e.refresh())}}}function V1(s){let e=Bc(s,"tidbyt",320,160),t=Dp(64,32),n=e.ctx,i={ocean:"#17579b",ember:"#af3918",aurora:"#0b925f",lavender:"#9262db",forest:"#36732a",mono:"#6a707b",sunset:"#c53553"},r=Object.keys(i),o,a=0,c=.9;return{async poll(){let l=await Oc("https://apt-tidbyt-live.bensonperry.workers.dev/latest");if(!l.ok)return;let h=await th("data:image/png;base64,"+l.fgPngBase64);h&&(o=h);let u=l.styles?.filter(d=>Object.hasOwn(i,d));return u?.length&&(r=u),c=Math.max(.35,Math.min(1,(l.brightness||90)/100)),l.presence},next(){a++},draw(l){let h=r[(Math.floor(Date.now()/15e3)+a)%r.length],u=31+18*Math.sin(.65*l),d=16+12*Math.cos(.41*l),f=t.createRadialGradient(u,d,0,u,d,39);f.addColorStop(0,i[h]),f.addColorStop(1,"#030815"),t.fillStyle=f,t.fillRect(0,0,64,32),o?(t.globalCompositeOperation="screen",t.drawImage(o,0,0,64,32),t.globalCompositeOperation="source-over"):Jt(t,Lp.format(new Date),2,20,"bold 11px monospace","white",61),n.fillStyle="#030406",n.fillRect(0,0,320,160),n.imageSmoothingEnabled=!1,n.globalAlpha=c,n.drawImage(t.canvas,0,0,320,160),n.globalAlpha=1;for(let x=0;x<320;x+=5)n.fillRect(x,0,1,160);for(let x=0;x<160;x+=5)n.fillRect(0,x,320,1);e.refresh()}}}function G1(s,e){let t=Lp.format(e).split(" ")[0].padStart(5),n=s.ctx;n.fillStyle="#06090c",n.fillRect(0,0,256,106);let i=[63,6,91,79,102,109,125,7,127,111],r="#b5e9ff";n.fillStyle=r,n.shadowBlur=8,n.shadowColor="#55adff";for(let o=0;o<t.length;o++){let a=[17,67,124,148,198][o],c=t[o];c===":"?e.getSeconds()%2===0&&(n.fillRect(a,35,8,8),n.fillRect(a,62,8,8)):[[4,0,33,6],[36,5,6,32],[36,42,6,32],[4,73,33,6],[0,42,6,32],[0,5,6,32],[4,36,33,6]].forEach(([h,u,d,f],x)=>{i[c]&1<<x&&n.fillRect(a+h,13+u,d,f)})}s.refresh()}function H1(s){let e=Bc(s,"portraitMonitor",480,832),t=e.ctx,n=`import * as THREE from 'three'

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

requestAnimationFrame(frame)`;return t.fillStyle="#171a24",t.fillRect(0,0,480,832),Jt(t,"apartment.js",24,31,"bold 16px monospace","#d5e5fb"),n.split(`
`).forEach((i,r)=>{let o=68+r*22;Jt(t,String(r+1),19,o,"15px monospace","#636f82");let a=56;for(let c of i.split(/(\b\w+\b)/)){let l="#becbda";/^(import|from|const|function|for|if|of|new)$/.test(c)?l="#dda1f3":/^[A-Z]/.test(c)?l="#66d6d4":/^\d+$/.test(c)?l="#fac68f":i.includes(c+"(")&&(l="#84b8f6"),a+=Jt(t,c,a,o,"16px monospace",l)}}),e.refresh(),e}function Up(s,e,t){let n=k1(s),i=Pp(s,e),r=H1(s),o=V1(s),a=Bc(s,"ovenClock",256,106),c=Cp(s,[["portraitMonitor",460]],e,t);if(e){let v=new Set;for(let _ of["tv","tidbyt","ovenClock"])s.get(_)?.traverse(w=>{w.isMesh&&!v.has(w.material)&&(v.add(w.material),Ar(w.material,e))})}let l={recent:[],repeat:[],nav:[],projects:[],thoughts:[],champions:new Map},h=[],u,d=!0,f=0,x=0,g=0,m=-1,p=()=>n.draw(l,h,u);function y(){O1().then(v=>{if(!v.projects.length&&!v.recent.length)return;l=v,p();let _=[...v.recent,...v.repeat];Promise.all(_.map(async w=>{let b=await F1(w.href);b&&(w.cover=b)})).then(()=>{l===v&&p()})}).catch(()=>{}),Promise.allSettled([Oc("/league-history.json"),Oc("/league-client-history.json")]).then(([v,_])=>{let w=[...v.value?.recent||[],..._.value?.games||[]];if(!w.length)return;let b=new Map(w.map(T=>[String(T.gameId),T]));h=Array.from(b.values()).sort((T,C)=>C.startedAt-T.startedAt).slice(0,5),p()})}return p(),{getMode:n.mode,fire:n.fire,project:n.project,sites:c,getPresence:()=>u,draw(v,_,w){i.render(v,_.position,w,d)},setMonitors(v){d=v,i.power(v),r.power(v)},activate(v,_){switch(v){case"tv":case"remote":return n.next(),p(),!0;case"tidbyt":return o.next(),g=0,!0;case"monitor":return!d||!_?!1:(i.restart(),!0);case"portraitMonitor":return!d||!_?!1:(c.click(v,_)||window.open(nh,"_blank","noopener,noreferrer"),!0);default:return!1}},update(v,_=0){v>=f&&(f=v+60,y()),v>=x&&(x=v+30,o.poll().then(w=>{w&&w.app!==u?.app&&n.draw(l,h,w),w&&(u=w)}).catch(()=>{})),_<1.5&&v>=g&&(g=v+.14,o.draw(v)),m!==Math.floor(v)&&(m=Math.floor(v),G1(a,new Date))}}}var Rs=s=>"https://is1-ssl.mzstatic.com/image/thumb/"+s+"/600x600bb.jpg",zc=[["Linkin Park","Hybrid Theory","Cure for the Itch","linkin-park-cure-for-the-itch",Rs("Music115/v4/53/a7/7f/53a77fab-c54c-a57b-8130-248fc12d0c80/093624948995.jpg")],["Despised Icon","The Ills of Modern Man","A Fractured Hand","despised-icon-a-fractured-hand",Rs("Music114/v4/c7/dd/79/c7dd799e-5286-992b-5e93-4d5df07655a1/886443596917.jpg")],["As Blood Runs Black","Allegiance","Legends Never Die","as-blood-runs-black-legends-never-die",Rs("Music124/v4/34/ba/87/34ba87f5-8698-4f10-4dae-7533426a83c0/661278232120_cover.jpg")],["Neutral Milk Hotel","In the Aeroplane Over the Sea","In the Aeroplane Over the Sea","neutral-milk-hotel-in-the-aeroplane-over-the-sea",Rs("Music221/v4/12/e3/5c/12e35c39-de5c-b501-3ef0-00f19fb3d513/56627.jpg")],["Catch the Sun","Aspiration","Confession","catch-the-sun-confession",Rs("Music221/v4/05/73/0f/05730f80-fbe8-b1a3-18b2-5bd09c3c96ad/0.jpg")],["Horse the Band","The Mechanical Hand","A Million Exploding Suns","horse-the-band-a-million-exploding-suns","./assets/records/horse-the-band-the-mechanical-hand.jpg"],["Protest the Hero","Kezia","Turn Soonest to the Sea","protest-the-hero-turn-soonest-to-the-sea",Rs("Music128/v4/06/86/3c/06863c0d-aec4-785e-5301-7e54da27ad5c/4050538155617.jpg")],["The Acacia Strain","The Dead Walk","Whoa! Shut It Down","the-acacia-strain-whoa-shut-it-down",Rs("Music1/v4/91/f9/4d/91f94d56-32df-5b53-b286-f569a84e6eea/656191003339.jpg")],["Have Heart","The Things We Carry","The Unbreakable","have-heart-the-unbreakable","./assets/records/have-heart-the-things-we-carry.jpg"]].map(([s,e,t,n,i])=>({artist:s,album:e,song:t,art:i,clip:"./assets/records/"+n+".m4a?v=1"})),W1="https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/9b/e6/bf/9be6bf95-f257-4d59-51ff-b26e22c393e2/MOSH143FDR-PACKSHOT.jpg/1024x1024bb.jpg",kc=new Map;function ih(s){if(!kc.has(s)){let e=new Image;e.crossOrigin="anonymous",e.src=s,kc.set(s,e.decode().then(()=>e,()=>(kc.delete(s),null)))}return kc.get(s)}function sh(s){let e=new hs(s);return e.colorSpace=mt,e.anisotropy=8,e}function Vc(s,e){let t=s.canvas.width,n=t/2;s.clearRect(0,0,t,t),s.fillStyle="#0b0b0c",s.beginPath(),s.arc(n,n,n,0,Math.PI*2),s.fill();for(let r=n*.36;r<n*.985;r+=1.5){let o=r>n*.94||r>n*.6&&r<n*.61||r>n*.78&&r<n*.79;s.strokeStyle=o?"#18181a":Math.random()<.5?"#121214":"#0d0d0e",s.lineWidth=1,s.beginPath(),s.arc(n,n,r,0,Math.PI*2),s.stroke()}let i=s.createConicGradient(0,n,n);for(let[r,o]of[[0,0],[.1,.07],[.2,0],[.5,0],[.6,.07],[.7,0],[1,0]])i.addColorStop(r,`rgba(255,255,255,${o})`);s.fillStyle=i,s.beginPath(),s.arc(n,n,n*.985,0,Math.PI*2),s.arc(n,n,n*.36,0,Math.PI*2,!0),s.fill(),s.save(),s.beginPath(),s.arc(n,n,n*.34,0,Math.PI*2),s.clip(),e?s.drawImage(e,n-n*.34,n-n*.34,n*.68,n*.68):(s.fillStyle="#c9b48a",s.fillRect(0,0,t,t)),s.restore(),s.fillStyle="#111",s.beginPath(),s.arc(n,n,n*.022,0,Math.PI*2),s.fill()}var Np=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;function Fp(s,e){let t=s.get("vinyl"),n=t.children[0].material.uniforms.surface,i=n.value;ih(W1).then(C=>{if(!C)return;let A=new Tt(C);A.colorSpace=mt,A.wrapS=i.wrapS,A.wrapT=i.wrapT,A.anisotropy=8,A.needsUpdate=!0,n.value===i&&(n.value=A),i=A});let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=640;let o=sh(r.canvas),a=document.createElement("canvas").getContext("2d");a.canvas.width=a.canvas.height=1024;let c=sh(a.canvas);Vc(a,null);let l=new Tn(.148,.148,.0018,96,1);l.rotateX(Math.PI/2);let h=new qe(l,[new It({color:789517,roughness:.4}),new It({map:c,roughness:.36,metalness:.05}),new It({map:c,roughness:.36,metalness:.05})]);h.name="vinyl",h.visible=!1,h.rotation.order="XYZ",t.add(h);let u=new Audio;u.preload="auto";let d=X1(zc,{select(C){_(C)},toggle(){g?w():_(f)},close(){d.hide()}}),f=-1,x=-1,g=!1,m=0,p=0,y=0;u.addEventListener("ended",()=>{g=!1,d.state(f,!1)});async function v(C){let A=await ih(zc[C].art);x===C&&(A&&(r.drawImage(A,0,0,640,640),o.needsUpdate=!0,n.value=o),Vc(a,A),c.needsUpdate=!0)}function _(C){f=C,g=!0,u.src=zc[C].clip,e.vinyl(u,t.position),u.play().catch(()=>{}),d.state(f,!0)}function w(){g=!1,u.pause(),d.state(f,!1)}function b(){return d.show(f<0?0:f),g||_(f<0?0:f),!0}function T(C){let A=0;if(x!==f?m<.002&&(x=f,v(x)):g&&(A=1),m=A>m?Math.min(A,m+C/1.1):Math.max(A,m-C/.8),e.vinylLevel?.(g&&x===f?ot.smoothstep(m,.35,.9):0),y=ot.damp(y,m>.45?3.49:0,2.2,C),p-=y*C,d.update(C),h.visible=m>0,!h.visible)return;let S=Np(Math.min(1,m/.45)),R=Np(Math.max(0,(m-.45)/.55)),D=.004*Math.sin(performance.now()*.0021)*R;h.position.set(0,.1*S-.03*R+D,-.0095+.27*R),h.rotation.set(-.42*R,0,p)}return{activate:b,update:T,overlay:d.render,picker:d,albums:zc,get out(){return m}}}var Po={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>',stop:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1"/></svg>',out:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',close:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'};function X1(s,e){let t=s.length,n=new dn,i=new yt(36,1,.1,20);i.position.set(0,.06,2.6),n.add(new ds(16774890,3814448,1.3));let r=new Pn(16777215,1.5);r.position.set(1.2,2,3),n.add(r);let o=new qe(new nn(2,2),new rt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{level:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float level;varying vec2 p;void main(){gl_FragColor=vec4(.02,.018,.016,level*(.62+.3*length(p*vec2(.8,1.))));}"}));o.frustumCulled=!1;let a=new dn;a.add(o);let c=new It({color:1841688,roughness:.8}),l=new $n(.6,.6,.012),h=new Tn(.285,.285,.004,96,1);h.rotateX(Math.PI/2);let u=s.map((P,U)=>{let B=new It({color:9078144,roughness:.55}),K=new qe(l,[c,c,c,c,B,c]);K.userData.index=U;let V=document.createElement("canvas").getContext("2d");V.canvas.width=V.canvas.height=1024,Vc(V,null);let Q=sh(V.canvas),te=new qe(h,[new It({color:789517,roughness:.4}),new It({map:Q,roughness:.32,metalness:.06}),new It({map:Q,roughness:.32,metalness:.06})]);te.position.z=-.012,te.rotation.order="XYZ";let oe=new Rt;return oe.add(K,te),n.add(oe),ih(P.art).then(Y=>{Y&&(B.map=new Tt(Y),B.map.colorSpace=mt,B.map.anisotropy=8,B.map.needsUpdate=!0,B.emissiveMap=B.map,B.emissive.set(16777215),B.needsUpdate=!0,Vc(V,Y),Q.needsUpdate=!0)}),{item:oe,sleeve:K,disc:te,art:B,out:0,spin:0,lit:0}}),d=document.createElement("div");d.id="crate",d.hidden=!0,d.innerHTML=`<div class="now"><b></b><span></span></div>
<div class="keys"><button data-play aria-label="stop">${Po.stop}<span>stop</span></button><a data-spotify target="_blank" rel="noopener"><span>spotify</span>${Po.out}</a><button data-close aria-label="close">${Po.close}</button></div>`,document.body.append(d);let f=d.querySelector(".now b"),x=d.querySelector(".now span"),g=d.querySelector("[data-play]"),m=d.querySelector("[data-spotify]"),p=!1,y=0,v=0,_=0,w=0,b=!1,T=P=>(P%t+t+t/2)%t-t/2,C=new ps,A=new Be;function S(P,U=!0){v+=Math.round(T(P-v)),w=(v%t+t)%t,U&&e.select(w)}function R(P){S(w+P)}d.addEventListener("click",P=>{if(P.target.closest("a"))return;let U=P.target.closest("button");if(U){U.dataset.step?R(Number(U.dataset.step)):U.dataset.close!==void 0?e.close():e.toggle();return}if(Math.abs(P.clientX-(D?.x??P.clientX))>30)return;A.set(P.clientX/innerWidth*2-1,-(P.clientY/innerHeight)*2+1),C.setFromCamera(A,i);let B=C.intersectObjects(u.map(V=>V.sleeve).concat(u.map(V=>V.disc)))[0];if(!B){e.close();return}let K=u.findIndex(V=>V.sleeve===B.object||V.disc===B.object);K===w?e.toggle():S(K)});let D=null;d.addEventListener("pointerdown",P=>{D={x:P.clientX}}),d.addEventListener("pointerup",P=>{if(!D||P.target.closest("button,a"))return;let U=P.clientX-D.x;Math.abs(U)>30&&R(U<0?1:-1)}),d.addEventListener("wheel",P=>{P.preventDefault()},{passive:!1}),addEventListener("keydown",P=>{if(!p||P.altKey||P.metaKey||P.ctrlKey)return;let U=P.key.toLowerCase();if(U==="arrowleft"||U==="a")R(-1);else if(U==="arrowright"||U==="d")R(1);else if(U===" "||U==="enter")e.toggle();else if(U==="escape"||U==="backspace")e.close();else return;P.preventDefault(),P.stopImmediatePropagation()},!0);function N(P){document.pointerLockElement&&document.exitPointerLock(),S(P,!1),_=v,p=!0,d.hidden=!1,document.body.classList.add("crate")}function k(){p=!1,d.hidden=!0,document.body.classList.remove("crate")}function W(P,U){if(b=U,P>=0){let B=s[P];f.textContent=B.song,x.textContent=`${B.artist} \xB7 ${B.album}`,m.href="https://open.spotify.com/search/"+encodeURIComponent(`${B.song} ${B.artist}`),m.setAttribute("aria-label",`${B.song} on Spotify`)}g.innerHTML=U?Po.stop+"<span>stop</span>":Po.play+"<span>play</span>",g.setAttribute("aria-label",U?"stop":"play")}function I(P){if(y=ot.damp(y,+p,9,P),!(y<.002)){_=ot.damp(_,v,7,P);for(let[U,B]of u.entries()){let K=T(U-_),V=Math.abs(K),Q=Math.sign(K),te=Math.min(V,1),oe=V<=1?K*.66:Q*(.66+(V-1)*.2);B.item.position.set(oe-.1*(1-te)*B.out,0,-.5*te-.04*Math.max(0,V-1)),B.item.rotation.y=-Q*te*1.05,B.item.scale.setScalar(.7+.3*y),B.item.visible=V<4.2,B.out=ot.damp(B.out,U===w&&b?1:0,6,P),B.lit=ot.damp(B.lit,U===w?1:0,8,P);let Y=.03+.97*B.lit;B.art.color.setScalar(B.art.map?Y:.54*Y),B.art.emissiveIntensity=.45*B.lit,B.spin-=(U===w&&b?3.49:0)*P*B.out,B.disc.visible=B.out>.01,B.disc.position.x=.33*B.out,B.disc.rotation.z=B.spin}i.position.y=.06-(1-y)*.25,o.material.uniforms.level.value=y}}function X(P){if(y<.002)return;let U=P.getSize(new Be);i.aspect=U.x/U.y,i.position.z=Math.max(2.6,2/i.aspect),i.updateProjectionMatrix();let B=P.autoClear;P.autoClear=!1,P.clearDepth(),P.render(a,i),P.clearDepth(),P.render(n,i),P.autoClear=B}return{show:N,hide:k,state:W,update:I,render:X,get open(){return p}}}var q1=[["tissues",-5.252,.51,.039,.22],["candle",-5.119,.484,.053,.75],["hat",-5.908,1.655,1.24,.32],["wooden box",-3.036,1.881,-.734,.43],["cookbooks",-3.305,1.883,-.712,.64],["dish soap",-.962,1.032,.329,.54],["sponge",-1.202,.777,.208,.55],["waste bin",-.606,.165,-.904,.21],["hand soap",.492,.923,-1.105,.56],["toothbrush cup",.046,.911,-1.098,.3],["cleanser",-.028,.891,-1.055,.51],["lotion",-.417,.96,-1.096,.45],["vitamins",-.322,.949,-1.086,.35],["tank tissues",-.211,.946,-1.086,.22],["korken jar",-.218,1.134,-1.084,.6],["books",4.44,.578,1.445,.64],["cards",4.433,.552,1.299,.4],["roller",4.175,.71,1.506,.2],["bedside tissues",5.565,.649,1.5,.22],["wicker basket",2.066,.125,-.514,.24],["mouse",3.066,.776,-.782,.46],["bar tissues",1.742,1.038,.201,.22]];function Y1(s){let e=0,t=1/0;for(let i=6;i<=16;i++){let r=Math.floor(4096/i),o=0;for(let{geometry:a}of s){let c=a.attributes.uv;for(let l=0;l<c.count;l+=7){let h=4096*c.getX(l)%r,u=4096*(1-c.getY(l))%r;(h<3.5||h>r-3.5||u<3.5||u>r-3.5)&&o++}}o<t&&(t=o,e=i)}let n=4096/Math.floor(4096/e);return(i,r)=>Math.floor(n*i.getX(r))+e*Math.floor(n*(1-i.getY(r)))}var j1=[["toothbrush",[.045,.91,-1.116],[.09,1.06,-1.072],.25]];function Bp(s,e,t){let n=[],i=new F,r=[];for(let a of s.values())for(let c of a.children)c.userData.file==="objects.webp"&&r.push(c);let o=Y1(r);for(let a of r){let{index:c,attributes:{position:l,uv:h}}=a.geometry,u=0;for(let d=0;d<l.count;){let f=o(h,d),x=new Ze;do x.expandByPoint(i.fromBufferAttribute(l,d++));while(d<l.count&&o(h,d)===f);let g=u;for(;u<c.count&&c.array[u]<d;)u++;let m=x.getCenter(i),p=q1.find(([,v,_,w])=>Math.hypot(m.x-v,m.y-_,m.z-w)<.02);if(!p||u===g)continue;let y=Array.from({length:u-g},(v,_)=>g+_);n.push(Op(a,y,x,p[0],p[4],e,t))}}for(let[a,c,l,h]of j1){let u=new Ze(new F(...c),new F(...l));for(let d of s.values())for(let f of d.children){let x=f.geometry;if(f.userData.file==="objects.webp"||!x?.index||(x.boundingBox||x.computeBoundingBox(),!u.intersectsBox(x.boundingBox)))continue;let{index:{array:g},attributes:{position:m}}=x,p=[],y=new Ze;for(let v=0;v<g.length;v+=3){let _=!0;for(let w=0;w<3&&_;w++)_=u.containsPoint(i.fromBufferAttribute(m,g[v+w]));if(_){p.push(v,v+1,v+2);for(let w=0;w<3;w++)y.expandByPoint(i.fromBufferAttribute(m,g[v+w]))}}p.length&&n.push(Op(f,p,y,a,h,e,t))}}return n}function Op(s,e,t,n,i,r,o){let a=new F,{index:c,attributes:l}=s.geometry,h=t.getCenter(new F),u=t.getSize(new F),d=.48*Math.min(u.x,u.y,u.z),f=Uint32Array.from(e,C=>c.array[C]),x=new st;for(let[C,A]of Object.entries(l))x.setAttribute(C,A);x.setIndex(new Ge(f,1)),x.boundingSphere=t.getBoundingSphere(new ht);let g=new Rt,m=new qe(x,s.material),p=Math.max(0,u.y/2-d);m.position.copy(h).negate().setY(p-h.y),g.position.copy(h).setY(h.y-p),g.name=n,g.userData.lift=p,g.add(m),g.visible=!1,s.parent.parent.add(g);let y=e[0],v=e.at(-1)+1-y;function _(C){g.visible!==C&&(g.visible=C,e.forEach((A,S)=>{c.array[A]=C?0:f[S]}),c.addUpdateRange(y,v),c.needsUpdate=!0)}for(let C of r)C.getSize(a).length()>u.length()*1.5||(C.getCenter(a).sub(h).divide(u),a.length()<.53&&(C.drifter=g));let w=o(g.position,d);w.lift=p;let b=0,T=0;return{object:g,name:n,density:i,particles:[w],links:[],quiet:0,launch(){_(!0)},restore(){_(!1),g.quaternion.identity(),b=T=0},sync(){let C=Math.min(1,w.immersion*5+(w.sheet?2.5*Math.hypot(w.v.x,w.v.z):0)),A=this.phase+this.age*2.7;b+=(this.age-T)*.31*Math.cos(this.phase)*Math.min(1,Math.hypot(w.v.x,w.v.z)/.12),T=this.age,g.rotation.set(C*(.095*Math.sin(A)+w.v.z*.21),b,C*(.12*Math.cos(A*.75)-w.v.x*.21),"YXZ")}}}var rh=[[-4.397,-.665,.225],[-4.225,-.722,.191],[-4.079,-.752,.16]],Z1=new F(0,1,0),Lo=.5,oh=1.86,ah=Math.PI/2,ch=s=>s-2*Math.PI*Math.round(s/(2*Math.PI));function zp(s,e,t){let n=[];for(let c of s.values())for(let l of c.children)l.userData.file==="objects.webp"&&l.geometry.index&&n.push(l);let i=new F,r=new F,o=rh.map(()=>({parts:[],points:[]}));for(let c of n){let{index:l,attributes:{position:h}}=c.geometry,u=l.array;for(let d=0;d<l.count;d+=3){let f=-1;for(let x=0;x<3;x++){i.fromBufferAttribute(h,u[d+x]);let g=-1,m=1/0;if(rh.forEach(([p,y,v],_)=>{let w=Math.hypot(i.x-p,i.z-y)/v;i.y<v+.012&&w<.56&&w<m&&(m=w,g=_)}),g<0||x&&g!==f){f=-1;break}f=g}f<0||o[f].parts.push(c,d)}}let a=[];return o.forEach(({parts:c},l)=>{if(!c.length)return;let[h,u,d]=rh[l],f=c[0],{index:x,attributes:g}=f.geometry,m=[];for(let we=1;we<c.length;we+=2){let Ee=c[we];m.push(x.array[Ee],x.array[Ee+1],x.array[Ee+2]),x.array[Ee+1]=x.array[Ee+2]=x.array[Ee]}x.needsUpdate=!0;let p=new Ze,y=0,v=0,_=0,w=0,b=1/0,T=-1/0;for(let we of m)if(i.fromBufferAttribute(g.position,we),p.expandByPoint(i),i.y>.78*d){let Ee=i.x-h,ke=i.z-u;y+=Ee*Ee,v+=ke*ke,_+=Ee*ke,w++}let C=.5*Math.atan2(2*_,y-v),A=Math.atan2(Math.cos(C),Math.sin(C)),S=new F(Math.cos(C+ah),0,Math.sin(C+ah));for(let we of m){if(i.fromBufferAttribute(g.position,we),i.y>.5*d)continue;let Ee=(i.x-h)*S.x+(i.z-u)*S.z;b=Math.min(b,Ee),T=Math.max(T,Ee)}let R=Math.max(.04,.5*(T-b)),D=p.getCenter(new F);D.y=p.min.y+R;let N=p.max.y-D.y,k=new st;for(let[we,Ee]of Object.entries(g))k.setAttribute(we,Ee);k.setIndex(new Ge(new x.array.constructor(m),1)),k.boundingSphere=p.getBoundingSphere(new ht),k.boundingBox=p.clone();let W="kettlebell:"+l,I=new Rt,X=new qe(k,f.material);X.name=W,X.userData={...f.userData},X.position.copy(D).negate(),I.position.copy(D),I.name=W,I.add(X),f.parent.parent.add(I);let P=p.getSize(r);for(let we of e)we.getSize(i).length()>P.length()*1.5||(we.getCenter(i).sub(D).divide(P),i.length()<.6&&(we.drifter=I));let U=t(I.position,R);U.rest=new F;let B=new ut,K=new ut,V=new F,Q=new F,te=new F,oe=new Be,Y=0,G=0,J=0,_e=0,ve=!1,Ie={object:I,name:W,particles:[U],links:[],quiet:0,density:7.2,mass:14,heavy:!0,grip:[150,15],toss:2.4,sound:"clank",restore(){Y=G=J=_e=0,oe.set(0,0),ve=!1,I.quaternion.identity()},sync(){V.set(Math.cos(J),0,-Math.sin(J)),B.setFromAxisAngle(V,Y),K.setFromAxisAngle(Z1,_e),I.quaternion.multiplyQuaternions(B,K)},rolling:()=>Y>Lo,restless:()=>Math.abs(G)>.05||Y>.01&&Y<oh-.01,knock(we,Ee){Y<.2&&Math.hypot(we.x,we.z)>1e-4&&(J=Math.atan2(we.x,we.z)),Y<Lo&&(G+=Ee)},motion(we,Ee,ke,q,He){if(U.p.y<R*.5&&(U.p.y=R,U.v.y=Math.max(0,U.v.y)),Ee){oe.x+=(ot.clamp(U.v.x*.22,-.4,.4)-oe.x)*Math.min(1,we*9),oe.y+=(ot.clamp(U.v.z*.22,-.4,.4)-oe.y)*Math.min(1,we*9);let ce=Math.min(.45,oe.length());Y+=(ce-Y)*Math.min(1,we*10),ce>.02&&(J=Math.atan2(oe.x,oe.y)),G=0,ve=!1;return}if(Q.set(Math.sin(J),0,Math.cos(J)),te.set(Math.cos(J),0,-Math.sin(J)),ke){let ce=Math.hypot(U.v.x,U.v.z);if(!ve&&q>.7&&ce>.55&&Y<Lo&&(J=Math.atan2(U.v.x,U.v.z),G=Math.max(G,4.6+2.4*ce),Q.set(Math.sin(J),0,Math.cos(J)),te.set(Math.cos(J),0,-Math.sin(J))),ve=!0,Y<Lo)G+=(-80*Y-5*G)*we;else{G+=26*we;let de=J+ah-A;de=_e+ch(de-_e),Math.abs(ch(de+Math.PI-_e))<Math.abs(de-_e)&&(de=_e+ch(de+Math.PI-_e)),_e+=(de-_e)*Math.min(1,we*7)}}else ve=!1;if(Y+=G*we,Y<0&&(Y=-Y,G=-G,J+=Math.PI),Y>=oh){if(Y=oh,G>1.6){He("thud",I.position,G*.9);let ce=Math.min(.9,G*.11)*(Math.sin(J*7.3+_e*3.1)>0?1:-1);U.v.x+=ce*te.x,U.v.z+=ce*te.z}G=G>.3?-G*.22:0}if(ke&&Y>Lo){let ce=Math.max(.05,N*Math.sin(Y)),de=U.v.x*te.x+U.v.z*te.z,ge=U.v.x*Q.x+U.v.z*Q.z;de=Math.sign(de)*Math.max(0,Math.abs(de)-1.1*we)*Math.exp(-1.4*we);let Le=-de*we/ce;J+=Le,_e+=Le,Q.set(Math.sin(J),0,Math.cos(J)),te.set(Math.cos(J),0,-Math.sin(J));let le=ge*Math.exp(-24*we);U.v.x=de*te.x+le*Q.x,U.v.z=de*te.z+le*Q.z}}};a.push(Ie)}),a}var K1={sound:"clink",density:.82,mass:.9,rolls:!0,top:.016},$1=[["whisky",1.658,-.523,.09,.272],["gin",1.767,-.575,.112,.245],["aperitif",1.845,-.464,.077,.291],["amber",1.66,-.39,.083,.26],["green",1.751,-.413,.081,.274],["cobalt",1.65,-.256,.084,.263],["tequila",1.751,-.285,.096,.235],["ruby",1.846,-.19,.067,.281],["cork carafe",1.655,-.122,.081,.246],["korken",1.758,-.113,.079,.268],["karaff",1.677,.023,.112,.239],["amber small",1.789,.042,.078,.227]].map(([s,e,t,n,i])=>[s,e,t,.956,i,n*.5+.006,{...K1,r:n*.5,top:s.includes("kar")?n*.3:.016}]),J1=[...$1,["shaker",1.78,-.536,.519,.22,.05,{sound:"clank",r:.044,top:.03,rolls:!0,density:.5,mass:.6}],["copper mug",1.696,-.451,.519,.098,.058,{sound:"clank",r:.045,top:.045,density:.6,mass:.4}],["jigger",1.825,-.432,.519,.088,.026,{sound:"clank",r:.02,top:.02,rolls:!0,density:.6,mass:.15}],["broom",-3.625,-.675,0,1.25,.125,{sound:"clatter",r:.06,top:.012,density:.45,mass:.8,grip:.5}],["extinguisher",-3.8,-.774,0,.432,.09,{sound:"clank",r:.07,top:.05,rolls:!0,density:1.6,mass:4,heavy:!0}],["plush",-5.933,.035,.685,.22,.105,{sound:"cloth",r:.075,top:.07,density:.27,mass:.3,soft:!0}],["angel",-5.92,.229,.818,.04,.027,{sound:"cloth",r:.022,top:.02,density:.5,mass:.06,soft:!0,min:.818}],["angel 2",-5.92,.293,.818,.04,.027,{sound:"cloth",r:.022,top:.02,density:.5,mass:.06,soft:!0,min:.818}],["angel 3",-3.752,-.79,1.06,.09,.04,{sound:"cloth",r:.025,top:.02,density:.5,mass:.06,soft:!0}]],Q1=new F(0,1,0),lS=Math.PI/2,e_=9.81;function t_(s,e){let t=e.map(()=>new Map),n=new F,i=new F,r=new Ze,o=e.map(([,a,c,l,h,u,d])=>{let f=d.min??l-.004,x=l+h+.012;return{x:a,z:c,lo:f,hi:x,R2:u*u,box:new Ze(new F(a-u,f,c-u),new F(a+u,x,c+u))}});for(let a of s.values())for(let c of a.children){let l=c.geometry;if(!c.isMesh||!l?.index||c.isReflector||c.userData.flag==="mirror")continue;l.boundingBox||l.computeBoundingBox(),r.copy(l.boundingBox);let h=o.map((f,x)=>f.box.intersectsBox(r)?x:-1).filter(f=>f>=0);if(!h.length)continue;let u=l.index.array,d=l.attributes.position;for(let f=0;f<u.length;f+=3){let x=-1,g=1/0;i.set(0,0,0);for(let p=0;p<3;p++)i.add(n.fromBufferAttribute(d,u[f+p]));i.multiplyScalar(1/3);for(let p of h){let y=o[p],v=!0;for(let w=0;w<3&&v;w++)n.fromBufferAttribute(d,u[f+w]),v=n.y>=y.lo&&n.y<=y.hi&&(n.x-y.x)**2+(n.z-y.z)**2<=y.R2;if(!v)continue;let _=(i.x-y.x)**2+(i.z-y.z)**2;_<g&&(g=_,x=p)}if(x<0)continue;let m=t[x];m.has(c)||m.set(c,[]),m.get(c).push(f)}}return t}function n_(s,e,t){let n=new Rt,i=new F,r=new Ze;n.name=t,n.position.copy(e);let o=null;for(let[a,c]of s){let{index:l,attributes:h}=a.geometry,u=new l.array.constructor(c.length*3),d=new Ze;c.forEach((g,m)=>{for(let p=0;p<3;p++)u[3*m+p]=l.array[g+p],d.expandByPoint(i.fromBufferAttribute(h.position,l.array[g+p]));l.array[g+1]=l.array[g+2]=l.array[g]}),l.needsUpdate=!0;let f=new st;for(let[g,m]of Object.entries(h))f.setAttribute(g,m);f.setIndex(new Ge(u,1)),f.boundingBox=d.clone(),f.boundingSphere=d.getBoundingSphere(new ht),r.union(d);let x=new qe(f,a.material);x.name=t,x.userData={...a.userData},x.position.copy(e).negate(),n.add(x),o??=a.parent.parent}return{object:n,parent:o,bounds:r}}function kp(s,e,t,n=J1){let i=t_(s,n),r=[],o=new F,a=new F;return n.forEach(([c,l,h,u,d,,f],x)=>{if(!i[x].size)return;let g="loose:"+c,m=f.r,p=new F(l,u+m,h),{object:y,parent:v,bounds:_}=n_(i[x],p,g);v.add(y);let w=Math.max(_.max.y-u,2*m),b=Math.atan2(m,Math.max(.02,.45*w-m))*(f.soft?.8:1),T=Math.acos(ot.clamp((f.top-m)/Math.max(w-m,.01),-1,1)),C=1.5*e_/Math.max(w,.08),A=_.getSize(a),S=_.getCenter(new F);for(let G of e)G.getSize(o).length()>A.length()*1.5||(G.getCenter(o).sub(S).divide(A),o.length()<.6&&(G.drifter=y));let R=t(y.position,m);R.rest=new F(0,-Math.min(f.grip??.5,.45*w)*(w>.3?1:0),0);let D=new ut,N=new ut,k=new F,W=new F,I=new F,X=new Be,P=0,U=0,B=0,K=0,V=!1,Q=new Sn,te=new F;function oe(G){let J=Math.atan2(G.x,G.z),_e=J,ve=1/0;for(let Ie=0;Ie<16;Ie++){let we=J+(Ie%2?1:-1)*Math.ceil(Ie/2)*Math.PI/8;Q.origin.set(R.p.x,R.p.y+.02,R.p.z),Q.direction.set(Math.sin(we),0,Math.cos(we));let Ee=w;for(let q of e)q.drifter===y||q.containsPoint(Q.origin)||Q.intersectBox(q,te)&&(Ee=Math.min(Ee,te.distanceTo(Q.origin)));let ke=Math.abs(Ie)+(Ee<w*.85?100*(1-Ee/w):0);ke<ve&&(ve=ke,_e=we)}return _e}let Y={object:y,name:g,particles:[R],links:[],quiet:0,density:f.density,mass:f.mass,heavy:!!f.heavy,sound:f.sound,impact:f.sound,grip:f.heavy?[150,15]:void 0,toss:f.heavy?2.6:f.soft?4.7:3.6,height:w,radius:m,restore(){P=U=B=K=0,X.set(0,0),V=!1,y.quaternion.identity()},sync(){k.set(Math.cos(B),0,-Math.sin(B)),D.setFromAxisAngle(k,P),N.setFromAxisAngle(Q1,K),y.quaternion.multiplyQuaternions(D,N)},axis(G){return G.set(0,1,0).applyQuaternion(y.quaternion)},lying:()=>P>b,rolling:()=>P>b,restless:()=>Math.abs(U)>.05||P>.01&&P<T-.01,knock(G,J){P<.2&&Math.hypot(G.x,G.z)>1e-4&&(B=oe(G)),P<b&&(U+=J*(f.heavy?.5:1)*Math.min(1.6,.5/Math.sqrt(w)))},motion(G,J,_e,ve,Ie){if(R.p.y<m*.5&&(R.p.y=m,R.v.y=Math.max(0,R.v.y)),J){X.x+=(ot.clamp(R.v.x*.18,-.35,.35)-X.x)*Math.min(1,G*9),X.y+=(ot.clamp(R.v.z*.18,-.35,.35)-X.y)*Math.min(1,G*9);let we=Math.min(.35,X.length());P+=(we-P)*Math.min(1,G*10),we>.02&&(B=Math.atan2(-X.x,-X.y)),U=0,V=!1;return}if(W.set(Math.sin(B),0,Math.cos(B)),I.set(Math.cos(B),0,-Math.sin(B)),_e){let we=Math.hypot(R.v.x,R.v.z);!V&&ve>.7&&we>.5&&P<b&&(B=oe(R.v),U=Math.max(U,3+2.2*we)),V=!0,P<b?U+=(-C*4*P-6*U)*G:U+=C*Math.max(.25,Math.sin(P))*G}else V&&(U+=(Math.random()-.5)*2),V=!1,U*=Math.exp(-.3*G);if(P+=U*G,P<0&&(P=-P,U=-U,B+=Math.PI),P>=T&&(P=T,U>1.4&&Ie(f.sound,y.position,Math.min(6,U*.8)),U=U>.4?-U*.2:0),_e&&P>b){let we=R.v.x*I.x+R.v.z*I.z,ke=(R.v.x*W.x+R.v.z*W.z)*Math.exp(-20*G);f.rolls?(we=Math.sign(we)*Math.max(0,Math.abs(we)-.5*G)*Math.exp(-.9*G),K-=we*G/Math.max(.015,(m+f.top)/2)):we*=Math.exp(-14*G),R.v.x=we*I.x+ke*W.x,R.v.z=we*I.z+ke*W.z}}};r.push(Y)}),r}var Pt=F,Yt=ot.clamp,qt=1/120,uh=Math.PI/180,i_=new Pt(0,1,0),Gc=new Pt,s_={kitchen:{x:-1.15,z:.07,w:.213,d:.203,top:.94,lip:[-1,0],x0:-1.48,x1:-.85,z0:-.66,z1:.38},bath:{x:.267,z:-.9,w:.26,d:.169,top:.848,lip:[0,1],x0:-.073,x1:.607,z0:-1.197,z1:-.654}};function Er(s,e){return{p:s,start:s.clone(),v:new Pt,old:s.clone(),radius:e}}function r_(s,e){let t=e==="pillow:sofa",n=t?17:[10,9,21,17][Number(e.at(-1))-1],i=t?-15:[2.6,-2,4,-5][Number(e.at(-1))-1],r=new ut().setFromEuler(new Ht(n*uh,i*uh,0,"YXZ")),o=r.clone().invert(),a=t?3:5,c=t?.228:.603,l=t?.207:.282,h=t?.069:.084,u=s.position.clone(),d=[],f=[],x=new Pt,g=new Pt,m=new Pt,p=new Pt,y=new Pt,v=new De,_=new ut,w=new ut,b=[];for(let S=0;S<3;S++)for(let R=0;R<a;R++){let D=new Pt((R/(a-1)-.5)*c,(S-1)*l/2,0),N=h+(R===(a-1)/2&&S===1?.01:0),k=Er(D.clone().applyQuaternion(r).add(u),N);k.rest=D,k.offset=new Pt,d.push(k)}function T(S,R,D){let N=d[S],k=d[R];f.push({a:N,b:k,length:N.p.distanceTo(k.p),strength:D})}for(let S=0;S<d.length;S++){let R=S%a,D=S/a|0;R&&T(S,S-1,.88),D&&T(S,S-a,.88),R&&D&&(T(S,S-a-1,.62),T(S-1,S-a,.62)),R>1&&T(S,S-2,.32),D>1&&T(S,S-2*a,.32)}s.traverse(S=>{if(!S.isMesh)return;let R=S.geometry,D=R.getAttribute("position"),N=D.array.slice();D.setUsage(Bt);let k=new Float32Array(D.count*2),W=new Uint8Array(D.count);for(let I=0;I<D.count;I++){p.fromBufferAttribute(D,I).sub(u).applyQuaternion(o);let X=Yt((p.x/c+.5)*(a-1),0,a-1.00001),P=Yt(2*p.y/l+1,0,1.99999);W[I]=Math.floor(P)*a+Math.floor(X),k[2*I]=X%1,k[2*I+1]=P%1}R.computeBoundingSphere(),R.boundingSphere.radius+=.13,R.boundingBox&&R.boundingBox.expandByScalar(.13),b.push({attr:D,rest:N,uv:k,ids:W})});function C(){y.set(0,0,0);for(let S of d)y.add(S.p);y.multiplyScalar(1/d.length),x.subVectors(d[2*a-1].p,d[a].p).normalize(),g.subVectors(d[2*a+1].p,d[1].p),m.crossVectors(x,g).normalize(),g.crossVectors(m,x),_.setFromRotationMatrix(v.makeBasis(x,g,m)).normalize(),s.quaternion.multiplyQuaternions(_,o),s.position.copy(y),w.copy(s.quaternion).invert();for(let S of d)S.offset.subVectors(S.p,y).applyQuaternion(w).add(u).sub(S.start);for(let{attr:S,rest:R,uv:D,ids:N}of b){for(let k=0;k<S.count;k++){let W=N[k],I=D[2*k],X=D[2*k+1],P=d[W].offset,U=d[W+1].offset,B=d[W+a].offset,K=d[W+a+1].offset;p.copy(P).multiplyScalar((1-I)*(1-X)).addScaledVector(U,I*(1-X)).addScaledVector(B,(1-I)*X).addScaledVector(K,I*X),S.setXYZ(k,R[3*k]+p.x,R[3*k+1]+p.y,R[3*k+2]+p.z)}S.needsUpdate=!0}}function A(){s.position.copy(u),s.quaternion.identity();for(let{attr:S,rest:R}of b)S.array.set(R),S.needsUpdate=!0}return{name:e,object:s,particles:d,links:f,sync:C,restore:A,initial:r,active:!1,quiet:0}}function o_(s,e,t){if(!s)return null;let n=s.position.clone(),i=new Pt,r=new Pt,o=[];s.traverse(x=>{if(!x.isMesh)return;let{position:g,normal:m}=x.geometry.attributes,p=[];for(let y=0;y<g.count;y++)g.getY(y)>.355||p.push([y,g.getX(y)-n.x,g.getZ(y)-n.z,m.getX(y),m.getZ(y)]);p.length&&o.push({position:g,normal:m,vertices:p})});let a=0,c=1,l=0,h={};function u(){let x=s.rotation.y,g=Math.cos(x),m=Math.sin(x);for(let{position:p,normal:y,vertices:v}of o){for(let[_,w,b,T,C]of v)p.setX(_,n.x+w*g-b*m),p.setZ(_,n.z+b*g+w*m),y.setX(_,T*g-C*m),y.setZ(_,C*g+T*m);p.needsUpdate=y.needsUpdate=!0}}function d(x,g,m){r.subVectors(s.position,x),r.y=0,i.addScaledVector(r.normalize(),g).clampLength(0,2.15),a=Yt(a+m,-14,14)}function f(x){let g=s.position,p=t?.wet&&t.sample(g.x,g.z,h).depth>0?Yt(h.level-.55,0,1.46):0;if(p>0||g.y>n.y){l+=x;let _=.016*Math.sin(3*l);i.y+=((n.y+p+_-g.y)*37-i.y*7)*x,p>0&&(i.x+=x*(Yt(h.vx,-1,1)+.22*Math.sin(l*.68)),i.z+=x*(Yt(h.vz,-1,1)+.27*Math.cos(l*.52)),a+=x*(.31*Math.sin(.87*l)+i.x-i.z))}else if(i.lengthSq()<1e-5&&Math.abs(a)<.006)return;g.addScaledVector(i,x),g.y>1.49&&(g.y=1.49,i.y=0),g.y<=n.y&&(g.y=n.y,i.y=0);let y=Yt(g.x,2.33,3.5),v=Yt(g.z,-.263,.844);y!==g.x&&(i.x*=-.32),v!==g.z&&(i.z*=-.32),g.x=y,g.z=v,s.rotation.y+=a*x,i.multiplyScalar(Math.exp(-3.2*x)),a*=Math.exp(-1.24*x),u()}return{update:f,push:d,position:s.position,activate(x){c=-c,d(x,.89,c*10.4),e("roll",s.position)},reset(){i.set(0,0,0),a=l=0,c=1,s.position.copy(n),s.quaternion.identity(),u()}}}function a_(s,e,t){let n=(...u)=>new Ze(new Pt(...u.slice(0,3)),new Pt(...u.slice(3))),i=e.map(u=>n(...u)),r=[];function o(u,d,f=0){let x=s.get(u);x&&r.push({node:x,bounds:d,yaw:f,origin:x.position.clone(),angle:x.rotation.y+f})}if(t){let u=(d,f,x,...g)=>{let m=i.findIndex(({min:p})=>p.x===d&&p.y===f&&p.z===x);m>=0&&i.splice(m,1,...g)};i.push(n(-4.03,.006,.786,-3.7,.354,1.238));for(let[d,f,x]of[[-5.7263,0,-.7],[-5.8551,.34,-.6124],[-5.5802,.358,-.7023],[-5.3018,.34,-.8879],[-5.2951,.385,-.8814],[-5.2935,.42,-.8836],[-5.0505,.34,-.9994],[-5.0463,.371,-.9929],[-5.0414,.424,-.9869]])u(d,f,x);u(-.07,0,-1.205,n(-.073,.004,-1.197,.607,.848,-.654)),u(-.51,0,-1.17,n(-.51,.004,-1.17,-.09,.82,-.945),n(-.49,.004,-.945,-.11,.416,-.45)),u(-3.5,.04,-1.3,n(-3.5,.002,-1.3,-2.86,1.84,-.751),n(-3.5,.002,-.751,-3.45,1.84,-.6),n(-2.91,.002,-.751,-2.86,1.84,-.6)),u(-5.58,.175,-.05,n(-5.58,.175,-.05,-4.96,.442,.56),n(-4.96,.175,-.05,-4.36,.442,.098),n(-4.96,.175,.098,-4.36,.295,.56),n(-4.96,.295,.51,-4.36,.405,.53),n(-4.41,.295,.098,-4.39,.405,.53)),u(-4.7487,.446,.3077),u(-4.6327,.446,.3951),u(5.7604,.265,-.5674,n(5.76,.265,-.567,7.33,.618,1.492)),u(5.6828,.2794,-.6553,n(5.71,.279,-.628,7.38,.682,.985)),u(5.6911,.5927,.4375,n(5.79,.682,.77,7.3,.735,1.016)),u(-4.81,.45,.8426,n(-4.78,.49,1.246,-4.31,.94,1.5)),u(.672,.38,-.4705,n(.677,.022,-1.2,.751,.481,.24),n(.707,.06,-1.209,1.395,.153,.257));for(let[d,f,x,g,m,p,y,v]of t.obbs){let _=d===-5.34&&x===-.74?[n(-g,.147,-p,g,.572,p),...[-.535,.535].flatMap(w=>[-.15,.15].map(b=>n(w-.02,0,b-.02,w+.02,.15,b+.02)))]:[n(-g,f,-p,g,m,p)];r.push({origin:new Pt(d,0,x),angle:Math.atan2(v,y),bounds:_})}}for(let u=0;u<3;u++)o("drawer:"+u,[n(-.152,-.132,-.48,.152,.132,.026)]);o("closetL",[n(-.393,.014,.002,-.003,2.074,.038)]),o("closetR",[n(.003,.014,.002,.393,2.074,.038)]),o("bathDoor",[n(0,.019,-.015,.572,2.088,.054)]);for(let[u,d]of[["freezer",.255],["fridge",.629]])o(u,[n(-.62,-d,-.044,0,d,.028),n(-.544,-d,-.158,-.076,d,-.044)]);let a=s.get("lift");a&&o("lift",[n(-4.954,.406,.106,-4.36,.442,.56),n(-4.742,.443,.312,-4.623,.539,.411)].map(u=>u.translate(a.position.clone().negate()))),o("shower",[n(-.037,-1.627,-.71,.038,-.043,0)]),o("chair",[n(-.3,0,-.3,.3,.124,.3),n(-.052,.12,-.052,.052,.42,.052),n(-.274,.389,-.224,.274,.54,.266),n(-.247,.49,-.312,.247,1.07,-.137),n(-.162,1.07,-.37,.162,1.31,-.154)],143*uh);let c=r.filter(u=>u.node);for(let u of r){u.c=Math.cos(u.angle),u.s=Math.sin(u.angle),u.reach2=0;for(let{min:d,max:f}of u.bounds){let x=Math.max(-d.x,f.x),g=Math.max(-d.z,f.z);u.reach2=Math.max(u.reach2,(Math.hypot(x,g)+.15)**2)}}function l(u){let d=!1;for(let f of c){let{node:x,origin:g}=f,m=x.rotation.y+f.yaw,p=x.name==="shower"?-.71*x.scale.z:null;f.moved=g.distanceToSquared(x.position)>1e-12||Math.abs(m-f.angle)>1e-6||p!==null&&Math.abs(f.bounds[0].min.z-p)>1e-6,f.vx=(x.position.x-g.x)/(u*qt),f.vz=(x.position.z-g.z)/(u*qt),f.moved&&(d=!0,g.lerp(x.position,1/u),f.angle+=(m-f.angle)/u,f.c=Math.cos(f.angle),f.s=Math.sin(f.angle),p!==null&&(f.bounds[0].min.z+=(p-f.bounds[0].min.z)/u))}return d}let h=i.filter((u,d)=>{if(d<49)return!0;let{x:f,y:x,z:g}=u.getSize(new Pt);return x<.06&&f>.45&&g>.19||x>.4&&f>.26&&g>.29&&u.min.y<2.2&&u.max.z<0});return{solids:i,frames:r,moving:c,advance:l,blockers:h}}function lh(s,e,{origin:t,c:n,s:i}){let r=e.x-t.x,o=e.z-t.z;return s.set(r*n-o*i,e.y-t.y,r*i+o*n)}function Vp(s,e,t,n,i,r,o){let a=o_(s.get("chair"),n,r),c=[],l=s.get("ball"),h=new Pt,u=new Pt,d=new Pt,f=new Pt,x=new Pt,g=new ut,m=new Sn,{solids:p,frames:y,moving:v,advance:_,blockers:w}=a_(s,t,i),b=Array.from({length:32},(O,z)=>{let ne=z*.5-7;return p.filter(ae=>ae.min.x<=ne+.65&&ae.max.x>=ne-.15)});for(let[O,z]of s)O.startsWith("pillow:")&&c.push(r_(z,O));let T;if(l){let O=Er(l.position,.11);T={name:"ball",object:l,particles:[O],links:[],active:!1,quiet:0,sync(){},restore(){l.quaternion.identity()}},c.push(T)}o&&r&&c.push(...Bp(o,p,Er));let C=o?zp(o,p,Er):[];for(let O of C)s.set(O.name,O.object);c.push(...C);let A=o?kp(o,p,Er):[];for(let O of A)s.set(O.name,O.object);c.push(...A);let S=[...C,...A],R={},D=[];function N(O){for(let z of D){let{pool:ne,x:ae,z:$,w:me,d:Ae,lip:Te}=z;if(ne.volume<=0||ne.submerged||Math.abs(O.p.x-ae)>me||Math.abs(O.p.z-$)>Ae)continue;let be=.32*z.rush;return R.level=ne.level+.014*z.rush,R.depth=ne.level-ne.floor,R.vx=Te[0]*be,R.vz=Te[1]*be,R.pool=ne,!0}return!1}function k(O){R.pool=null;let z=N(O)?R:r.sample(O.p.x,O.p.z,R),ne=O.lift||0;return z.depth>0?Yt(.5+(z.level-O.p.y-ne)/(2*(O.radius+ne)),0,1):0}function W(O,z){O.sheet=null;for(let ne of D){if(ne.rush<=0)continue;let{x0:ae,x1:$,z0:me,z1:Ae,top:Te,lip:be}=ne,{x:Ue,y:j,z:pe}=O.p;if(Ue<ae||Ue>$||pe<me||pe>Ae||j<Te||j>Te+O.radius+.1)continue;let ye=z.phase+z.age*1.7,Se=ne.rush*(.34+.08*Math.sin(ye)),Me=Ue-ne.x,xe=pe-ne.z,Oe=Math.hypot(Me,xe)||1;Me=be[0]+.45*Me/Oe+.12*Math.cos(ye),xe=be[1]+.45*xe/Oe+.12*Math.sin(.8*ye);let Ke=Math.hypot(Me,xe);return O.sheet={vx:Se*Me/Ke,vz:Se*xe/Ke},O.sheet}return null}function I(O){let z=!1;for(let ne of D){let{pool:ae}=ne;ne.spilling=ae.spill>1e-7?ne.spilling+O:0;let $=ne.spilling>.8?Math.min(1,ae.spill/(.6*ne.flow)):0;ne.rush+=($-ne.rush)*Math.min(1,O*($>ne.rush?1.5:.6)),ne.rush<.01&&(ne.rush=0),(ae.volume>0||ne.rush>0)&&(z=!0)}return z}let X=new ut,P=new ut,U=new ut().setFromAxisAngle(i_,Math.PI),B=!1,K=null,V=.9,Q=0,te=0,oe=0,Y=0,G=!1;function J(O){if(!(O.launch&&!O.object.visible)){if(!O.active&&O!==T&&!O.launch){for(let z=0;z<6;z++)H(O);for(let z of O.particles)z.old.copy(z.p),z.v.set(0,0,0)}O.active=!0,O.quiet=0}}function _e(O){if(K)return!1;if(O==="chair"&&a)return a.activate(e.position),!0;let z=c.find(ne=>ne.name===O);if(!z||z.launch)return!1;if(J(z),z===T){e.getWorldDirection(h),h.y=0;let ne=T.particles[0].v;ne.addScaledVector(h.normalize(),4.25),ne.y=Math.max(1.48,ne.y+1.48),ne.clampLength(0,7.5),z.impactUntil=te+.9,Y=.28,n("kick",l.position)}else K=z,z.lifted=te,z.initial?(X.multiplyQuaternions(z.object.quaternion,z.initial),B=f.set(0,0,1).applyQuaternion(X).dot(e.getWorldDirection(h))>0):(X.copy(e.quaternion),B=!1),V=.9,n(z.sound||"cloth",z.object.position);return!0}function ve(O,z=Gc){if(!K)return!1;e.getWorldDirection(h);for(let ne of K.particles)ne.v.copy(z||Gc).multiplyScalar(O?.45:.22),O&&(ne.v.addScaledVector(h,K.toss??4.7),ne.v.y+=1.02+ne.rest.x*1.8),ne.v.clampLength(0,7.5);return K.impactUntil=O?te+.8:0,J(K),n(K.sound||"cloth",K.object.position),K=null,!0}function Ie(){K=null,G=!1;for(let O of D)O.rush=O.spilling=0;oe=Y=Q=te=0;for(let O of c){for(let z of O.particles)z.immersion=0,z.p.copy(z.start),z.old.copy(z.start),z.v.set(0,0,0);O.restore(),O.age=O.nextWave=0,O.active=!1,O.impactUntil=0}a?.reset()}let we=new Pt,Ee=new Sn;function ke(O,z,ne){return z.drifter?.visible||!O.intersectBox(z,f)?ne:Math.min(ne,Math.max(.18,f.distanceTo(O.origin)-.136))}function q(){e.getWorldDirection(h),m.set(e.position,h);let O=V;for(let z of p)O=ke(m,z,O);for(let z of y){lh(Ee.origin,m.origin,z),Ee.direction.set(h.x*z.c-h.z*z.s,h.y,h.x*z.s+h.z*z.c);for(let ne of z.bounds)O=ke(Ee,ne,O)}d.copy(e.position).addScaledVector(h,O),P.copy(e.quaternion),B&&P.multiply(U)}function He(O,z,ne){if(z.drifter?.visible)return;let{p:ae,radius:$}=O,{min:me,max:Ae}=z,Te=ne?lh(we,ae,ne):ae;if(Te.x+$<=me.x||Te.x-$>=Ae.x||Te.y+$<=me.y||Te.y-$>=Ae.y||Te.z+$<=me.z||Te.z-$>=Ae.z)return;f.copy(Te).clamp(me,Ae).sub(Te);let be=f.length();if(be>=$)return;if(be<1e-8){let j=Math.min(Te.x-me.x,Ae.x-Te.x),pe=Math.min(Te.y-me.y,Ae.y-Te.y),ye=Math.min(Te.z-me.z,Ae.z-Te.z),Se=Math.min(j,pe,ye);Se===j?f.set(Te.x-me.x===j?1:-1,0,0):Se===pe?f.set(0,Te.y-me.y===pe?1:-1,0):f.set(0,0,Te.z-me.z===ye?1:-1),be=-Se}else f.multiplyScalar(1/be);if(ne&&f.set(f.x*ne.c+f.z*ne.s,f.y,f.z*ne.c-f.x*ne.s),ae.addScaledVector(f,be-$),O===de){O.displaced=!0;let j=O.v.dot(f);j>0&&O.v.addScaledVector(f,-j);return}f.y<-.48&&(O.ground=!0,O.support=ne);let Ue=O.v.dot(f);Ue>O.speed&&(O.speed=Ue,O.hit.copy(f))}function ce(O){let z=b[Yt(Math.floor((O.p.x+7)*2),0,b.length-1)];for(let ne of z)He(O,ne);for(let ne of y){let ae=O.p.x-ne.origin.x,$=O.p.z-ne.origin.z;if(!(ae*ae+$*$>ne.reach2))for(let me of ne.bounds)He(O,me,ne)}}let de=Er(e.position,.133);function ge(O,z,ne=Gc){let ae=Math.max(1,Math.ceil(z.length()/.065));de.p=O,de.v=ne;for(let $=0;$<ae;$++)O.addScaledVector(z,1/ae),de.displaced=!1,ce(de),de.displaced&&ce(de),O.x=Yt(O.x,-6.01,7.665),O.y=Yt(O.y,.14,2.67),O.z=Yt(O.z,-1.21,O.x>4?1.49:1.47)}function Le(O){for(let z of v)if(z.moved)for(let ne of O.particles){lh(we,ne.p,z);for(let ae of z.bounds)if(ae.distanceToPoint(we)<ne.radius+.025)return!0}return!1}function le(O,z){if(!(K&&(O===K||z===K)&&te-K.lifted<.32))for(let ne of O.particles)for(let ae of z.particles){let $=ne.radius+ae.radius,me=ne.p.distanceToSquared(ae.p);if(me>=$*$||me<1e-10)continue;let Ae=Math.sqrt(me);f.subVectors(ne.p,ae.p).multiplyScalar(1/Ae);let Te=O===K?.12:z===K?.88:(z.mass||1)/((O.mass||1)+(z.mass||1)),be=ae.v.dot(f)-ne.v.dot(f),Ue=be*Math.min(1.6,Math.sqrt(((O===K?0:z.mass)||1)/(O.mass||1)));O.knock&&O!==K&&Ue>2.4&&(J(O),O.knock(f,Ue*1.3));let j=be*Math.min(1.6,Math.sqrt(((z===K?0:O.mass)||1)/(z.mass||1)));z.knock&&z!==K&&j>2.4&&(J(z),z.knock(x.copy(f).negate(),j*1.3)),be>1.25&&(!O.active||!z.active)&&(!O.active&&z.impactUntil>te&&J(O),!z.active&&O.impactUntil>te&&J(z),f.subVectors(ne.p,ae.p).normalize());let pe=Math.min($-Ae,.004);O.active&&ne.p.addScaledVector(f,pe*(z.active?Te:1)),z.active&&ae.p.addScaledVector(f,-pe*(O.active?1-Te:1)),f.y>.6&&(ne.ground=!0),f.y<-.6&&(ae.ground=!0)}}c.forEach((O,z)=>{O.phase=z*2.4,O.age=O.nextWave=0,O.density??=O===T?.15:.34;for(let ne of O.particles)ne.hit=new Pt,ne.immersion=0});function Z(O,z){let ne=k(O),{v:ae,p:$}=O;if(ne>0){let me=Math.hypot(ae.x,ae.z),Ae=!O.immersion&&ae.y<-.6;if((Ae||me>.28)&&te>=z.nextWave&&(R.pool?R.pool.impact($.x,$.z,Ae?Math.min(.5,-ae.y*.2):.08,O.radius*1.6+.01):r.disturb($.x,$.z,Ae?Math.min(.42,-ae.y*.1):Math.min(.12,me*.075)),z.nextWave=te+.16),z!==K){let Te=Math.min(1,ne*6)*(z.heavy?.04:1),be=z.phase+z.age*.52,Ue=R.pool?.08:1,j=Yt(R.vx,-1.6,1.6)+Ue*.17*Math.cos(be),pe=Yt(R.vz,-1.6,1.6)+Ue*(.18*Math.sin(.81*be)-.12*$.z);ae.x+=(j-ae.x)*qt*3*Te,ae.z+=(pe-ae.z)*qt*3*Te;let ye=1+.09*Math.sin(z.phase+z.age*3.6);ae.y+=qt*(9.81*Math.min(3,ye*ne/z.density)-ae.y*6*Te)}}O.immersion=ne}let E=[385,29];function M(O){O.age+=qt;for(let z of O.particles){if(z.old.copy(z.p),z.ground=!1,z.support=null,z.speed=0,K===O){f.copy(z.rest).applyQuaternion(X).add(d).sub(z.p);let[ne,ae]=O.grip||E;z.v.addScaledVector(f,qt*ne).multiplyScalar(Math.exp(-qt*ae))}else z.v.y-=9.81*qt,z.v.multiplyScalar(O===T?.999:.996);G?(Z(z,O),W(z,O)):z.sheet=null,z.p.addScaledVector(z.v.clampLength(0,8),qt)}}function H(O){for(let{a:z,b:ne,length:ae,strength:$}of O.links){f.subVectors(ne.p,z.p);let me=.5*$*(1-ae/Math.max(f.length(),1e-5));z.p.addScaledVector(f,me),ne.p.addScaledVector(f,-me)}for(let z of O.particles)ce(z)}function ee(O){let z=O===T,ne=!1,ae=0;for(let $ of O.particles){if($.v.subVectors($.p,$.old).multiplyScalar(1/qt),$.speed>.58){let be=z?.62:O.heavy?.04:.075;$.v.addScaledVector($.hit,-$.speed*be-$.hit.dot($.v)),$.speed>(O.heavy?.75:1.28)&&O!==K&&te>oe&&(oe=te+.13,n(z?"bounce":O.impact||(O.heavy?"thud":"bump"),$.p,$.speed))}O.motion?.(qt,O===K,$.ground,$.speed,n);let me=$.sheet||$.support,Ae=me?.vx||0,Te=me?.vz||0;if($.ground&&O.rolling?.())ne=!0;else if($.ground){ne=!0;let be=z?.011:.163;$.v.x+=(Ae-$.v.x)*be,$.v.z+=(Te-$.v.z)*be}if($.v.clampLength(0,7.5),z){u.set($.v.z-Te,0,Ae-$.v.x);let be=u.length()*qt/$.radius;be>1e-7&&l.quaternion.premultiply(g.setFromAxisAngle(u.normalize(),be))}ae=Math.max(ae,$.v.lengthSq())}if(O.quiet=ne&&ae<.0025&&!O.particles.some($=>$.sheet)&&!O.restless?.()?O.quiet+qt:0,O!==K&&O.quiet>.22){O.active=!1;for(let $ of O.particles)$.v.set(0,0,0)}}function ue(){te+=qt,K&&X.slerp(P,.12);for(let O of c)O.active&&M(O);for(let O=0;O<4;O++){for(let z=0;z<c.length;z++){let ne=c[z];if(!(ne.launch&&!ne.object.visible))for(let ae=z+1;ae<c.length;ae++){let $=c[ae];$.launch&&!$.object.visible||!(ne.active||$.active)||ne.object.position.distanceToSquared($.object.position)>1.27||le(ne,$)}}for(let z of c)z.active&&H(z)}for(let O of c)O.active&&(O.changed=!0,ee(O))}function re(O,z=Gc){let ne=Yt(O,0,.066);if(Y-=ne,Y<=0&&z&&z.lengthSq()>.012&&(a&&e.position.y<1.45&&(x.subVectors(a.position,e.position),x.y=0,x.lengthSq()<.258&&x.dot(z)>0&&(a.push(e.position,Math.min(1.35,z.length()*.66),x.x*z.z-x.z*z.x),Y=.18)),l&&(x.subVectors(l.position,e.position),x.lengthSq()<.094&&x.dot(z)>0))){J(T);let ae=T.particles[0].v;ae.addScaledVector(z,1.2).clampLength(0,5),ae.y=Math.max(ae.y,.84),T.impactUntil=te+.7,Y=.27,n("kick",l.position)}if(Y<=0&&z&&z.lengthSq()>.012)for(let ae of S){if(ae===K||(x.subVectors(ae.object.position,e.position),ae.height>.5&&(x.y=Math.max(0,Math.abs(x.y)-ae.height*.8)),x.lengthSq()>.1||x.dot(z)<=0))continue;J(ae),ae.particles[0].v.addScaledVector(z,.2).clampLength(0,.8),ae.knock(z,6+z.length()*1.5),Y=.3,n(ae.sound||"clank",ae.object.position)}if(G=(r?.wet||!1)|I(ne),G){for(let ae of c)if(!ae.active){for(let $ of ae.particles)if(!(k($)<ae.density+.035&&!(ae.launch&&W($,ae)))){ae.launch?.(),J(ae);break}}}a?.update(ne),Q+=ne;for(let ae=Math.floor(Q/qt);ae>0;ae--){if(Q-=qt,_(ae)){for(let $ of c)!$.active&&(!$.launch||$.object.visible)&&Le($)&&J($);de.p=e.position,de.v=z,de.displaced=!1;for(let $ of v)if($.moved)for(let me of $.bounds)He(de,me,$);de.displaced&&ce(de)}K&&q(),c.some($=>$.active)&&ue()}for(let ae of c)ae.changed&&(ae.sync(),ae.changed=!1)}return{update:re,reset:Ie,activate:_e,release:ve,move:ge,blockers:w,bodies:c,sinks(O,z){D=Object.entries(s_).filter(([ne])=>O[ne]).map(([ne,ae])=>({...ae,pool:O[ne],flow:z[ne].flow*z[ne].speed,rush:0,spilling:0}))},holding:()=>K!==null,adjust(O){V=Yt(V+O,.58,2.2)}}}var c_=[{key:"living",center:[-5.119,.484,.053],rim:.526,drifter:"candle"},{key:"bedroom",center:[5.227,.618,1.239],rim:.656}],l_=.013,Gp=[.015,.04],Hp=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,u_=`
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
}`,h_=`
varying vec2 vUv;
uniform float lit;
void main(){
  vec2 p=vUv*2.-1.;
  float d=dot(p,p);
  float a=(exp(-d*4.)*.42+exp(-d*28.)*.45)*lit*(1.-smoothstep(.8,1.,d));
  gl_FragColor=vec4(vec3(1.,.62,.27)*a,a);
}`,f_=`
uniform float fade;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=(1.-smoothstep(.2,1.,dot(p,p)))*fade;
  gl_FragColor=vec4(vec3(.62,.61,.6),a*.32);
}`;function Wp(s,e,t,n,i){let r={transparent:!0,depthWrite:!1,blending:ms,side:At},o=new nn(1,1).translate(0,.5,0),a=new nn(1,1),c={},l=c_.map((g,m)=>{let p=new qe(o,new rt({vertexShader:Hp,fragmentShader:u_,...r,uniforms:{lit:{value:0},sway:{value:0},time:{value:0}}})),y=new qe(a,new rt({vertexShader:Hp,fragmentShader:h_,...r,uniforms:{lit:{value:0}}}));y.scale.setScalar(.26),y.renderOrder=p.renderOrder=2;let v=18,_=new Float32Array(v*3),w=new st;w.setAttribute("position",new Ge(_,3));let b=new wn(w,new rt({vertexShader:"uniform float size;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*(.6+position.y*30.)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:f_,transparent:!0,depthWrite:!1,uniforms:{fade:{value:0},size:{value:900*.0045}}}));b.frustumCulled=p.frustumCulled=y.frustumCulled=!1,p.visible=y.visible=b.visible=!1,s.add(p,y,b);let T=new F(...g.center);return{...g,id:"candle:"+g.key,flame:p,halo:y,smoke:b,positions:_,on:!1,lit:0,snuffed:-10,seed:m*17.3,local:new F(0,g.rim-l_-T.y,0),base:new F,center:T,sphere:new ht(T.clone(),.06),body:g.drifter?t.bodies.find(C=>C.name===g.drifter):null}}),h=new F,u=new F;function d(g){let m=l.find(p=>p.id===g);return m?(m.on=!m.on,m.on||(m.snuffed=m.time??0),m):null}function f(){for(let g of l)g.on&&(g.on=!1,g.snuffed=g.time??0)}function x(g,m,p){l.forEach((y,v)=>{y.time=g;let{flame:_,halo:w,smoke:b,body:T}=y,C=T?.object.visible;C?(y.base.copy(y.local),y.base.y+=T.object.userData.lift||0,y.base.applyQuaternion(T.object.quaternion).add(T.object.position)):y.base.copy(y.local).add(y.center),y.sphere.center.set(y.base.x,y.base.y-.03,y.base.z),y.on&&!C&&n.wet&&(n.sample(y.base.x,y.base.z,c),c.depth>0&&c.level>y.base.y-.004&&(y.on=!1,y.snuffed=g)),y.lit=ot.damp(y.lit,+y.on,y.on?6:16,m);let A=y.seed+g,S=.86+.08*Math.sin(A*11.3)+.05*Math.sin(A*23.7+1.3)+.04*Math.sin(A*5.1+y.seed),R=p*(.3+.3*Math.sin(A*1.7))*Math.sin(A*7.9),D=y.lit>.01;if(_.visible=w.visible=D,D){_.position.copy(y.base),u.subVectors(e.position,y.base),_.rotation.set(0,Math.atan2(u.x,u.z),0);let k=Math.min(1,y.lit*1.25);_.scale.set(Gp[0]*(.85+.15*k),Gp[1]*k*S*(1+.15*Math.abs(R)),1),_.material.uniforms.lit.value=k,_.material.uniforms.sway.value=.12*R,_.material.uniforms.time.value=g+y.seed,w.position.copy(y.base).add(h.set(0,.012,0)),w.quaternion.copy(e.quaternion),w.material.uniforms.lit.value=y.lit*S}i.candles.value[v].set(y.base.x,y.base.y+.014,y.base.z,y.lit*S);let N=g-y.snuffed;if(b.visible=N<3.2,b.visible){b.position.copy(y.base);let k=y.positions;for(let W=0;W<k.length/3;W++){let I=N*.075-W*.0055;k[3*W]=.006*Math.sin(I*90+y.seed)*I*12,k[3*W+1]=I<0?-50:I+.004,k[3*W+2]=.006*Math.cos(I*70+y.seed)*I*12}b.geometry.attributes.position.needsUpdate=!0,b.material.uniforms.fade.value=(1-Math.min(1,N/3.2))*Math.min(1,N*8)}})}return{list:l,toggle:d,out:f,update:x,any:()=>l.some(g=>g.on)}}var{damp:Yn,clamp:RS,smoothstep:hh}=ot,d_=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Xp=["living","office","bedroom"],qp={westN:.6,westS:.06,eastN:.96,eastS:.92},p_=new Re("#9ec9e7"),m_=new Re("#ec906d"),x_=new Re("#152343"),ln={sunrise:7,sunset:17.5,clouds:.18,wind:4};async function Yp(){try{let s=await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442&current=cloud_cover,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=America%2FNew_York&forecast_days=1");if(!s.ok)return;let{daily:e,current:t}=await s.json(),n=i=>Number(i.slice(11,13))+Number(i.slice(14,16))/60;ln.sunrise=n(e.sunrise[0]),ln.sunset=n(e.sunset[0]),ln.clouds=t.cloud_cover*.01,ln.wind=t.wind_speed_10m,ln.weather=t.weather_code}catch{}}function jp(s,e,t,n){let{groups:i,u:r,survey:o}=s,a=lp(t,i),c=Up(i,r,()=>f),l=Fp(i,a),h=_p(e,i,t,n);r.film.value=c.fire;let u=i.get("projector")?.children.find(V=>V.userData.flag==="glow"),d=o.boxes.slice();d.push([-6.31,0,-1.36,-6.155,2.82,1.61],[7.804,0,-1.2,7.96,2.82,1.66]);let f=Bd(),x=Vp(i,t,d,a.foley,o,f,s.rooms),g=rp(e,i,r,t,f);x.sinks(g.pools,An);let m=zd(e,t,f,r,g.copy,n),p=qd(e,f,a.foley,x.blockers),y=Wp(e,t,x,f,r),v={flood:f,flock:p,record:l,candles:y,immersion:0,water:g.pools,screens:c,physics:x,mirrors:h,audio:a,boxes:d,lights:{living:!0,office:!0,bedroom:!0,kitchen_uc:!0,kitchen_ceil:!1},lamps:{living:!0,office:!0,bedroom:!0,bath:!0,hall:!0,happylight:!0},fans:{living:1,office:1,bedroom:1},speed:1,hue:!0,hues:{L:!0,R:!0},monitors:!0,mode:"live",blinds:{...qp}},_=-10,w=-10,b=-1,T=0;function C(){Object.assign(v,{purifier:!0,ac:!1,closetL:!1,closetR:!1,bathTap:!1,tubTap:!1,flushAt:-10,fridge:!1,freezer:!1,bathDoor:!0,shower:!1,valve:!1,tap:!1,stove:!1,lift:!1}),v.drawers=[!1,!1,!1],D(!1),Object.assign(v.blinds,qp),f.reset(),p.reset(),y.out(),v.immersion=0,x.reset(),g.reset()}C();function A(V){if(V)v.fans[V]=(v.fans[V]+1)%4;else{v.speed=(v.speed+1)%4;for(let Q of Xp)v.fans[Q]=v.speed}}let S=s.rooms.get("office").children.filter(V=>V.userData.flag==="glow");function R(V){v.monitors=V,c.setMonitors(V);for(let Q of S)Q.material.uniforms.glow.value=V?1.8:0}R(v.monitors);function D(V){v.projector=V,c.project(V),u&&(u.material.uniforms.glow.value=V?4:0)}function N(){return v.projector||v.hue||v.monitors||[...Object.values(v.lamps),...Object.values(v.lights)].some(Boolean)}function k(V,Q,te){if(x.activate(V))return!0;let[oe,Y]=V.split(":");if(V==="vinyl")return l.activate();if(c.activate(V,Q))return a.foley("screen",i.get(V)?.position),!0;switch(oe){case"candle":{let G=y.toggle(V);return G?(a.foley(G.on?"candle:light":"candle:blow",G.base),!0):!1}case"duck":return p.activate(Number(Y),te),!0;case"drain":{let G=v.water[Y];if(!G)return!1;G.open=!G.open;let J=new F(...An[Y].drain);return G.impact(J.x,J.z,.59,.045),a.foley(V,J),!0}case"tubTap":case"valve":return v[oe]=!v[oe],v[oe==="valve"?"tubTap":"valve"]=!1,a.foley(V,i.get("valve").position),!0;case"flush":if(te-v.flushAt<5)return!0;v.flushAt=te;break;case"closetL":case"closetR":case"bathTap":case"stove":case"fridge":case"freezer":case"bathDoor":case"tap":case"shower":case"lift":v[oe]=!v[oe];break;case"ac":case"vent":v.ac=!v.ac;break;case"purifier":v.purifier=!v.purifier;break;case"projector":case"bedRemote":D(!v.projector);break;case"drawer":v.drawers[Y]=!v.drawers[Y];break;case"blind":v.blinds[Y]=v.blinds[Y]>.4?.06:Y==="westN"?.71:.98;break;case"lamp":if(Y in v.lamps){v.lamps[Y]=!v.lamps[Y];break}v.lights[Y]=!v.lights[Y];break;case"switch":case"ceil":Y==="bath"?v.lamps.bath=!v.lamps.bath:v.lights[Y]=!v.lights[Y];break;case"mirror":if(Y==="hall"||Y==="bath")v.lamps[Y]=!v.lamps[Y];else return!1;break;case"fan":A(Y);break;case"hue":{let G=v.hues;Y in G?G[Y]=!G[Y]:G.L=G.R=!(G.L||G.R),v.hue=G.L||G.R;break}case"monitors":case"monitor":case"portraitMonitor":R(!v.monitors);break;case"master":{let G=!N();for(let J of[v.lights,v.lamps])for(let _e in J)J[_e]=G;G||D(!1),v.hues.L=v.hues.R=v.hue=G,R(G);break}case"echo":return w=te,a.foley("alexa"),!0;case"reset":C();break;default:return!1}return a.foley(V,i.get(V)?.position),!0}function W(V,Q){for(let te of i.get(V).children){let oe=te.material.uniforms?.glow;oe&&(oe.value=Q)}}Yp(),setInterval(Yp,900*1e3);let I=g_(e),X=op(e),P=Rd(e,r,n),U=new pn(new $n(.012,1,.016),new It({color:4209207,metalness:.52}),4),B=new ft;U.frustumCulled=!1,e.add(U);function K(V,Q,te){let{lights:oe,lamps:Y}=v;if(l.update(V),Q>=T){let[M,H,ee]=d_.format(new Date).split(":").map(Number);b=M+H/60+ee/3600,T=Q+.25}let G=v.mode==="live",J=v.mode==="day"?1:0,_e=v.mode==="dusk"?1:0;if(G){let M=Math.min(b-ln.sunrise,ln.sunset-b);J=hh(M,-.22,.83),_e=(1-J)*hh(M,-.84,-.03)}r.day.value=Yn(r.day.value,J,11,V),r.dusk.value=Yn(r.dusk.value,_e,11,V);let{x:ve,z:Ie}=t.position,we=ve<-3.5?oe.living||Y.living:ve<-.79?oe.kitchen_ceil||oe.kitchen_uc:ve<1.48?Ie<.28?Y.bath:Y.hall:ve<4?oe.office||Y.office||Y.happylight:oe.bedroom||Y.bedroom;h.illuminate(r.day.value+.31*r.dusk.value,we),h.tick(),X(Q,r.day.value,r.dusk.value,t.position),e.background.copy(x_).lerp(p_,r.day.value).lerp(m_,r.dusk.value),r.time.value=Q,r.projector.value=Yn(r.projector.value,v.projector&&c.fire.image.readyState>=2?1:0,10,V);let Ee=G?hh(b,(ln.sunrise+ln.sunset)/2-1.25,(ln.sunrise+ln.sunset)/2+1.25):.83;r.solar.value.set(.06+Ee,.06+1-Ee);let ke=c.getMode();ke==="fireplace"?r.tvLight.value.setRGB(.63+.09*Math.sin(Q*9)+.04*Math.cos(Q*16),.158,.029):ke==="spotify"?r.tvLight.value.setRGB(.062,.081,.071):ke==="league"?r.tvLight.value.setRGB(.053,.078,.113):r.tvLight.value.setRGB(0,0,0),r.cloud.value.set(G?1-ln.clouds*.63:1,0),r.air.value=.015*ln.wind+.17,r.breeze.value.set(v.fans.living*.52+(v.ac?1.45:0),v.fans.office*.47,v.fans.bedroom*.48);let q=i.get("vent");q.rotation.z=Yn(q.rotation.z,v.ac?.79+.14*Math.sin(Q*.736):0,5,V);for(let M of i.get("ac").children)M.userData.flag==="glow"&&(M.material.uniforms.glow.value=v.ac&&v.anyLight()?1.8:0);for(let M of i.get("purifier")?.children??[])M.userData.flag==="glow"&&(M.material.uniforms.glow.value=v.purifier?1.5:0);r.switches.value.set(+oe.living,+oe.office,+oe.bedroom,+oe.kitchen_ceil),r.lamps.value.set(+Y.living,+Y.office,+Y.bedroom,+oe.kitchen_uc),r.extra.value.set(+Y.bath,+Y.hall,+Y.happylight),r.hue.value.set(+v.hues.L,+v.hues.R),r.monitors.value=+v.monitors,r.fire.value=v.stove?.83+.17*Math.sin(Q*28):0,r.fridge.value=+(v.fridge||v.freezer);let He=0;for(let[M,H]of Object.entries(v.blinds)){let ee=i.get("blind:"+M);ee.scale.y=Yn(ee.scale.y,H,6,V),r.blinds.value.setComponent(He++,1.04-.92*ee.scale.y)}for(let M of Xp){let H=i.get("fan:"+M);H.userData.rpm=Yn(H.userData.rpm||0,[0,1.05,3.5,8.7][v.fans[M]],2.5,V),H.rotation.y-=V*H.userData.rpm,W("ceil:"+M,oe[M]?3:0),W("lamp:"+M,Y[M]?M==="office"?1.53:M==="living"?1.12:1.7:0)}for(let M of["kitchen_uc","kitchen_ceil","bath","hall","happylight"])W("lamp:"+M,oe[M]??Y[M]?2.3:0);for(let M of["L","R"])W("hue:"+M,v.hues[M]?1.84:0);for(let[M,H]of[["bathDoor",1.605],["fridge",1.6],["freezer",1.6],["closetL",-1.77],["closetR",1.77]]){let ee=i.get(M);ee.rotation.y=Yn(ee.rotation.y,v[M]?H:0,7,V)}let ce=i.get("shower");ce.scale.z=Yn(ce.scale.z,v.shower?.19:1,7,V);for(let M=0;M<v.drawers.length;M++){let H=i.get("drawer:"+M),ee=H.userData.origin.z+(v.drawers[M]?.405:0);H.position.z=Yn(H.position.z,ee,8,V)}let de=i.get("valve");de.rotation.z=Yn(de.rotation.z,v.valve?-1.8:v.tubTap?1.12:0,8,V),g.update(Q,V,v,r.day.value+.31*r.dusk.value),f.update(V,i.get("bathDoor").rotation.y),p.update(Q,V),y.update(Q,V,r.air.value*(1+v.fans[ve<0?"living":"bedroom"]*.4));let ge=.022+.43*(r.day.value+.26*r.dusk.value)+.54*Number(we),Le=m(V,Q,ge);v.immersion>.5!=Le>.5&&f.wet&&Q-_>.8&&(_=Q,f.disturb(t.position.x,t.position.z,.56),a.foley("splash")),v.immersion=Le,P(ve);let le=i.get("lift");le.userData.open=Yn(le.userData.open||0,+v.lift,7,V),le.position.copy(le.userData.origin),le.position.y+=.2*le.userData.open,le.position.z+=.14*le.userData.open;let Z=.036+.2*le.userData.open,E=-.222+.14*le.userData.open;B.rotation.x=Math.atan2(E,Z),B.scale.y=Math.hypot(Z,E);for(let M=0;M<4;M++)B.position.set(M<2?-4.899:-4.451,.37+Z/2,(M%2?.51:.36)+E/2),B.updateMatrix(),U.setMatrixAt(M,B.matrix);U.instanceMatrix.needsUpdate=!0,i.get("flames").visible=v.stove,W("flames",2*r.fire.value),i.get("coats").rotation.x=.013*Math.sin(Q*1.63)*r.air.value,W("echo",Q-w<3.6?2+Math.sin((Q-w)*5):0),i.get("hand:h").rotation.x=-b*Math.PI/6,i.get("hand:m").rotation.x=-b*2*Math.PI,i.get("hand:s").rotation.x=-b*120*Math.PI;for(let M of s.rooms.get("outside")?.children||[])M.userData.flag==="glow"&&(M.material.uniforms.glow.value=1.25*(1-r.day.value));I(Q,G?ln.weather:0),c.update(Q,t.position.x),x.update(V,te),a.update(Q,v,G?ln.weather:0,b)}return Object.assign(v,{activate:k,anyLight:N,update:K})}function g_(s){let e=new st,t=new Float32Array(1800);for(let r=0;r<t.length;r+=3)t[r]=r%2?-6.44-Math.random()*4:8.13+Math.random()*4,t[r+1]=Math.random()*6,t[r+2]=Math.random()*7-3.5;let n=new Ge(t,3);e.setAttribute("position",n);let i=new wn(e,new Xi({size:.019,color:14412799,transparent:!0,opacity:.54}));return s.add(i),(r,o)=>{if(i.visible=o>=51,!i.visible)return;let a=o>=71&&o<=77;i.material.size=a?.027:.012;for(let c=1;c<t.length;c+=3)t[c]=5-(c*1.391+r*(a?.58:4.4))%6;n.needsUpdate=!0}}var pt=F,li=s=>document.querySelector(s),{clamp:fh,damp:dh}=ot,v_=new Set(["ovenClock","hand:h","hand:m","hand:s","coats","flames","mirror:knife"]),y_={tapHandle:"tap",bathHandle:"bathTap",toilet:"flush"},__=(s,e)=>s.setAttribute("aria-pressed",String(!!e)),Zp=new Set(["monitor","portraitMonitor"]);function Kp(s,e,t,n){let i=li("#view"),r=li("#controls"),o=li("#aim"),{groups:a,survey:c}=e,l=new pt,h=(Z,E)=>t.physics.move(Z,E,l),u=new Set,d=new Map,f=new Ht(0,0,0,"YXZ"),x=!1,g=!1,m=null,p=0,y=0,v=null,_=null,w=0,b=new ps,T=new Be,C=3.65,A=[];for(let[Z,E]of a)if(!v_.has(Z))for(let M of E.children)M.isMesh&&M.userData.flag!=="mirror"&&!M.isReflector&&A.push(M);let S=t.physics.blockers,R=["mirror:hall","mirror:bath"].map(Z=>({id:Z,box:new Ze().setFromObject(a.get(Z).children[0])})),D=[],N=new pt,k=Object.entries(An).map(([Z,{drain:E}])=>({id:"drain:"+Z,area:new ht(new pt(...E),Z==="tub"?.074:Z==="bath"?.042:.055)})),W=k.find(Z=>Z.id==="drain:bath").area,I=S.find(Z=>Z.containsPoint(W.center)),X=new Ze(new pt(.99,.524,-1.17),new pt(1.11,.648,-.98)),P=[new ht(new pt(1.05,1.955,-.96),.102),new ht(new pt(1.05,.918,-1.12),.123)],U=[["tap",new Ze(new pt(-1.345,.748,-.118),new pt(-.952,.922,.254))],["tap",new Ze(new pt(-1.158,.92,.03),new pt(-.859,1.19,.143))],["bathTap",new Ze(new pt(.029,.7,-1.14),new pt(.506,.846,-.741))],["bathTap",new Ze(new pt(.211,.842,-1.145),new pt(.323,1.018,-.879))],["flush",new Ze(new pt(-.437,.2,-.88),new pt(-.165,.44,-.515))],["hue:L",new Ze(new pt(2.47,.735,-1.32),new pt(2.75,.82,-1.235))],["hue:R",new Ze(new pt(3.02,.735,-1.32),new pt(3.3,.82,-1.235))]],B=new ht(new pt(5.344,.745,1.367),.102),K=new Ze(new pt(4.721,1.662,-.92),new pt(6.012,2.391,-.905)),V=new Ze(new pt(-2.53,.915,-1.28),new pt(-1.82,.965,-.7)),Q=["living","office","bedroom"].map(Z=>{let E="ceil:"+Z;return{id:E,sphere:new ht(a.get(E).position,.135)}}),te=[[-6.11,-.96,-.32,"westN"],[-6.11,.53,1.23,"westS"],[7.75,-1.04,-.34,"eastN"],[7.75,.44,1.14,"eastS"]];function oe(Z=innerWidth/2,E=innerHeight/2){s.updateMatrixWorld(),T.set(Z/innerWidth*2-1,1-E/innerHeight*2),b.setFromCamera(T,s);let M=null,H=C,{origin:ee,direction:ue}=b.ray;for(let O of S)O===I&&ee.y>O.max.y&&b.ray.intersectsSphere(W)||b.ray.intersectBox(O,N)&&(H=Math.min(H,ee.distanceTo(N)+.045));D.length=0,b.far=H;for(let O of b.intersectObjects(A,!1,D)){if(O.distance>H)break;if(!O.object.parent.visible||!O.object.visible)continue;let z=y_[O.object.name]||O.object.name;H=O.distance,z!=="sofa"&&z!=="bedding"&&(M={id:z,uv:O.uv});break}for(let O of t.candles.list)if(b.ray.intersectSphere(O.sphere,N)&&ee.distanceTo(N)<H+.04)return{id:O.id};let re=t.flock.pick(b.ray,H);if(re>=0)return{id:"duck:"+re};if(a.has("projector")&&b.ray.intersectSphere(B,N)&&ee.distanceTo(N)<H)return{id:"projector"};if(t.projector&&b.ray.intersectBox(K,N)&&ee.distanceTo(N)<H)return{id:"projector"};for(let O of P)if(b.ray.intersectSphere(O,N)&&ee.distanceTo(N)<H)return{id:"valve"};if(b.ray.intersectBox(X,N)&&ee.distanceTo(N)<H)return{id:"tubTap"};for(let{id:O,area:z}of k)if(ee.y>z.center.y&&b.ray.intersectSphere(z,N)&&ee.distanceTo(N)<H)return{id:O};for(let[O,z]of U)b.ray.intersectBox(z,N)&&ee.distanceTo(N)<H&&(H=ee.distanceTo(N),M={id:O});for(let O of Q)if(b.ray.intersectSphere(O.sphere,N)&&ee.distanceTo(N)<H)return{id:O.id};if(ee.y>.93&&b.ray.intersectBox(V,N)&&ee.distanceTo(N)<H)return{id:"stove"};if(Math.abs(ue.x)>1e-6)for(let[O,z,ne,ae]of te){let $=(O-ee.x)/ue.x;if(!($<.03||$>H||$>3.15)&&(b.ray.at($,N),N.z>z&&N.z<ne&&N.y<2.51&&N.y>(ae==="westN"?1.48:.858)))return{id:"blind:"+ae}}if(ue.z<0){for(let O of R)if(b.ray.intersectBox(O.box,N)&&ee.distanceTo(N)<H)return{id:O.id}}return M}function Y(){li("#master span").textContent=t.anyLight()?"all lights off":"all lights on"}function G(Z){Z&&x&&document.exitPointerLock(),r.hidden=!Z,li("#menu").setAttribute("aria-expanded",String(Z)),Y()}function J(Z){let E=li("#sound");__(E,Z),E.querySelector("span").textContent=Z?"sound on":"sound off"}function _e(Z,E){let M=t.activate(Z,E,w);return r.hidden||Y(),M}function ve(Z,E,M=0){if(t.physics.holding())return t.physics.release(M!==2,l),!0;if(M!==0)return!1;let H=oe(Z,E);return!!H&&_e(H.id,H.uv)}li("#menu").onclick=()=>G(r.hidden),li("#sound").onclick=()=>t.audio.toggle(),addEventListener("roomsound",Z=>J(Z.detail)),J(t.audio.enabled),r.onclick=Z=>{let E=Z.target.closest("button");!E||E.id==="sound"||_e(E.id)};function Ie(Z,E,M=!1){let H=new pt(...Z),ee=t.closetL||t.closetR||Math.abs(a.get("closetL").rotation.y)>.1||a.get("closetR").rotation.y>.1;ee&&Z===c.bookmarks[7][1]&&(H.z=.62);let ue=new ut().setFromRotationMatrix(new De().lookAt(H,new pt(...E),s.up));if(l.set(0,0,0),M||H.distanceTo(s.position)<.002){m=null,s.position.copy(H),s.quaternion.copy(ue),f.copy(s.rotation);return}let re=s.position.clone(),O=[re],z=Ae=>Ae.x>-.75&&Ae.x<1.41&&Ae.z<.35,ne=new pt(-.24,1.44,.65),ae=z(re)!==z(H);ae&&(t.bathDoor=!0,z(re)&&O.push(ne));let $=Math.sign(H.x-re.x),me=[[-1.76,1.45,.76],[-.94,1.45,.82],[.12,1.46,.82],[3.68,1.48,.84],[4.7,1.49,.84]];ee&&me.splice(3,1,[2.69,1.48,.65],[3.64,1.48,.66],[3.96,1.48,.79]),(t.fridge||t.freezer||a.get("fridge").rotation.y>.12||a.get("freezer").rotation.y>.12)&&me.unshift([-3.72,1.35,.32],[-2.84,1.35,.35]),$<0&&me.reverse();for(let Ae of me)$*(Ae[0]-re.x)>.14&&$*(H.x-Ae[0])>.14&&O.push(new pt(...Ae));ae&&z(H)&&O.push(ne),O.push(H),m={path:new to(O),from:s.quaternion.clone(),end:ue,t:0,duration:fh(.46+re.distanceTo(H)*.083,.5,1.42)}}c.bookmarks[0]=["living room",[-2.95,1.31,.31],[-5.43,1.04,.19]],c.bookmarks[1]=["shelves & kitchen",[-5.06,1.34,.13],[-3.29,1.31,-.48]],c.bookmarks[2]=["tv & window",[-3.89,1.25,-.1],[-5.7012,.774,-.6344]];for(let[Z,[E,M,H]]of c.bookmarks.entries()){let ee=document.createElement("button");ee.textContent=E,ee.onclick=()=>{G(!1),Ie(M,H),li("nav [aria-current]")?.removeAttribute("aria-current"),ee.setAttribute("aria-current","true"),n&&ee.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},li("nav").append(ee),Z||(ee.setAttribute("aria-current","true"),Ie(M,H,!0))}function we(){m&&(m=null,f.copy(s.rotation))}function Ee(Z,E,M){we(),f.y-=Z*M,f.x=fh(f.x-E*M,-1.49,1.49)}document.addEventListener("pointerlockchange",()=>{let Z=document.pointerLockElement===i;x!==Z&&(g=!Z);let E=x&&!Z&&r.hidden&&!t.record?.picker?.open;x=Z,E&&G(!0),o.hidden=!x,_=null,v=null}),i.oncontextmenu=Z=>Z.preventDefault(),i.onpointerdown=Z=>{let E=g&&Z.pointerType==="mouse"&&Z.button===0;!r.hidden&&(G(!1),!E)||(i.focus(),we(),Z.pointerType==="touch"?(i.setPointerCapture(Z.pointerId),d.set(Z.pointerId,new Be(Z.clientX,Z.clientY)),v=d.size===1?{x:Z.clientX,y:Z.clientY,t:w}:null,d.size===2&&(y=[...d.values()][0].distanceTo([...d.values()][1]))):x?ve(void 0,void 0,Z.button):(E||!ve(Z.clientX,Z.clientY,Z.button))&&(i.setPointerCapture(Z.pointerId),_=Z.pointerId,Z.button===0&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})))};let ke=new pt,q=new pt;function He(Z){if(we(),t.physics.holding()){t.physics.adjust(Z);return}h(s.position,s.getWorldDirection(ke).multiplyScalar(fh(Z,-.48,.48)))}i.onpointermove=Z=>{if(x){Ee(Z.movementX,Z.movementY,.00245);return}let E=d.get(Z.pointerId);if(E){let M=Z.clientX,H=Z.clientY,ee=M-E.x,ue=H-E.y;if(E.set(M,H),v&&Math.hypot(M-v.x,H-v.y)>7&&(v=null),d.size===1&&Ee(ee,ue,.0044),d.size===2){let[re,O]=d.values(),z=re.distanceTo(O);He((z-y)*.013),y=z}}else if(_===Z.pointerId)Ee(Z.movementX,Z.movementY,.0035);else if(Z.pointerType!=="touch"){let M=g?null:oe(Z.clientX,Z.clientY);i.style.cursor=de(M)?/^(pillow|kettlebell|loose):/.test(M.id)?"grab":"pointer":""}},i.onpointerup=i.onpointercancel=Z=>{d.delete(Z.pointerId),_=null,Z.type==="pointerup"&&v&&w-v.t<.42&&ve(Z.clientX,Z.clientY),v=null};let ce=t.screens.sites;function de(Z){return Z?(t.monitors&&Zp.has(Z.id)&&Z.uv?ce.link(Z.id,Z.uv):null)??!0:!1}i.addEventListener("wheel",Z=>{if(Z.preventDefault(),t.monitors&&!t.physics.holding()){let E=x?oe():oe(Z.clientX,Z.clientY),M=Z.deltaMode===1?16:Z.deltaMode===2?innerHeight:1;if(E&&Zp.has(E.id)&&E.uv&&ce.scroll(E.id,E.uv,Z.deltaX*M,Z.deltaY*M))return}He(-Z.deltaY*.003)},{passive:!1});for(let Z of document.querySelectorAll("[data-move]"))Z.onpointerdown=E=>{we(),Z.setPointerCapture(E.pointerId),p=Number(Z.dataset.move)},Z.onlostpointercapture=Z.onpointerup=Z.onpointercancel=()=>p=0;window.addEventListener("keydown",Z=>{if(Z.altKey||Z.metaKey||Z.ctrlKey&&Z.key!=="Control")return;let E=Z.key.toLowerCase();if(E==="escape"){document.pointerLockElement===i?G(!0):G(r.hidden);return}E===" "&&Z.target.tagName==="BUTTON"||((E===" "||E.startsWith("arrow"))&&Z.preventDefault(),u.add(E),!Z.repeat&&(E==="m"?J(t.audio.toggle()):E==="l"?_e("master"):E==="r"&&_e("reset")))}),window.onkeyup=Z=>u.delete(Z.key.toLowerCase()),window.onblur=()=>{u.clear(),p=0,_=null,d.clear(),v=null};let ge=(Z,E)=>+(u.has(Z)||u.has(E)),Le=0;function le(Z,E){w=E;let M=ge("d","arrowright")-ge("a","arrowleft"),H=ge("w","arrowup")-ge("s","arrowdown")+p,ee=ge("e"," ")-ge("q","control");if((M||H||ee)&&we(),m){m.t=Math.min(1,m.t+Z/m.duration);let ue=m.t*m.t*(3-2*m.t);m.path.getPointAt(ue,s.position),s.quaternion.slerpQuaternions(m.from,m.end,ue),m.t===1&&we()}else{let ue=s.rotation;ue.x=dh(ue.x,f.x,19,Z),ue.y=dh(ue.y,f.y,19,Z),ue.z=dh(ue.z,-M*.034,9,Z),s.getWorldDirection(ke),q.set(M*Math.cos(ue.y),ee,-M*Math.sin(ue.y)).addScaledVector(ke,H),q.normalize().multiplyScalar(u.has("shift")?5.1:2.3),l.lerp(q,1-Math.exp(-Z*9)),l.lengthSq()>1e-6&&h(s.position,q.copy(l).multiplyScalar(Z))}x&&E>Le&&(Le=E+.08,o.classList.toggle("hot",de(oe()))),t.update(Z,E,l)}return{update:le,fly:Ie,pick:oe,vel:l}}var $i=s=>document.querySelector(s),ph=$i("#view"),Do=matchMedia("(pointer:coarse)").matches||innerWidth<760,Li=new Sc({canvas:ph,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Ps=new dn;Ps.background=new Re("#a3caed");var En=new yt(65,1,.032,60);En.rotation.order="YXZ";var mh=Math.min(devicePixelRatio,Do?1.6:1.5),Uo=mh,Ki=0,Is=0;function xh(){Li.setPixelRatio(Uo),Li.setSize(innerWidth,innerHeight,!1),En.aspect=innerWidth/innerHeight,En.fov=En.aspect<.8?78:65,En.updateProjectionMatrix()}xh();addEventListener("resize",xh);async function b_(){let s=await Ud(Ps,c=>$i("progress").value=c),e=jp(s,Ps,En,Do);Fd(Ps,En,s);let t=Ed(Li,s,Do),n=Nd(Li,Ps,En,s.u,Do),i=Kp(En,s,e,Do);location.hostname==="127.0.0.1"&&(window.preview={scene:Ps,camera:En,model:s,sim:e,flight:i,pose:(c,l)=>i.fly(c,l,!0),renderer:Li});let r=0,o=0,a=0;$i("progress").value=.91,Li.setAnimationLoop(c=>{let l=c/1e3,h=r?l-r:1/60,u=Math.min(.055,h);if(r=l,i.update(u,l),t(l),e.screens.draw(Li,En,l),n(l,e),e.screens.sites.render(En,e.monitors,()=>Li.render(Ps,En)),e.record.overlay(Li),$i("#load")&&$i("#load").remove(),h>.4){a=o=0;return}if(a+=h,o++,a>=.7){$i("#stats").textContent=Math.round(o/a)+" fps \xB7 webgl2 \xB7 "+ph.width+"\xD7"+ph.height;let d=o/a;Ki=d<46?Ki+1:0,Is=d>57?Is+1:0;let f=e.mirrors;Ki>=2&&f.quality>.5?(f.quality-=.25,Ki=Is=0):Ki>=2&&Uo>.8||Is>=10&&Uo<mh?(Uo=ot.clamp(Uo+(Ki?-.2:.1),.8,mh),xh(),Ki=Is=0):Is>=10&&f.quality<1&&(f.quality+=.25,Ki=Is=0),a=0,o=0}})}b_().catch(s=>{console.error(s),$i("#load").textContent="could not load apartment \u2014 tap to retry",$i("#load").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
