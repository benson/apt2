var uf=0,Ul=1,hf=2;var Nl=1,ff=2,ri=3,Hn=0,sn=1,At=2,Ln=0,rs=1,ms=2,Fl=3,Ol=4,Ca=5,ki=100,df=101,pf=102,mf=103,Ra=104,xf=200,fo=201,gf=202,vf=203,ha=204,fa=205,yf=206,_f=207,bf=208,Mf=209,Sf=210,wf=211,Tf=212,Af=213,Ef=214,Ia=0,Pa=1,La=2,os=3,Da=4,Ua=5,Na=6,Fa=7,po=0,Cf=1,Rf=2,Ai=0,If=1,Pf=2,Lf=3,Df=4,Uf=5,Nf=6,Ff=7,Ml="attached",Of="detached",Bl=300,xs=301,gs=302,Oa=303,Ba=304,mo=306,$n=1e3,In=1001,Zs=1002,Ft=1003,za=1004;var vs=1005;var wt=1006,ar=1007;var rn=1008;var Xn=1009,zl=1010,kl=1011,cr=1012,ka=1013,Yi=1014,gn=1015,qn=1016,Va=1017,Ga=1018,lr=1020,Vl=35902,Gl=35899,Hl=1021,Wl=1022,on=1023,js=1026,ur=1027,hr=1028,Ha=1029,Wa=1030,Xa=1031;var qa=1033,xo=33776,go=33777,vo=33778,yo=33779,Ya=35840,Za=35841,ja=35842,Ka=35843,$a=36196,Ja=37492,Qa=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,cc=37816,lc=37817,uc=37818,hc=37819,fc=37820,dc=37821,pc=36492,mc=36494,xc=36495,gc=36283,vc=36284,yc=36285,_c=36286;var as=2300,cs=2301,ua=2302,Sl=2400,wl=2401,Tl=2402,Bf=2500;var Xl=0,_o=1,fr=2,zf=3200,kf=3201;var bo=0,Vf=1,Ei="",mt="srgb",Ot="srgb-linear",zr="linear",xt="srgb";var ss=7680;var Al=519,Gf=512,Hf=513,Wf=514,ql=515,Xf=516,qf=517,Yf=518,Zf=519,da=35044,Bt=35048;var Yl="300 es",Vn=2e3,kr=2001;function Zl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jf(){let s=Ks("canvas");return s.style.display="block",s}var Th={},$s=null;function Vr(...s){let e="THREE."+s.shift();$s?$s("log",e,...s):console.log(e,...s)}function Ve(...s){let e="THREE."+s.shift();$s?$s("warn",e,...s):console.warn(e,...s)}function it(...s){let e="THREE."+s.shift();$s?$s("error",e,...s):console.error(e,...s)}function Js(...s){let e=s.join(" ");e in Th||(Th[e]=!0,Ve(...s))}function Kf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,Or=Math.PI/180,ls=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function tt(s,e,t){return Math.max(e,Math.min(t,s))}function jl(s,e){return(s%e+e)%e}function sm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rm(s,e,t){return s!==e?(t-s)/(e-s):0}function Br(s,e,t){return(1-t)*s+t*e}function om(s,e,t,n){return Br(s,e,1-Math.exp(-t*n))}function am(s,e=1){return e-Math.abs(jl(s,e*2)-e)}function cm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function um(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hm(s,e){return s+Math.random()*(e-s)}function fm(s){return s*(.5-Math.random())}function dm(s){s!==void 0&&(Ah=s);let e=Ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(s){return s*Or}function mm(s){return s*ls}function xm(s){return(s&s-1)===0&&s!==0}function gm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ym(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*x,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*x,a*l);break;case"ZYZ":s.set(c*x,c*f,a*h,a*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var lt={DEG2RAD:Or,RAD2DEG:ls,generateUUID:Gn,clamp:tt,euclideanModulo:jl,mapLinear:sm,inverseLerp:rm,lerp:Br,damp:om,pingpong:am,smoothstep:cm,smootherstep:lm,randInt:um,randFloat:hm,randFloatSpread:fm,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:xm,ceilPowerOfTwo:gm,floorPowerOfTwo:vm,setQuaternionFromProperEuler:ym,normalize:Je,denormalize:tn},ke=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=c*d+l*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);p=Math.sin(p*_)/v,a=Math.sin(a*_)/v,c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new B,Eh=new ft,Qe=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],_=i[1],v=i[4],y=i[7],w=i[2],S=i[5],T=i[8];return r[0]=o*g+a*_+c*w,r[3]=o*m+a*v+c*S,r[6]=o*p+a*y+c*T,r[1]=l*g+h*_+u*w,r[4]=l*m+h*v+u*S,r[7]=l*p+h*y+u*T,r[2]=d*g+f*_+x*w,r[5]=d*m+f*v+x*S,r[8]=d*p+f*y+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Qe,Ch=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let s={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ot]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),s}var ct=_m();function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ds,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Ks("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bm=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Zc(i[o].image)):r.push(Zc(i[o]))}else r=Zc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Mm=0,jc=new B,Tt=class s extends vi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=In,i=In,r=wt,o=rn,a=on,c=Xn,l=s.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Gn(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Bl;Tt.DEFAULT_ANISOTROPY=1;var Ye=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,w=(p+1)/2,S=(h+d)/4,T=(u+g)/4,C=(x+m)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=T/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Tt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var er=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),zo.subVectors(this.max,Rr),Us.subVectors(e.a,Rr),Ns.subVectors(e.b,Rr),Fs.subVectors(e.c,Rr),Di.subVectors(Ns,Us),Ui.subVectors(Fs,Ns),es.subVectors(Us,Fs);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!Kc(t,Us,Ns,Fs,zo)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,Us,Ns,Fs,zo))?!1:(ko.crossVectors(Di,Ui),t=[ko.x,ko.y,ko.z],Kc(t,Us,Ns,Fs,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new B,new B,new B,new B,new B,new B,new B,new B],Bn=new B,Bo=new $e,Us=new B,Ns=new B,Fs=new B,Di=new B,Ui=new B,es=new B,Rr=new B,zo=new B,ko=new B,ts=new B;function Kc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ts.fromArray(s,r);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sm=new $e,Ir=new B,$c=new B,ut=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add($c)),this.expandByPoint(Ir.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new B,Jc=new B,Vo=new B,Ni=new B,Qc=new B,Go=new B,el=new B,Wn=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Jc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=Ni.dot(this.direction),c=-Ni.dot(Vo),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jc).addScaledVector(Vo,d),f}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){Qc.subVectors(t,e),Go.subVectors(n,e),el.crossVectors(Qc,Go);let o=this.direction.dot(el),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let c=a*this.direction.dot(Go.crossVectors(Ni,Go));if(c<0)return null;let l=a*this.direction.dot(Qc.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(el);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Tm)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(n,bn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(n,bn)),Fi.normalize(),Ho.crossVectors(bn,Fi),i[0]=Fi.x,i[4]=Ho.x,i[8]=bn.x,i[1]=Fi.y,i[5]=Ho.y,i[9]=bn.y,i[2]=Fi.z,i[6]=Ho.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],_=n[3],v=n[7],y=n[11],w=n[15],S=i[0],T=i[4],C=i[8],A=i[12],M=i[1],I=i[5],F=i[9],O=i[13],G=i[2],H=i[6],R=i[10],q=i[14],U=i[3],N=i[7],z=i[11],J=i[15];return r[0]=o*S+a*M+c*G+l*U,r[4]=o*T+a*I+c*H+l*N,r[8]=o*C+a*F+c*R+l*z,r[12]=o*A+a*O+c*q+l*J,r[1]=h*S+u*M+d*G+f*U,r[5]=h*T+u*I+d*H+f*N,r[9]=h*C+u*F+d*R+f*z,r[13]=h*A+u*O+d*q+f*J,r[2]=x*S+g*M+m*G+p*U,r[6]=x*T+g*I+m*H+p*N,r[10]=x*C+g*F+m*R+p*z,r[14]=x*A+g*O+m*q+p*J,r[3]=_*S+v*M+y*G+w*U,r[7]=_*T+v*I+y*H+w*N,r[11]=_*C+v*F+y*R+w*z,r[15]=_*A+v*O+y*q+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+g*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],_=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,v=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,y=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,w=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,S=t*_+n*v+i*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=_*T,e[1]=(g*d*r-u*m*r-g*i*f+n*m*f+u*i*p-n*d*p)*T,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*T,e[4]=v*T,e[5]=(h*m*r-x*d*r+x*i*f-t*m*f-h*i*p+t*d*p)*T,e[6]=(x*c*r-o*m*r-x*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*T,e[8]=y*T,e[9]=(x*u*r-h*g*r-x*n*f+t*g*f+h*n*p-t*u*p)*T,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*T,e[12]=w*T,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*m+t*u*m)*T,e[14]=(x*a*i-o*g*i-x*n*c+t*g*c+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,m=o*u,p=a*u,_=c*l,v=c*h,y=c*u,w=n.x,S=n.y,T=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+y)*w,i[2]=(x-v)*w,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+p))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(x+v)*T,i[9]=(m-_)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),a=Os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Vn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Vn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===kr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new B,zn=new Pe,wm=new B(0,0,0),Tm=new B(1,1,1),Fi=new B,Ho=new B,bn=new B,Ih=new Pe,Ph=new ft,Ht=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Am=0,Lh=new B,Bs=new ft,fi=new Pe,Wo=new B,Pr=new B,Em=new B,Cm=new ft,Dh=new B(1,0,0),Uh=new B(0,1,0),Nh=new B(0,0,1),Fh={type:"added"},Rm={type:"removed"},zs={type:"childadded",child:null},tl={type:"childremoved",child:null},ht=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new Ht,n=new ft,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Qe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Pr,Wo,this.up):fi.lookAt(Wo,Pr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(fi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),zs.child=e,this.dispatchEvent(zs),zs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ht.DEFAULT_UP=new B(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new B,di=new B,nl=new B,pi=new B,ks=new B,Vs=new B,Oh=new B,il=new B,sl=new B,rl=new B,ol=new Ye,al=new Ye,cl=new Ye,zi=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){kn.subVectors(i,t),di.subVectors(n,t),nl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(di),c=kn.dot(nl),l=di.dot(di),h=di.dot(nl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ol.setScalar(0),al.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),cl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(cl,r.z),o}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),di.subVectors(e,t),kn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),kn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ks.subVectors(i,n),Vs.subVectors(r,n),il.subVectors(e,n);let c=ks.dot(il),l=Vs.dot(il);if(c<=0&&l<=0)return t.copy(n);sl.subVectors(e,i);let h=ks.dot(sl),u=Vs.dot(sl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ks,o);rl.subVectors(e,r);let f=ks.dot(rl),x=Vs.dot(rl);if(x>=0&&f<=x)return t.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Vs,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Oh.subVectors(r,i),a=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(Oh,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function ll(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=jl(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ll(o,r,e+1/3),this.g=ll(o,r,e),this.b=ll(o,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=$f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ct.workingToColorSpace(jt.copy(this),e),Math.round(tt(jt.r*255,0,255))*65536+Math.round(tt(jt.g*255,0,255))*256+Math.round(tt(jt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=mt){ct.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Xo);let n=Br(Oi.h,Xo.h,t),i=Br(Oi.s,Xo.s,t),r=Br(Oi.l,Xo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ee;Ee.NAMES=$f;var Im=0,Kt=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=rs,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=fa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xi=Pm();function Pm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Mn(s){Math.abs(s)>65504&&Ve("DataUtils.toHalfFloat(): Value out of range."),s=tt(s,-65504,65504),xi.floatView[0]=s;let e=xi.uint32View[0],t=e>>23&511;return xi.baseTable[t]+((e&8388607)>>xi.shiftTable[t])}function qo(s){let e=s>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[e]+(s&1023)]+xi.exponentTable[e],xi.floatView[0]}var Nt=new B,Yo=new ke,Lm=0,We=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==da&&(e.usage=this.usage),e}};var Hr=class extends We{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends We{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Xr=class extends We{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=qo(this.array[e*this.itemSize]);return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=Mn(t),this}getY(e){let t=qo(this.array[e*this.itemSize+1]);return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=Mn(t),this}getZ(e){let t=qo(this.array[e*this.itemSize+2]);return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=Mn(t),this}getW(e){let t=qo(this.array[e*this.itemSize+3]);return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=Mn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this.array[e+2]=Mn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this.array[e+2]=Mn(i),this.array[e+3]=Mn(r),this}},Dt=class extends We{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,Rn=new Pe,ul=new ht,Gs=new B,Sn=new $e,Lr=new $e,Vt=new B,rt=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zl(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Sn.min,Lr.min),Sn.expandByPoint(Vt),Vt.addVectors(Sn.max,Lr.max),Sn.expandByPoint(Vt)):(Sn.expandByPoint(Lr.min),Sn.expandByPoint(Lr.max))}Sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vt.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(e,l),Vt.add(Gs)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;let l=new B,h=new B,u=new B,d=new ke,f=new ke,x=new ke,g=new B,m=new B;function p(C,A,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),a[C].add(g),a[A].add(g),a[M].add(g),c[C].add(m),c[A].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let M=_[C],I=M.start,F=M.count;for(let O=I,G=I+F;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new B,y=new B,w=new B,S=new B;function T(C){w.fromBufferAttribute(i,C),S.copy(w);let A=a[C];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),y.crossVectors(S,A);let I=y.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,A=_.length;C<A;++C){let M=_[C],I=M.start,F=M.count;for(let O=I,G=I+F;O<G;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new We(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new Pe,ns=new Wn,Zo=new ut,zh=new B,jo=new B,Ko=new B,$o=new B,hl=new B,Jo=new B,kh=new B,Qo=new B,Ze=class extends ht{constructor(e=new rt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hl.fromBufferAttribute(u,e),o?Jo.addScaledVector(hl,h):Jo.addScaledVector(hl.sub(t),h))}t.add(Jo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Zo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Zo,zh)===null||ns.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);i=ea(this,p,e,n,l,h,u,S,T,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=ea(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let S=y,T=y+1,C=y+2;i=ea(this,p,e,n,l,h,u,S,T,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let _=m,v=m+1,y=m+2;i=ea(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Um(s,e,t,n,i,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Hn,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Qo);return l<t.near||l>t.far?null:{distance:l,point:Qo.clone(),object:s}}function ea(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,jo),s.getVertexPosition(c,Ko),s.getVertexPosition(l,$o);let h=Um(s,e,t,n,jo,Ko,$o,kh);if(h){let u=new B;zi.getBarycoord(kh,jo,Ko,$o,u),i&&(h.uv=zi.getInterpolatedAttribute(i,a,c,l,u,new ke)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,u,new ke)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};zi.getNormal(jo,Ko,$o,d.normal),h.face=d,h.barycoord=u}return h}var Jn=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function x(g,m,p,_,v,y,w,S,T,C,A){let M=y/T,I=w/C,F=y/2,O=w/2,G=S/2,H=T+1,R=C+1,q=0,U=0,N=new B;for(let z=0;z<R;z++){let J=z*I-O;for(let k=0;k<H;k++){let ee=k*M-F;N[g]=ee*_,N[m]=J*v,N[p]=G,l.push(N.x,N.y,N.z),N[g]=0,N[m]=0,N[p]=S>0?1:-1,h.push(N.x,N.y,N.z),u.push(k/T),u.push(1-z/C),q+=1}}for(let z=0;z<C;z++)for(let J=0;J<T;J++){let k=d+J+H*z,ee=d+J+H*(z+1),te=d+(J+1)+H*(z+1),re=d+(J+1)+H*z;c.push(k,ee,re),c.push(ee,te,re),U+=6}a.addGroup(f,U,A),f+=U,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=ys(s[t]);for(let i in n)e[i]=n[i]}return e}function Nm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Kl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var dr={clone:ys,merge:$t},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new B,Vh=new ke,Gh=new ke,yt=class extends qr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Gh),t.subVectors(Gh,Vh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Ws=1,nr=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Hs,Ws,e,t);i.layers=this.layers,this.add(i);let r=new yt(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let o=new yt(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new yt(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new yt(Hs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new yt(Hs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Yr=class extends Tt{constructor(e=[],t=xs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ln});r.uniforms.tEquirect.value=t;let o=new Ze(i,r),a=t.minFilter;return t.minFilter===rn&&(t.minFilter=wt),new nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ut=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var dn=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new B,Gi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new We(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Hh=new B,Wh=new Ye,Xh=new Ye,zm=new B,qh=new Pe,ta=new B,fl=new ut,Yh=new Pe,dl=new Wn,Zr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ml,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $e),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ut),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(i),e.ray.intersectsSphere(fl)!==!1&&(Yh.copy(i).invert(),dl.copy(e.ray).applyMatrix4(Yh),!(this.boundingBox!==null&&dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ml?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Of?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Wh.fromBufferAttribute(i.attributes.skinIndex,e),Xh.fromBufferAttribute(i.attributes.skinWeight,e),Hh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Xh.getComponent(r);if(o!==0){let a=Wh.getComponent(r);qh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(zm.copy(Hh).applyMatrix4(qh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},rr=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends Tt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Ft,h=Ft,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zh=new Pe,km=new Pe,jr=class s{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:km;Zh.multiplyMatrices(a,t[r]),Zh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hi(t,e,e,on,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new rr),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Wi=class extends We{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new Pe,jh=new Pe,na=[],Kh=new $e,Vm=new Pe,Dr=new Ze,Ur=new ut,pn=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $e),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Kh.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ut),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Ur.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xs),jh.multiplyMatrices(n,Xs),Dr.matrixWorld=jh,Dr.raycast(e,na);for(let o=0,a=na.length;o<a;o++){let c=na[o];c.instanceId=r,c.object=this,t.push(c)}na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,hr,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new B,Gm=new B,Hm=new Qe,fn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pl.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),i=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new ut,Wm=new ke(.5,.5),ia=new B,Qn=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(i[0].setComponents(l-o,f-h,p-x,w-_).normalize(),i[1].setComponents(l+o,f+h,p+x,w+_).normalize(),i[2].setComponents(l+a,f+u,p+g,w+v).normalize(),i[3].setComponents(l-a,f-u,p-g,w-v).normalize(),n)i[4].setComponents(c,d,m,y).normalize(),i[5].setComponents(l-c,f-d,p-m,w-y).normalize();else if(i[4].setComponents(l-c,f-d,p-m,w-y).normalize(),t===Vn)i[5].setComponents(l+c,f+d,p+m,w+y).normalize();else if(t===kr)i[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Wm.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ia.x=i.normal.x>0?e.max.x:e.min.x,ia.y=i.normal.y>0?e.max.y:e.min.y,ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ei=class extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xa=new B,ga=new B,$h=new Pe,Nr=new Wn,sa=new ut,ml=new B,Jh=new B,us=class extends ht{constructor(e=new rt,t=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)xa.fromBufferAttribute(t,i-1),ga.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xa.distanceTo(ga);e.setAttribute("lineDistance",new Dt(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(i),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;$h.copy(i).invert(),Nr.copy(e.ray).applyMatrix4($h);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=h.getX(g),_=h.getX(g+1),v=ra(this,e,Nr,c,p,_,g);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=ra(this,e,Nr,c,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=ra(this,e,Nr,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=ra(this,e,Nr,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ra(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(xa.fromBufferAttribute(a,i),ga.fromBufferAttribute(a,r),t.distanceSqToSegment(xa,ga,ml,Jh)>n)return;ml.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ml);if(!(l<e.near||l>e.far))return{distance:l,point:Jh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Qh=new B,ef=new B,yi=class extends us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qh.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qh.distanceTo(ef);e.setAttribute("lineDistance",new Dt(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kr=class extends us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xi=class extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new Pe,El=new Wn,oa=new ut,aa=new B,wn=class extends ht{constructor(e=new rt,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;tf.copy(i).invert(),El.copy(e.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let m=l.getX(x);aa.fromBufferAttribute(u,m),nf(aa,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)aa.fromBufferAttribute(u,x),nf(aa,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(s,e,t,n,i,r,o){let a=El.distanceSqToPoint(s);if(a<t){let c=new B;El.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends Tt{constructor(e,t,n,i,r=wt,o=wt,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Jr=class extends Tt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ft,this.minFilter=Ft,this.generateMipmaps=!1,this.needsUpdate=!0}};var hs=class extends Tt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends Tt{constructor(e,t,n=Yi,i,r,o,a=Ft,c=Ft,l,h=js,u=1){if(h!==js&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Tn=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function _(){let y=new B,w=new B,S=0,T=(t-e)/n;for(let C=0;C<=r;C++){let A=[],M=C/r,I=M*(t-e)+e;for(let F=0;F<=i;F++){let O=F/i,G=O*c+a,H=Math.sin(G),R=Math.cos(G);w.x=I*H,w.y=-M*n+m,w.z=I*R,u.push(w.x,w.y,w.z),y.set(H,T,R).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-M),A.push(x++)}g.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){let M=g[A][C],I=g[A+1][C],F=g[A+1][C+1],O=g[A][C+1];(e>0||A!==0)&&(h.push(M,I,O),S+=3),(t>0||A!==r-1)&&(h.push(I,F,O),S+=3)}l.addGroup(p,S,0),p+=S}function v(y){let w=x,S=new ke,T=new B,C=0,A=y===!0?e:t,M=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),x++;let I=x;for(let F=0;F<=i;F++){let G=F/i*c+a,H=Math.cos(G),R=Math.sin(G);T.x=A*R,T.y=m*M,T.z=A*H,u.push(T.x,T.y,T.z),d.push(0,M,0),S.x=H*.5+.5,S.y=R*.5*M+.5,f.push(S.x,S.y),x++}for(let F=0;F<i;F++){let O=w+F,G=I+F;y===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var va=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ke:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,i=[],r=[],o=[],a=new B,c=new Pe;for(let f=0;f<=e;f++){let x=f/e;i[f]=this.getTangentAt(x,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(tt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],f*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function $l(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ca=new B,xl=new $l,gl=new $l,vl=new $l,to=class extends va{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ca.subVectors(i[0],i[1]).add(i[0]),l=ca);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ca.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),xl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),gl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),vl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),gl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),vl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(xl.calc(c),gl.calc(c),vl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var nn=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;x.push(y,-_,0),g.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),w=_+1+l*(p+1),S=_+1+l*p;f.push(v,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},no=class s extends rt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new B,x=new ke;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let p=0;p<n;p++){let _=p+m,v=_,y=_+n+1,w=_+n+2,S=_+1;a.push(v,y,S),a.push(y,w,S)}}this.setIndex(a),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _i=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,d=new B,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(S+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let v=h[p][_+1],y=h[p][_],w=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,S),(p!==n-1||c<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rt=class extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},io=class extends Kt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var so=class extends Kt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_a=class extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Jf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=e,a=2*t-n;break;case Tl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=e,c=2*n-t;break;case Tl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,y=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[l+w]+v*o[c+w]+y*o[u+w];return r}},Ma=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Sa=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){it("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Xm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=cs;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=as;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ro.prototype.ValueTypeName="color";var ti=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ti.prototype.ValueTypeName="number";var wa=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},ni=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends xn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=as;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ii.prototype.ValueTypeName="vector";var oo=class{constructor(e="",t=-1,n=[],i=Bf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Zm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=qm(c);c=sf(c,1,h),l=sf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ti(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Ve("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return it("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];Jf(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let _=0;_!==d[x].morphTargets.length;++_){let v=d[x];m.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new ti(".morphTargetInfluence["+g+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(ii,f+".position",d,"pos",i),n(ni,f+".quaternion",d,"rot",i),n(ii,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ym(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ti;case"vector":case"vector2":case"vector3":case"vector4":return ii;case"color":return ro;case"quaternion":return ni;case"bool":case"boolean":return Mi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Zm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ym(s.type);if(s.times===void 0){let t=[],n=[];Jf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ta=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Ta,si=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},Cl=class extends Error{constructor(e,t){super(e),this.response=t}},or=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=mi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{g+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let S=0,T=h.length;S<T;S++){let C=h[S];C.onProgress&&C.onProgress(w)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Cl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Kn.add(`file:${e}`,l);let h=mi[e];delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=new WeakMap,Aa=class extends si{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=qs.get(o);u===void 0&&(u=[],qs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ks("img");function c(){h(),t&&t(this);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Kn.remove(`image:${e}`);let d=qs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var fs=class extends si{constructor(e){super(e)}load(e,t,n,i){let r=new Tt,o=new Aa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qi=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ds=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yl=new Pe,rf=new B,of=new B,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rl=class extends ao{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ls*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},co=class extends qi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},af=new Pe,Fr=new B,_l=new B,Il=class extends ao{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fr),_l.copy(n.position),_l.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_l),n.updateMatrixWorld(),i.makeTranslation(-Fr.x,-Fr.y,-Fr.z),af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af,n.coordinateSystem,n.reversedDepth)}},lo=class extends qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends qr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends ao{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pn=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uo=class extends qi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bl=new WeakMap,ho=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(bl.has(o)===!0)i&&i(bl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Kn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),bl.set(c,l),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ea=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jl="\\[\\]\\.:\\/",jm=new RegExp("["+Jl+"]","g"),Ql="[^"+Jl+"]",Km="[^"+Jl.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Jm=/(WCOD+)?/.source.replace("WCOD",Km),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),t0=new RegExp("^"+$m+Jm+Qm+e0+"$"),n0=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Ll;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var cf=new Pe,ps=class{constructor(e,t,n=0,i=1/0){this.ray=new Wn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(lf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Dl(e[i],this,n,t);return n.sort(lf),n}};function lf(s,e){return s.distance-e.distance}function Dl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Dl(r[o],e,t,!0)}}function eu(s,e,t,n){let i=i0(n);switch(t){case Hl:return s*e;case hr:return s*e/i.components*i.byteLength;case Ha:return s*e/i.components*i.byteLength;case Wa:return s*e*2/i.components*i.byteLength;case Xa:return s*e*2/i.components*i.byteLength;case Wl:return s*e*3/i.components*i.byteLength;case on:return s*e*4/i.components*i.byteLength;case qa:return s*e*4/i.components*i.byteLength;case xo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vo:case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ka:return Math.max(s,16)*Math.max(e,8)/4;case Ya:case ja:return Math.max(s,8)*Math.max(e,8)/2;case $a:case Ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gc:case vc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case yc:case _c:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(s){switch(s){case Xn:case zl:return{byteLength:1,components:1};case cr:case kl:case qn:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Yi:case ka:case gn:return{byteLength:4,components:1};case Vl:case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Md(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function r0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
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
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,jx=`float specularStrength;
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
}`,nt={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:c0,alphamap_pars_fragment:l0,alphatest_fragment:u0,alphatest_pars_fragment:h0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:x0,beginnormal_vertex:g0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:C0,common:R0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:N0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:k0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:J0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:K0,lights_pars_begin:$0,lights_toon_fragment:Q0,lights_toon_pars_fragment:ex,lights_phong_fragment:tx,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:hx,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:gx,morphinstance_vertex:vx,morphcolor_vertex:yx,morphnormal_vertex:_x,morphtarget_pars_vertex:bx,morphtarget_vertex:Mx,normal_fragment_begin:Sx,normal_fragment_maps:wx,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Ex,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Ux,premultiplied_alpha_fragment:Nx,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:jx,specularmap_pars_fragment:Kx,tonemapping_fragment:$x,tonemapping_pars_fragment:Jx,transmission_fragment:Qx,transmission_pars_fragment:eg,uv_pars_fragment:tg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:og,backgroundCube_vert:ag,backgroundCube_frag:cg,cube_vert:lg,cube_frag:ug,depth_vert:hg,depth_frag:fg,distanceRGBA_vert:dg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:xg,linedashed_vert:gg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:bg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Eg,meshphong_frag:Cg,meshphysical_vert:Rg,meshphysical_frag:Ig,meshtoon_vert:Pg,meshtoon_frag:Lg,points_vert:Dg,points_frag:Ug,shadow_vert:Ng,shadow_frag:Fg,sprite_vert:Og,sprite_frag:Bg},Re={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},oi={basic:{uniforms:$t([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:$t([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:$t([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:$t([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:$t([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:$t([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:$t([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:$t([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:$t([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:$t([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:$t([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:$t([Re.common,Re.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:$t([Re.lights,Re.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};oi.physical={uniforms:$t([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var bc={r:0,b:0,g:0},_s=new Ht,zg=new Pe;function kg(s,e,t,n,i,r,o){let a=new Ee(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function g(v){let y=!1,w=x(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let w=x(y);w&&(w.isCubeTexture||w.mapping===mo)?(h===void 0&&(h=new Ze(new Jn(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:ys(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_s.copy(y.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(_s)),h.material.toneMapped=ct.getTransfer(w.colorSpace)!==xt,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ze(new nn(2,2),new st({name:"BackgroundMaterial",uniforms:ys(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(w.colorSpace)!==xt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(bc,Kl(s)),n.buffers.color.setClear(bc.r,bc.g,bc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:m,dispose:_}}function Vg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,I,F,O,G){let H=!1,R=u(O,F,I);r!==R&&(r=R,l(r.object)),H=f(M,O,F,G),H&&x(M,O,F,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(M,I,F,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,F){let O=F.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let H=G[I.id];H===void 0&&(H={},G[I.id]=H);let R=H[O];return R===void 0&&(R=d(c()),H[O]=R),R}function d(M){let I=[],F=[],O=[];for(let G=0;G<t;G++)I[G]=0,F[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,I,F,O){let G=r.attributes,H=I.attributes,R=0,q=F.getAttributes();for(let U in q)if(q[U].location>=0){let z=G[U],J=H[U];if(J===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),z===void 0||z.attribute!==J||J&&z.data!==J.data)return!0;R++}return r.attributesNum!==R||r.index!==O}function x(M,I,F,O){let G={},H=I.attributes,R=0,q=F.getAttributes();for(let U in q)if(q[U].location>=0){let z=H[U];z===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(z=M.instanceColor));let J={};J.attribute=z,z&&z.data&&(J.data=z.data),G[U]=J,R++}r.attributes=G,r.attributesNum=R,r.index=O}function g(){let M=r.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let F=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;F[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),G[M]!==I&&(s.vertexAttribDivisor(M,I),G[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==M[F]&&(s.disableVertexAttribArray(F),I[F]=0)}function v(M,I,F,O,G,H,R){R===!0?s.vertexAttribIPointer(M,I,F,G,H):s.vertexAttribPointer(M,I,F,O,G,H)}function y(M,I,F,O){g();let G=O.attributes,H=F.getAttributes(),R=I.defaultAttributeValues;for(let q in H){let U=H[q];if(U.location>=0){let N=G[q];if(N===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){let z=N.normalized,J=N.itemSize,k=e.get(N);if(k===void 0)continue;let ee=k.buffer,te=k.type,re=k.bytesPerElement,X=te===s.INT||te===s.UNSIGNED_INT||N.gpuType===ka;if(N.isInterleavedBufferAttribute){let Y=N.data,ne=Y.stride,_e=N.offset;if(Y.isInstancedInterleavedBuffer){for(let ge=0;ge<U.locationSize;ge++)p(U.location+ge,Y.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ge=0;ge<U.locationSize;ge++)m(U.location+ge);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ge=0;ge<U.locationSize;ge++)v(U.location+ge,J/U.locationSize,te,z,ne*re,(_e+J/U.locationSize*ge)*re,X)}else{if(N.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)p(U.location+Y,N.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Y=0;Y<U.locationSize;Y++)v(U.location+Y,J/U.locationSize,te,z,J*re,J/U.locationSize*Y*re,X)}}else if(R!==void 0){let z=R[q];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(U.location,z);break;case 3:s.vertexAttrib3fv(U.location,z);break;case 4:s.vertexAttrib4fv(U.location,z);break;default:s.vertexAttrib1fv(U.location,z)}}}}_()}function w(){C();for(let M in n){let I=n[M];for(let F in I){let O=I[F];for(let G in O)h(O[G].object),delete O[G];delete I[F]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let F in I){let O=I[F];for(let G in O)h(O[G].object),delete O[G];delete I[F]}delete n[M.id]}function T(M){for(let I in n){let F=n[I];if(F[M.id]===void 0)continue;let O=F[M.id];for(let G in O)h(O[G].object),delete O[G];delete F[M.id]}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Gg(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==on&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gn&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function Wg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(x,d,v,f);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Xg(s){let e=new WeakMap;function t(o,a){return a===Oa?o.mapping=xs:a===Ba&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===Ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ir(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zi=4,ed=[.125,.215,.35,.446,.526,.582],Ms=20,qg=256,Mo=new wi,td=new Ee,tu=null,nu=0,iu=0,su=!1,Yg=new B,Sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Yg}=r;tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tu,nu,iu),this._renderer.xr.enabled=su,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:qn,format:on,colorSpace:Ot,depthBuffer:!1},i=nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Kg(r,e,t),this._ggxMaterial=jg(r,e,t)}return i}_compileMaterial(e){let t=new Ze(new rt,e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,n,i,r){let c=new yt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(td),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new Jn,new Wt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,p=!0):(m.color.copy(td),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;pr(i,y*w,v>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===xs||e.mapping===gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Mo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-Zi?n-x+Zi:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,pr(r,m,p,3*g,2*g),i.setRenderTarget(r),i.render(a,Mo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,pr(e,m,p,3*g,2*g),i.setRenderTarget(e),i.render(a,Mo)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Ms;m>Ms&&Ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let p=[],_=0;for(let T=0;T<Ms;++T){let C=T/g,A=Math.exp(-C*C/2);p.push(A),T===0?_+=A:T<m&&(_+=2*A)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-Zi?i-v+Zi:0),S=4*(this._cubeSize-y);pr(t,w,S,3*y,2*y),c.setRenderTarget(t),c.render(u,Mo)}};function Zg(s){let e=[],t=[],n=[],i=s,r=s-Zi+1+ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Zi?c=ed[o-s+Zi-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,_=new Float32Array(g*x*f),v=new Float32Array(m*x*f),y=new Float32Array(p*x*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,C=S>2?0:-1,A=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(A,g*x*S),v.set(d,m*x*S);let M=[S,S,S,S,S,S];y.set(M,p*x*S)}let w=new rt;w.setAttribute("position",new We(_,g)),w.setAttribute("uv",new We(v,m)),w.setAttribute("faceIndex",new We(y,p)),n.push(new Ze(w,null)),i>Zi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function nd(s,e,t){let n=new Gt(s,e,t);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function jg(s,e,t){return new st({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Kg(s,e,t){let n=new Float32Array(Ms),i=new B(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function id(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function sd(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function $g(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===Ba,h=c===xs||c===gs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Sc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Js("WebGLRenderer: "+n+" extension not supported."),i}}}function Qg(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],S=_[v+1],T=_[v+2];d.push(w,S,S,T,T,w)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,S=v+1,T=v+2;d.push(w,S,S,T,T,w)}}else return;let m=new(Zl(d)?Wr:Hr)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ev(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,x){x!==0&&(s.drawElementsInstanced(n,f,r,d*o,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let _=0;_<x;_++)p+=f[_]*g[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nv(s,e,t){let n=new WeakMap,i=new Ye;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*u),T=new Gr(S,y,w,u);T.type=gn,T.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let I=m[M],F=p[M],O=_[M],G=y*w*4*M;for(let H=0;H<I.count;H++){let R=H*C;f===!0&&(i.fromBufferAttribute(I,H),S[G+R+0]=i.x,S[G+R+1]=i.y,S[G+R+2]=i.z,S[G+R+3]=0),x===!0&&(i.fromBufferAttribute(F,H),S[G+R+4]=i.x,S[G+R+5]=i.y,S[G+R+6]=i.z,S[G+R+7]=0),g===!0&&(i.fromBufferAttribute(O,H),S[G+R+8]=i.x,S[G+R+9]=i.y,S[G+R+10]=i.z,S[G+R+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new ke(y,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Sd=new Tt,rd=new Qr(1,1),wd=new Gr,Td=new er,Ad=new Yr,od=[],ad=[],cd=new Float32Array(16),ld=new Float32Array(9),ud=new Float32Array(4);function xr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=od[i];if(r===void 0&&(r=new Float32Array(i),od[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ac(s,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function cv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;ud.set(n),s.uniformMatrix2fv(this.addr,!1,ud),kt(t,n)}}function lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;ld.set(n),s.uniformMatrix3fv(this.addr,!1,ld),kt(t,n)}}function uv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;cd.set(n),s.uniformMatrix4fv(this.addr,!1,cd),kt(t,n)}}function hv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function mv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(rd.compareFunction=ql,r=rd):r=Sd,t.setTexture2D(e||r,i)}function _v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Td,i)}function bv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ad,i)}function Mv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wd,i)}function Sv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return cv;case 35675:return lv;case 35676:return uv;case 5124:case 35670:return hv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return xv;case 36295:return gv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Mv}}function wv(s,e){s.uniform1fv(this.addr,e)}function Tv(s,e){let t=xr(e,this.size,2);s.uniform2fv(this.addr,t)}function Av(s,e){let t=xr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ev(s,e){let t=xr(e,this.size,4);s.uniform4fv(this.addr,t)}function Cv(s,e){let t=xr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Rv(s,e){let t=xr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iv(s,e){let t=xr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Pv(s,e){s.uniform1iv(this.addr,e)}function Lv(s,e){s.uniform2iv(this.addr,e)}function Dv(s,e){s.uniform3iv(this.addr,e)}function Uv(s,e){s.uniform4iv(this.addr,e)}function Nv(s,e){s.uniform1uiv(this.addr,e)}function Fv(s,e){s.uniform2uiv(this.addr,e)}function Ov(s,e){s.uniform3uiv(this.addr,e)}function Bv(s,e){s.uniform4uiv(this.addr,e)}function zv(s,e,t){let n=this.cache,i=e.length,r=Ac(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Sd,r[o])}function kv(s,e,t){let n=this.cache,i=e.length,r=Ac(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Td,r[o])}function Vv(s,e,t){let n=this.cache,i=e.length,r=Ac(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ad,r[o])}function Gv(s,e,t){let n=this.cache,i=e.length,r=Ac(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||wd,r[o])}function Hv(s){switch(s){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Nv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sv(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function hd(s,e){s.seq.push(e),s.map[e.id]=e}function Wv(s,e,t){let n=s.name,i=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),o=ru.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){hd(t,l===void 0?new ou(a,s,e):new au(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new cu(a),hd(t,u)),t=u}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Wv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function fd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Xv=37297,qv=0;function Yv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dd=new Qe;function Zv(s){ct._getMatrix(dd,ct.workingColorSpace,s);let e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function pd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yv(s.getShaderSource(e),a)}else return r}function jv(s,e){let t=Zv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kv(s,e){let t;switch(e){case If:t="Linear";break;case Pf:t="Reinhard";break;case Lf:t="Cineon";break;case Df:t="ACESFilmic";break;case Nf:t="AgX";break;case Ff:t="Neutral";break;case Uf:t="Custom";break;default:Ve("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new B;function $v(){ct.getLuminanceCoefficients(Mc);let s=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Qv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ey(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function So(s){return s!==""}function md(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(s){return s.replace(ty,iy)}var ny=new Map;function iy(s,e){let t=nt[e];if(t===void 0){let n=ny.get(e);if(n!==void 0)t=nt[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lu(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(s){return s.replace(sy,ry)}function ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function oy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xs:case gs:e="ENVMAP_TYPE_CUBE";break;case mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cy(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function ly(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case po:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function uy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=oy(t),l=ay(t),h=cy(t),u=ly(t),d=uy(t),f=Jv(t),x=Qv(r),g=i.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(So).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(So).join(`
`),p.length>0&&(p+=`
`)):(m=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=lu(o),o=md(o,t),o=xd(o,t),a=lu(a),a=md(a,t),a=xd(a,t),o=gd(o),a=gd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,w=fd(i,i.VERTEX_SHADER,v),S=fd(i,i.FRAGMENT_SHADER,y);i.attachShader(g,w),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(I){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(g)||"",O=i.getShaderInfoLog(w)||"",G=i.getShaderInfoLog(S)||"",H=F.trim(),R=O.trim(),q=G.trim(),U=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,w,S);else{let z=pd(i,w,"vertex"),J=pd(i,S,"fragment");it("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+z+`
`+J)}else H!==""?Ve("WebGLProgram: Program Info Log:",H):(R===""||q==="")&&(N=!1);N&&(I.diagnostics={runnable:U,programLog:H,vertexShader:{log:R,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(w),i.deleteShader(S),C=new mr(i,g),A=ey(i,g)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,Xv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=S,this}var fy=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function dy(s,e,t,n,i,r,o){let a=new tr,c=new uu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,M,I,F,O){let G=F.fog,H=O.geometry,R=A.isMeshStandardMaterial?F.environment:null,q=(A.isMeshStandardMaterial?t:e).get(A.envMap||R),U=q&&q.mapping===mo?q.image.height:null,N=x[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&Ve("WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=z!==void 0?z.length:0,k=0;H.morphAttributes.position!==void 0&&(k=1),H.morphAttributes.normal!==void 0&&(k=2),H.morphAttributes.color!==void 0&&(k=3);let ee,te,re,X;if(N){let gt=oi[N];ee=gt.vertexShader,te=gt.fragmentShader}else ee=A.vertexShader,te=A.fragmentShader,c.update(A),re=c.getVertexShaderID(A),X=c.getFragmentShaderID(A);let Y=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),_e=O.isInstancedMesh===!0,ge=O.isBatchedMesh===!0,Le=!!A.map,Ce=!!A.matcap,Ae=!!q,Ge=!!A.aoMap,W=!!A.lightMap,Oe=!!A.bumpMap,ae=!!A.normalMap,pe=!!A.displacementMap,me=!!A.emissiveMap,Ie=!!A.metalnessMap,ce=!!A.roughnessMap,Z=A.anisotropy>0,E=A.clearcoat>0,b=A.dispersion>0,V=A.iridescence>0,Q=A.sheen>0,L=A.transmission>0,D=Z&&!!A.anisotropyMap,K=E&&!!A.clearcoatMap,$=E&&!!A.clearcoatNormalMap,oe=E&&!!A.clearcoatRoughnessMap,ye=V&&!!A.iridescenceMap,he=V&&!!A.iridescenceThicknessMap,fe=Q&&!!A.sheenColorMap,Se=Q&&!!A.sheenRoughnessMap,Ne=!!A.specularMap,we=!!A.specularColorMap,De=!!A.specularIntensityMap,j=L&&!!A.transmissionMap,de=L&&!!A.thicknessMap,ve=!!A.gradientMap,Me=!!A.alphaMap,be=A.alphaTest>0,xe=!!A.alphaHash,Be=!!A.extensions,Ke=Ai;A.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ke=s.toneMapping);let St={shaderID:N,shaderType:A.type,shaderName:A.name,vertexShader:ee,fragmentShader:te,defines:A.defines,customVertexShaderID:re,customFragmentShaderID:X,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:ge,batchingColor:ge&&O._colorsTexture!==null,instancing:_e,instancingColor:_e&&O.instanceColor!==null,instancingMorph:_e&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ot,alphaToCoverage:!!A.alphaToCoverage,map:Le,matcap:Ce,envMap:Ae,envMapMode:Ae&&q.mapping,envMapCubeUVHeight:U,aoMap:Ge,lightMap:W,bumpMap:Oe,normalMap:ae,displacementMap:d&&pe,emissiveMap:me,normalMapObjectSpace:ae&&A.normalMapType===Vf,normalMapTangentSpace:ae&&A.normalMapType===bo,metalnessMap:Ie,roughnessMap:ce,anisotropy:Z,anisotropyMap:D,clearcoat:E,clearcoatMap:K,clearcoatNormalMap:$,clearcoatRoughnessMap:oe,dispersion:b,iridescence:V,iridescenceMap:ye,iridescenceThicknessMap:he,sheen:Q,sheenColorMap:fe,sheenRoughnessMap:Se,specularMap:Ne,specularColorMap:we,specularIntensityMap:De,transmission:L,transmissionMap:j,thicknessMap:de,gradientMap:ve,opaque:A.transparent===!1&&A.blending===rs&&A.alphaToCoverage===!1,alphaMap:Me,alphaTest:be,alphaHash:xe,combine:A.combine,mapUv:Le&&g(A.map.channel),aoMapUv:Ge&&g(A.aoMap.channel),lightMapUv:W&&g(A.lightMap.channel),bumpMapUv:Oe&&g(A.bumpMap.channel),normalMapUv:ae&&g(A.normalMap.channel),displacementMapUv:pe&&g(A.displacementMap.channel),emissiveMapUv:me&&g(A.emissiveMap.channel),metalnessMapUv:Ie&&g(A.metalnessMap.channel),roughnessMapUv:ce&&g(A.roughnessMap.channel),anisotropyMapUv:D&&g(A.anisotropyMap.channel),clearcoatMapUv:K&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:$&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(A.sheenRoughnessMap.channel),specularMapUv:Ne&&g(A.specularMap.channel),specularColorMapUv:we&&g(A.specularColorMap.channel),specularIntensityMapUv:De&&g(A.specularIntensityMap.channel),transmissionMapUv:j&&g(A.transmissionMap.channel),thicknessMapUv:de&&g(A.thicknessMap.channel),alphaMapUv:Me&&g(A.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ae||Z),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(Le||Me),fog:!!G,useFog:A.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:k,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Le&&A.map.isVideoTexture===!0&&ct.getTransfer(A.map.colorSpace)===xt,decodeVideoTextureEmissive:me&&A.emissiveMap.isVideoTexture===!0&&ct.getTransfer(A.emissiveMap.colorSpace)===xt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===At,flipSided:A.side===sn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Be&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&A.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let I in A.defines)M.push(I),M.push(A.defines[I]);return A.isRawShaderMaterial===!1&&(_(M,A),v(M,A),M.push(s.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function _(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function v(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){let M=x[A.type],I;if(M){let F=oi[M];I=dr.clone(F.uniforms)}else I=A.uniforms;return I}function w(A,M){let I;for(let F=0,O=h.length;F<O;F++){let G=h[F];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new hy(s,M,A,r),h.push(I)),I}function S(A){if(--A.usedTimes===0){let M=h.indexOf(A);h[M]=h[h.length-1],h.pop(),A.destroy()}}function T(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function py(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function my(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function yd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _d(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,x,g,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||my),n.length>1&&n.sort(d||yd),i.length>1&&i.sort(d||yd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function xy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new _d,s.set(n,[o])):i>=r.length?(o=new _d,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function gy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ee};break;case"SpotLight":t={position:new B,direction:new B,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function vy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var yy=0;function _y(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function by(s){let e=new gy,t=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let i=new B,r=new Pe,o=new Pe;function a(l){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,_=0,v=0,y=0,w=0,S=0,T=0;l.sort(_y);for(let A=0,M=l.length;A<M;A++){let I=l[A],F=I.color,O=I.intensity,G=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(I.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(I.sh.coefficients[R],O);T++}else if(I.isDirectionalLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,U=t.get(I);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=R,f++}else if(I.isSpotLight){let R=e.get(I);R.position.setFromMatrixPosition(I.matrixWorld),R.color.copy(F).multiplyScalar(O),R.distance=G,R.coneCos=Math.cos(I.angle),R.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),R.decay=I.decay,n.spot[g]=R;let q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[g]=q.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.spotShadow[g]=U,n.spotShadowMap[g]=H,y++}g++}else if(I.isRectAreaLight){let R=e.get(I);R.color.copy(F).multiplyScalar(O),R.halfWidth.set(I.width*.5,0,0),R.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=R,m++}else if(I.isPointLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),R.distance=I.distance,R.decay=I.decay,I.castShadow){let q=I.shadow,U=t.get(I);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,U.shadowCameraNear=q.camera.near,U.shadowCameraFar=q.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=I.shadow.matrix,v++}n.point[x]=R,x++}else if(I.isHemisphereLight){let R=e.get(I);R.skyColor.copy(I.color).multiplyScalar(O),R.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=R,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=f,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=T,n.version=yy++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function bd(s){let e=new by(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function My(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new bd(s),e.set(i,[a])):r>=o.length?(a=new bd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sy=`void main() {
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
}`;function Ty(s,e,t){let n=new Qn,i=new ke,r=new ke,o=new Ye,a=new ya({depthPacking:kf}),c=new _a,l={},h=t.maxTextureSize,u={[Hn]:sn,[sn]:Hn,[At]:At},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new rt;x.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ze(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(S,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let A=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ln),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==ri&&this.type===ri,G=p===ri&&this.type!==ri;for(let H=0,R=S.length;H<R;H++){let q=S[H],U=q.shadow;if(U===void 0){Ve("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let N=U.getFrameExtents();if(i.multiply(N),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/N.x),i.x=r.x*N.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/N.y),i.y=r.y*N.y,U.mapSize.y=r.y)),U.map===null||O===!0||G===!0){let J=this.type!==ri?{minFilter:Ft,magFilter:Ft}:{};U.map!==null&&U.map.dispose(),U.map=new Gt(i.x,i.y,J),U.map.texture.name=q.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let z=U.getViewportCount();for(let J=0;J<z;J++){let k=U.getViewport(J);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),F.viewport(o),U.updateMatrices(q,J),n=U.getFrustum(),y(T,C,U.camera,q,this.type)}U.isPointLightShadow!==!0&&this.type===ri&&_(U,C),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(A,M,I)};function _(S,T){let C=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Gt(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,C,f,g,null)}function v(S,T,C,A){let M=null,I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=M.uuid,O=T.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let H=G[O];H===void 0&&(H=M.clone(),G[O]=H,T.addEventListener("dispose",w)),M=H}if(M.visible=T.visible,M.wireframe=T.wireframe,A===ri?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=C}return M}function y(S,T,C,A,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ri)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=e.update(S),G=S.material;if(Array.isArray(G)){let H=O.groups;for(let R=0,q=H.length;R<q;R++){let U=H[R],N=G[U.materialIndex];if(N&&N.visible){let z=v(S,N,A,M);S.onBeforeShadow(s,S,T,C,O,z,U),s.renderBufferDirect(C,null,O,z,S,U),S.onAfterShadow(s,S,T,C,O,z,U)}}}else if(G.visible){let H=v(S,G,A,M);S.onBeforeShadow(s,S,T,C,O,H,null),s.renderBufferDirect(C,null,O,H,S,null),S.onAfterShadow(s,S,T,C,O,H,null)}}let F=S.children;for(let O=0,G=F.length;O<G;O++)y(F[O],T,C,A,M)}function w(S){S.target.removeEventListener("dispose",w);for(let C in l){let A=l[C],M=S.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var Ay={[Ia]:Pa,[La]:Na,[Da]:Fa,[os]:Ua,[Pa]:Ia,[Na]:La,[Fa]:Da,[Ua]:os};function Ey(s,e){function t(){let j=!1,de=new Ye,ve=null,Me=new Ye(0,0,0,0);return{setMask:function(be){ve!==be&&!j&&(s.colorMask(be,be,be,be),ve=be)},setLocked:function(be){j=be},setClear:function(be,xe,Be,Ke,St){St===!0&&(be*=Ke,xe*=Ke,Be*=Ke),de.set(be,xe,Be,Ke),Me.equals(de)===!1&&(s.clearColor(be,xe,Be,Ke),Me.copy(de))},reset:function(){j=!1,ve=null,Me.set(-1,0,0,0)}}}function n(){let j=!1,de=!1,ve=null,Me=null,be=null;return{setReversed:function(xe){if(de!==xe){let Be=e.get("EXT_clip_control");xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),de=xe;let Ke=be;be=null,this.setClear(Ke)}},getReversed:function(){return de},setTest:function(xe){xe?Y(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(xe){ve!==xe&&!j&&(s.depthMask(xe),ve=xe)},setFunc:function(xe){if(de&&(xe=Ay[xe]),Me!==xe){switch(xe){case Ia:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case Da:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=xe}},setLocked:function(xe){j=xe},setClear:function(xe){be!==xe&&(de&&(xe=1-xe),s.clearDepth(xe),be=xe)},reset:function(){j=!1,ve=null,Me=null,be=null,de=!1}}}function i(){let j=!1,de=null,ve=null,Me=null,be=null,xe=null,Be=null,Ke=null,St=null;return{setTest:function(gt){j||(gt?Y(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function(gt){de!==gt&&!j&&(s.stencilMask(gt),de=gt)},setFunc:function(gt,jn,On){(ve!==gt||Me!==jn||be!==On)&&(s.stencilFunc(gt,jn,On),ve=gt,Me=jn,be=On)},setOp:function(gt,jn,On){(xe!==gt||Be!==jn||Ke!==On)&&(s.stencilOp(gt,jn,On),xe=gt,Be=jn,Ke=On)},setLocked:function(gt){j=gt},setClear:function(gt){St!==gt&&(s.clearStencil(gt),St=gt)},reset:function(){j=!1,de=null,ve=null,Me=null,be=null,xe=null,Be=null,Ke=null,St=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,_=null,v=null,y=null,w=null,S=null,T=new Ee(0,0,0),C=0,A=!1,M=null,I=null,F=null,O=null,G=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,q=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(U)[1]),R=q>=1):U.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),R=q>=2);let N=null,z={},J=s.getParameter(s.SCISSOR_BOX),k=s.getParameter(s.VIEWPORT),ee=new Ye().fromArray(J),te=new Ye().fromArray(k);function re(j,de,ve,Me){let be=new Uint8Array(4),xe=s.createTexture();s.bindTexture(j,xe),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<ve;Be++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(de+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return xe}let X={};X[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(s.DEPTH_TEST),o.setFunc(os),Oe(!1),ae(Ul),Y(s.CULL_FACE),Ge(Ln);function Y(j){h[j]!==!0&&(s.enable(j),h[j]=!0)}function ne(j){h[j]!==!1&&(s.disable(j),h[j]=!1)}function _e(j,de){return u[j]!==de?(s.bindFramebuffer(j,de),u[j]=de,j===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=de),j===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=de),!0):!1}function ge(j,de){let ve=f,Me=!1;if(j){ve=d.get(de),ve===void 0&&(ve=[],d.set(de,ve));let be=j.textures;if(ve.length!==be.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Be=be.length;xe<Be;xe++)ve[xe]=s.COLOR_ATTACHMENT0+xe;ve.length=be.length,Me=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Me=!0);Me&&s.drawBuffers(ve)}function Le(j){return x!==j?(s.useProgram(j),x=j,!0):!1}let Ce={[ki]:s.FUNC_ADD,[df]:s.FUNC_SUBTRACT,[pf]:s.FUNC_REVERSE_SUBTRACT};Ce[mf]=s.MIN,Ce[Ra]=s.MAX;let Ae={[xf]:s.ZERO,[fo]:s.ONE,[gf]:s.SRC_COLOR,[ha]:s.SRC_ALPHA,[Sf]:s.SRC_ALPHA_SATURATE,[bf]:s.DST_COLOR,[yf]:s.DST_ALPHA,[vf]:s.ONE_MINUS_SRC_COLOR,[fa]:s.ONE_MINUS_SRC_ALPHA,[Mf]:s.ONE_MINUS_DST_COLOR,[_f]:s.ONE_MINUS_DST_ALPHA,[wf]:s.CONSTANT_COLOR,[Tf]:s.ONE_MINUS_CONSTANT_COLOR,[Af]:s.CONSTANT_ALPHA,[Ef]:s.ONE_MINUS_CONSTANT_ALPHA};function Ge(j,de,ve,Me,be,xe,Be,Ke,St,gt){if(j===Ln){g===!0&&(ne(s.BLEND),g=!1);return}if(g===!1&&(Y(s.BLEND),g=!0),j!==Ca){if(j!==m||gt!==A){if((p!==ki||y!==ki)&&(s.blendEquation(s.FUNC_ADD),p=ki,y=ki),gt)switch(j){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ms:s.blendFunc(s.ONE,s.ONE);break;case Fl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ol:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:it("WebGLState: Invalid blending: ",j);break}else switch(j){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fl:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",j);break}_=null,v=null,w=null,S=null,T.set(0,0,0),C=0,m=j,A=gt}return}be=be||de,xe=xe||ve,Be=Be||Me,(de!==p||be!==y)&&(s.blendEquationSeparate(Ce[de],Ce[be]),p=de,y=be),(ve!==_||Me!==v||xe!==w||Be!==S)&&(s.blendFuncSeparate(Ae[ve],Ae[Me],Ae[xe],Ae[Be]),_=ve,v=Me,w=xe,S=Be),(Ke.equals(T)===!1||St!==C)&&(s.blendColor(Ke.r,Ke.g,Ke.b,St),T.copy(Ke),C=St),m=j,A=!1}function W(j,de){j.side===At?ne(s.CULL_FACE):Y(s.CULL_FACE);let ve=j.side===sn;de&&(ve=!ve),Oe(ve),j.blending===rs&&j.transparent===!1?Ge(Ln):Ge(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Me=j.stencilWrite;a.setTest(Me),Me&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),me(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(j){M!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),M=j)}function ae(j){j!==uf?(Y(s.CULL_FACE),j!==I&&(j===Ul?s.cullFace(s.BACK):j===hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),I=j}function pe(j){j!==F&&(R&&s.lineWidth(j),F=j)}function me(j,de,ve){j?(Y(s.POLYGON_OFFSET_FILL),(O!==de||G!==ve)&&(s.polygonOffset(de,ve),O=de,G=ve)):ne(s.POLYGON_OFFSET_FILL)}function Ie(j){j?Y(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)}function ce(j){j===void 0&&(j=s.TEXTURE0+H-1),N!==j&&(s.activeTexture(j),N=j)}function Z(j,de,ve){ve===void 0&&(N===null?ve=s.TEXTURE0+H-1:ve=N);let Me=z[ve];Me===void 0&&(Me={type:void 0,texture:void 0},z[ve]=Me),(Me.type!==j||Me.texture!==de)&&(N!==ve&&(s.activeTexture(ve),N=ve),s.bindTexture(j,de||X[j]),Me.type=j,Me.texture=de)}function E(){let j=z[N];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function Q(){try{s.texSubImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function L(){try{s.texSubImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function D(){try{s.compressedTexSubImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function K(){try{s.compressedTexSubImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function $(){try{s.texStorage2D(...arguments)}catch(j){j("WebGLState:",j)}}function oe(){try{s.texStorage3D(...arguments)}catch(j){j("WebGLState:",j)}}function ye(){try{s.texImage2D(...arguments)}catch(j){j("WebGLState:",j)}}function he(){try{s.texImage3D(...arguments)}catch(j){j("WebGLState:",j)}}function fe(j){ee.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),ee.copy(j))}function Se(j){te.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),te.copy(j))}function Ne(j,de){let ve=l.get(de);ve===void 0&&(ve=new WeakMap,l.set(de,ve));let Me=ve.get(j);Me===void 0&&(Me=s.getUniformBlockIndex(de,j.name),ve.set(j,Me))}function we(j,de){let Me=l.get(de).get(j);c.get(de)!==Me&&(s.uniformBlockBinding(de,Me,j.__bindingPointIndex),c.set(de,Me))}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},N=null,z={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,_=null,v=null,y=null,w=null,S=null,T=new Ee(0,0,0),C=0,A=!1,M=null,I=null,F=null,O=null,G=null,ee.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ne,bindFramebuffer:_e,drawBuffers:ge,useProgram:Le,setBlending:Ge,setMaterial:W,setFlipSided:Oe,setCullFace:ae,setLineWidth:pe,setPolygonOffset:me,setScissorTest:Ie,activeTexture:ce,bindTexture:Z,unbindTexture:E,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:ye,texImage3D:he,updateUBOMapping:Ne,uniformBlockBinding:we,texStorage2D:$,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:L,compressedTexSubImage2D:D,compressedTexSubImage3D:K,scissor:fe,viewport:Se,reset:De}}function Cy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return f?new OffscreenCanvas(E,b):Ks("canvas")}function g(E,b,V){let Q=1,L=Z(E);if((L.width>V||L.height>V)&&(Q=V/Math.max(L.width,L.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let D=Math.floor(Q*L.width),K=Math.floor(Q*L.height);u===void 0&&(u=x(D,K));let $=b?x(D,K):u;return $.width=D,$.height=K,$.getContext("2d").drawImage(E,0,0,D,K),Ve("WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+D+"x"+K+")."),$}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(E,b,V,Q,L=!1){if(E!==null){if(s[E]!==void 0)return s[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let D=b;if(b===s.RED&&(V===s.FLOAT&&(D=s.R32F),V===s.HALF_FLOAT&&(D=s.R16F),V===s.UNSIGNED_BYTE&&(D=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.R8UI),V===s.UNSIGNED_SHORT&&(D=s.R16UI),V===s.UNSIGNED_INT&&(D=s.R32UI),V===s.BYTE&&(D=s.R8I),V===s.SHORT&&(D=s.R16I),V===s.INT&&(D=s.R32I)),b===s.RG&&(V===s.FLOAT&&(D=s.RG32F),V===s.HALF_FLOAT&&(D=s.RG16F),V===s.UNSIGNED_BYTE&&(D=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.RG8UI),V===s.UNSIGNED_SHORT&&(D=s.RG16UI),V===s.UNSIGNED_INT&&(D=s.RG32UI),V===s.BYTE&&(D=s.RG8I),V===s.SHORT&&(D=s.RG16I),V===s.INT&&(D=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.RGB8UI),V===s.UNSIGNED_SHORT&&(D=s.RGB16UI),V===s.UNSIGNED_INT&&(D=s.RGB32UI),V===s.BYTE&&(D=s.RGB8I),V===s.SHORT&&(D=s.RGB16I),V===s.INT&&(D=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(D=s.RGBA16UI),V===s.UNSIGNED_INT&&(D=s.RGBA32UI),V===s.BYTE&&(D=s.RGBA8I),V===s.SHORT&&(D=s.RGBA16I),V===s.INT&&(D=s.RGBA32I)),b===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(D=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(D=s.R11F_G11F_B10F)),b===s.RGBA){let K=L?zr:ct.getTransfer(Q);V===s.FLOAT&&(D=s.RGBA32F),V===s.HALF_FLOAT&&(D=s.RGBA16F),V===s.UNSIGNED_BYTE&&(D=K===xt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(D=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(D=s.RGB5_A1)}return(D===s.R16F||D===s.R32F||D===s.RG16F||D===s.RG32F||D===s.RGBA16F||D===s.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function y(E,b){let V;return E?b===null||b===Yi||b===lr?V=s.DEPTH24_STENCIL8:b===gn?V=s.DEPTH32F_STENCIL8:b===cr&&(V=s.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yi||b===lr?V=s.DEPTH_COMPONENT24:b===gn?V=s.DEPTH_COMPONENT32F:b===cr&&(V=s.DEPTH_COMPONENT16),V}function w(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==wt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function S(E){let b=E.target;b.removeEventListener("dispose",S),C(b),b.isVideoTexture&&h.delete(b)}function T(E){let b=E.target;b.removeEventListener("dispose",T),M(b)}function C(E){let b=n.get(E);if(b.__webglInit===void 0)return;let V=E.source,Q=d.get(V);if(Q){let L=Q[b.__cacheKey];L.usedTimes--,L.usedTimes===0&&A(E),Object.keys(Q).length===0&&d.delete(V)}n.remove(E)}function A(E){let b=n.get(E);s.deleteTexture(b.__webglTexture);let V=E.source,Q=d.get(V);delete Q[b.__cacheKey],o.memory.textures--}function M(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let L=0;L<b.__webglFramebuffer[Q].length;L++)s.deleteFramebuffer(b.__webglFramebuffer[Q][L]);else s.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[Q]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=E.textures;for(let Q=0,L=V.length;Q<L;Q++){let D=n.get(V[Q]);D.__webglTexture&&(s.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(E)}let I=0;function F(){I=0}function O(){let E=I;return E>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),I+=1,E}function G(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function H(E,b){let V=n.get(E);if(E.isVideoTexture&&Ie(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let Q=E.image;if(Q===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,E,b);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function R(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){X(V,E,b);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function q(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){X(V,E,b);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function U(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Y(V,E,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}let N={[$n]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[Zs]:s.MIRRORED_REPEAT},z={[Ft]:s.NEAREST,[za]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[wt]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[rn]:s.LINEAR_MIPMAP_LINEAR},J={[Gf]:s.NEVER,[Zf]:s.ALWAYS,[Hf]:s.LESS,[ql]:s.LEQUAL,[Wf]:s.EQUAL,[Yf]:s.GEQUAL,[Xf]:s.GREATER,[qf]:s.NOTEQUAL};function k(E,b){if(b.type===gn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===wt||b.magFilter===ar||b.magFilter===vs||b.magFilter===rn||b.minFilter===wt||b.minFilter===ar||b.minFilter===vs||b.minFilter===rn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,N[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,N[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,N[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,z[b.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,z[b.minFilter]),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ft||b.minFilter!==vs&&b.minFilter!==rn||b.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ee(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",S));let Q=b.source,L=d.get(Q);L===void 0&&(L={},d.set(Q,L));let D=G(b);if(D!==E.__cacheKey){L[D]===void 0&&(L[D]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),L[D].usedTimes++;let K=L[E.__cacheKey];K!==void 0&&(L[E.__cacheKey].usedTimes--,K.usedTimes===0&&A(b)),E.__cacheKey=D,E.__webglTexture=L[D].texture}return V}function te(E,b,V){return Math.floor(Math.floor(E/V)/b)}function re(E,b,V,Q){let D=E.updateRanges;if(D.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,V,Q,b.data);else{D.sort((he,fe)=>he.start-fe.start);let K=0;for(let he=1;he<D.length;he++){let fe=D[K],Se=D[he],Ne=fe.start+fe.count,we=te(Se.start,b.width,4),De=te(fe.start,b.width,4);Se.start<=Ne+1&&we===De&&te(Se.start+Se.count-1,b.width,4)===we?fe.count=Math.max(fe.count,Se.start+Se.count-fe.start):(++K,D[K]=Se)}D.length=K+1;let $=s.getParameter(s.UNPACK_ROW_LENGTH),oe=s.getParameter(s.UNPACK_SKIP_PIXELS),ye=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let he=0,fe=D.length;he<fe;he++){let Se=D[he],Ne=Math.floor(Se.start/4),we=Math.ceil(Se.count/4),De=Ne%b.width,j=Math.floor(Ne/b.width),de=we,ve=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,j),t.texSubImage2D(s.TEXTURE_2D,0,De,j,de,ve,V,Q,b.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,$),s.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function X(E,b,V){let Q=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=s.TEXTURE_3D);let L=ee(E,b),D=b.source;t.bindTexture(Q,E.__webglTexture,s.TEXTURE0+V);let K=n.get(D);if(D.version!==K.__version||L===!0){t.activeTexture(s.TEXTURE0+V);let $=ct.getPrimaries(ct.workingColorSpace),oe=b.colorSpace===Ei?null:ct.getPrimaries(b.colorSpace),ye=b.colorSpace===Ei||$===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let he=g(b.image,!1,i.maxTextureSize);he=ce(b,he);let fe=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Ne=v(b.internalFormat,fe,Se,b.colorSpace,b.isVideoTexture);k(Q,b);let we,De=b.mipmaps,j=b.isVideoTexture!==!0,de=K.__version===void 0||L===!0,ve=D.dataReady,Me=w(b,he);if(b.isDepthTexture)Ne=y(b.format===ur,b.type),de&&(j?t.texStorage2D(s.TEXTURE_2D,1,Ne,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Ne,he.width,he.height,0,fe,Se,null));else if(b.isDataTexture)if(De.length>0){j&&de&&t.texStorage2D(s.TEXTURE_2D,Me,Ne,De[0].width,De[0].height);for(let be=0,xe=De.length;be<xe;be++)we=De[be],j?ve&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,we.width,we.height,fe,Se,we.data):t.texImage2D(s.TEXTURE_2D,be,Ne,we.width,we.height,0,fe,Se,we.data);b.generateMipmaps=!1}else j?(de&&t.texStorage2D(s.TEXTURE_2D,Me,Ne,he.width,he.height),ve&&re(b,he,fe,Se)):t.texImage2D(s.TEXTURE_2D,0,Ne,he.width,he.height,0,fe,Se,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){j&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Ne,De[0].width,De[0].height,he.depth);for(let be=0,xe=De.length;be<xe;be++)if(we=De[be],b.format!==on)if(fe!==null)if(j){if(ve)if(b.layerUpdates.size>0){let Be=eu(we.width,we.height,b.format,b.type);for(let Ke of b.layerUpdates){let St=we.data.subarray(Ke*Be/we.data.BYTES_PER_ELEMENT,(Ke+1)*Be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Ke,we.width,we.height,1,fe,St)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,we.width,we.height,he.depth,fe,we.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,Ne,we.width,we.height,he.depth,0,we.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,we.width,we.height,he.depth,fe,Se,we.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,Ne,we.width,we.height,he.depth,0,fe,Se,we.data)}else{j&&de&&t.texStorage2D(s.TEXTURE_2D,Me,Ne,De[0].width,De[0].height);for(let be=0,xe=De.length;be<xe;be++)we=De[be],b.format!==on?fe!==null?j?ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,we.width,we.height,fe,we.data):t.compressedTexImage2D(s.TEXTURE_2D,be,Ne,we.width,we.height,0,we.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?ve&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,we.width,we.height,fe,Se,we.data):t.texImage2D(s.TEXTURE_2D,be,Ne,we.width,we.height,0,fe,Se,we.data)}else if(b.isDataArrayTexture)if(j){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Ne,he.width,he.height,he.depth),ve)if(b.layerUpdates.size>0){let be=eu(he.width,he.height,b.format,b.type);for(let xe of b.layerUpdates){let Be=he.data.subarray(xe*be/he.data.BYTES_PER_ELEMENT,(xe+1)*be/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,he.width,he.height,1,fe,Se,Be)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,fe,Se,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,he.width,he.height,he.depth,0,fe,Se,he.data);else if(b.isData3DTexture)j?(de&&t.texStorage3D(s.TEXTURE_3D,Me,Ne,he.width,he.height,he.depth),ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,fe,Se,he.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,he.width,he.height,he.depth,0,fe,Se,he.data);else if(b.isFramebufferTexture){if(de)if(j)t.texStorage2D(s.TEXTURE_2D,Me,Ne,he.width,he.height);else{let be=he.width,xe=he.height;for(let Be=0;Be<Me;Be++)t.texImage2D(s.TEXTURE_2D,Be,Ne,be,xe,0,fe,Se,null),be>>=1,xe>>=1}}else if(De.length>0){if(j&&de){let be=Z(De[0]);t.texStorage2D(s.TEXTURE_2D,Me,Ne,be.width,be.height)}for(let be=0,xe=De.length;be<xe;be++)we=De[be],j?ve&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,fe,Se,we):t.texImage2D(s.TEXTURE_2D,be,Ne,fe,Se,we);b.generateMipmaps=!1}else if(j){if(de){let be=Z(he);t.texStorage2D(s.TEXTURE_2D,Me,Ne,be.width,be.height)}ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Se,he)}else t.texImage2D(s.TEXTURE_2D,0,Ne,fe,Se,he);m(b)&&p(Q),K.__version=D.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Y(E,b,V){if(b.image.length!==6)return;let Q=ee(E,b),L=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+V);let D=n.get(L);if(L.version!==D.__version||Q===!0){t.activeTexture(s.TEXTURE0+V);let K=ct.getPrimaries(ct.workingColorSpace),$=b.colorSpace===Ei?null:ct.getPrimaries(b.colorSpace),oe=b.colorSpace===Ei||K===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let xe=0;xe<6;xe++)!ye&&!he?fe[xe]=g(b.image[xe],!0,i.maxCubemapSize):fe[xe]=he?b.image[xe].image:b.image[xe],fe[xe]=ce(b,fe[xe]);let Se=fe[0],Ne=r.convert(b.format,b.colorSpace),we=r.convert(b.type),De=v(b.internalFormat,Ne,we,b.colorSpace),j=b.isVideoTexture!==!0,de=D.__version===void 0||Q===!0,ve=L.dataReady,Me=w(b,Se);k(s.TEXTURE_CUBE_MAP,b);let be;if(ye){j&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,De,Se.width,Se.height);for(let xe=0;xe<6;xe++){be=fe[xe].mipmaps;for(let Be=0;Be<be.length;Be++){let Ke=be[Be];b.format!==on?Ne!==null?j?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,Ke.width,Ke.height,Ne,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,De,Ke.width,Ke.height,0,Ke.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,Ke.width,Ke.height,Ne,we,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,De,Ke.width,Ke.height,0,Ne,we,Ke.data)}}}else{if(be=b.mipmaps,j&&de){be.length>0&&Me++;let xe=Z(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,De,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(he){j?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,fe[xe].width,fe[xe].height,Ne,we,fe[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,De,fe[xe].width,fe[xe].height,0,Ne,we,fe[xe].data);for(let Be=0;Be<be.length;Be++){let St=be[Be].image[xe].image;j?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,St.width,St.height,Ne,we,St.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,De,St.width,St.height,0,Ne,we,St.data)}}else{j?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ne,we,fe[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,De,Ne,we,fe[xe]);for(let Be=0;Be<be.length;Be++){let Ke=be[Be];j?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,Ne,we,Ke.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,De,Ne,we,Ke.image[xe])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),D.__version=L.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ne(E,b,V,Q,L,D){let K=r.convert(V.format,V.colorSpace),$=r.convert(V.type),oe=v(V.internalFormat,K,$,V.colorSpace),ye=n.get(b),he=n.get(V);if(he.__renderTarget=b,!ye.__hasExternalTextures){let fe=Math.max(1,b.width>>D),Se=Math.max(1,b.height>>D);L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?t.texImage3D(L,D,oe,fe,Se,b.depth,0,K,$,null):t.texImage2D(L,D,oe,fe,Se,0,K,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),me(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,L,he.__webglTexture,0,pe(b)):(L===s.TEXTURE_2D||L>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,L,he.__webglTexture,D),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(E,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer){let Q=b.depthTexture,L=Q&&Q.isDepthTexture?Q.type:null,D=y(b.stencilBuffer,L),K=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=pe(b);me(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$,D,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,$,D,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,D,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,E)}else{let Q=b.textures;for(let L=0;L<Q.length;L++){let D=Q[L],K=r.convert(D.format,D.colorSpace),$=r.convert(D.type),oe=v(D.internalFormat,K,$,D.colorSpace),ye=pe(b);V&&me(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,oe,b.width,b.height):me(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,oe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,oe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let L=Q.__webglTexture,D=pe(b);if(b.depthTexture.format===js)me(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,L,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,L,0);else if(b.depthTexture.format===ur)me(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,L,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function Le(E){let b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let L=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",L)};Q.addEventListener("dispose",L),b.__depthDisposeCallback=L}b.__boundDepthTexture=Q}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Q=E.texture.mipmaps;Q&&Q.length>0?ge(b.__webglFramebuffer[0],E):ge(b.__webglFramebuffer,E)}else if(V){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=s.createRenderbuffer(),_e(b.__webglDepthbuffer[Q],E,!1);else{let L=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,D=b.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,D),s.framebufferRenderbuffer(s.FRAMEBUFFER,L,s.RENDERBUFFER,D)}}else{let Q=E.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),_e(b.__webglDepthbuffer,E,!1);else{let L=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,D=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,D),s.framebufferRenderbuffer(s.FRAMEBUFFER,L,s.RENDERBUFFER,D)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(E,b,V){let Q=n.get(E);b!==void 0&&ne(Q.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Le(E)}function Ae(E){let b=E.texture,V=n.get(E),Q=n.get(b);E.addEventListener("dispose",T);let L=E.textures,D=E.isWebGLCubeRenderTarget===!0,K=L.length>1;if(K||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=b.version,o.memory.textures++),D){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let oe=0;oe<b.mipmaps.length;oe++)V.__webglFramebuffer[$][oe]=s.createFramebuffer()}else V.__webglFramebuffer[$]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[$]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(K)for(let $=0,oe=L.length;$<oe;$++){let ye=n.get(L[$]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&me(E)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<L.length;$++){let oe=L[$];V.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ye=r.convert(oe.format,oe.colorSpace),he=r.convert(oe.type),fe=v(oe.internalFormat,ye,he,oe.colorSpace,E.isXRRenderTarget===!0),Se=pe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,fe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,V.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(D){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),k(s.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps&&b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)ne(V.__webglFramebuffer[$][oe],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,oe);else ne(V.__webglFramebuffer[$],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){for(let $=0,oe=L.length;$<oe;$++){let ye=L[$],he=n.get(ye),fe=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,he.__webglTexture),k(fe,ye),ne(V.__webglFramebuffer,E,ye,s.COLOR_ATTACHMENT0+$,fe,0),m(ye)&&p(fe)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,Q.__webglTexture),k($,b),b.mipmaps&&b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)ne(V.__webglFramebuffer[oe],E,b,s.COLOR_ATTACHMENT0,$,oe);else ne(V.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,$,0);m(b)&&p($),t.unbindTexture()}E.depthBuffer&&Le(E)}function Ge(E){let b=E.textures;for(let V=0,Q=b.length;V<Q;V++){let L=b[V];if(m(L)){let D=_(E),K=n.get(L).__webglTexture;t.bindTexture(D,K),p(D),t.unbindTexture()}}}let W=[],Oe=[];function ae(E){if(E.samples>0){if(me(E)===!1){let b=E.textures,V=E.width,Q=E.height,L=s.COLOR_BUFFER_BIT,D=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=n.get(E),$=b.length>1;if($)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,K.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer);let oe=E.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(L|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(L|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,K.__webglColorRenderbuffer[ye]);let he=n.get(b[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,L,s.NEAREST),c===!0&&(W.length=0,Oe.length=0,W.push(s.COLOR_ATTACHMENT0+ye),E.depthBuffer&&E.resolveDepthBuffer===!1&&(W.push(D),Oe.push(D),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Oe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,K.__webglColorRenderbuffer[ye]);let he=n.get(b[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,K.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,he,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function pe(E){return Math.min(i.maxSamples,E.samples)}function me(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function ce(E,b){let V=E.colorSpace,Q=E.format,L=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ot&&V!==Ei&&(ct.getTransfer(V)===xt?(Q!==on||L!==Xn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",V)),b}function Z(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=R,this.setTexture3D=q,this.setTextureCube=U,this.rebindTextures=Ce,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=me}function Ry(s,e){function t(n,i=Ei){let r,o=ct.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Va)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zl)return s.BYTE;if(n===kl)return s.SHORT;if(n===cr)return s.UNSIGNED_SHORT;if(n===ka)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===Hl)return s.ALPHA;if(n===Wl)return s.RGB;if(n===on)return s.RGBA;if(n===js)return s.DEPTH_COMPONENT;if(n===ur)return s.DEPTH_STENCIL;if(n===hr)return s.RED;if(n===Ha)return s.RED_INTEGER;if(n===Wa)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===xo||n===go||n===vo||n===yo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===vc||n===yc||n===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Iy=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new st({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends vi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new fu,p={},_=t.getContextAttributes(),v=null,y=null,w=[],S=[],T=new ke,C=null,A=new yt;A.viewport=new Ye;let M=new yt;M.viewport=new Ye;let I=[A,M],F=new Ea,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=w[X];return Y===void 0&&(Y=new sr,w[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=w[X];return Y===void 0&&(Y=new sr,w[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=w[X];return Y===void 0&&(Y=new sr,w[X]=Y),Y.getHandSpace()};function H(X){let Y=S.indexOf(X.inputSource);if(Y===-1)return;let ne=w[Y];ne!==void 0&&(ne.update(X.inputSource,X.frame,l||o),ne.dispatchEvent({type:X.type,data:X.inputSource}))}function R(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",q);for(let X=0;X<w.length;X++){let Y=S[X];Y!==null&&(S[X]=null,w[X].disconnect(Y))}O=null,G=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(v),f=null,d=null,u=null,i=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",R),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,_e=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?ur:js,_e=_.stencil?lr:Yi);let Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gt(d.textureWidth,d.textureHeight,{format:on,type:Xn,depthTexture:new Qr(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Gt(f.framebufferWidth,f.framebufferHeight,{format:on,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(X){for(let Y=0;Y<X.removed.length;Y++){let ne=X.removed[Y],_e=S.indexOf(ne);_e>=0&&(S[_e]=null,w[_e].disconnect(ne))}for(let Y=0;Y<X.added.length;Y++){let ne=X.added[Y],_e=S.indexOf(ne);if(_e===-1){for(let Le=0;Le<w.length;Le++)if(Le>=S.length){S.push(ne),_e=Le;break}else if(S[Le]===null){S[Le]=ne,_e=Le;break}if(_e===-1)break}let ge=w[_e];ge&&ge.connect(ne)}}let U=new B,N=new B;function z(X,Y,ne){U.setFromMatrixPosition(Y.matrixWorld),N.setFromMatrixPosition(ne.matrixWorld);let _e=U.distanceTo(N),ge=Y.projectionMatrix.elements,Le=ne.projectionMatrix.elements,Ce=ge[14]/(ge[10]-1),Ae=ge[14]/(ge[10]+1),Ge=(ge[9]+1)/ge[5],W=(ge[9]-1)/ge[5],Oe=(ge[8]-1)/ge[0],ae=(Le[8]+1)/Le[0],pe=Ce*Oe,me=Ce*ae,Ie=_e/(-Oe+ae),ce=Ie*-Oe;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ce),X.translateZ(Ie),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ge[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Z=Ce+Ie,E=Ae+Ie,b=pe-ce,V=me+(_e-ce),Q=Ge*Ae/E*Z,L=W*Ae/E*Z;X.projectionMatrix.makePerspective(b,V,Q,L,Z,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Y=X.near,ne=X.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),F.near=M.near=A.near=Y,F.far=M.far=A.far=ne,(O!==F.near||G!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,G=F.far),F.layers.mask=X.layers.mask|6,A.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let _e=X.parent,ge=F.cameras;J(F,_e);for(let Le=0;Le<ge.length;Le++)J(ge[Le],_e);ge.length===2?z(F,A,M):F.projectionMatrix.copy(A.projectionMatrix),k(X,F,_e)};function k(X,Y,ne){ne===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(ne.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ls*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(X){return p[X]};let ee=null;function te(X,Y){if(h=Y.getViewerPose(l||o),x=Y,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let _e=!1;ne.length!==F.cameras.length&&(F.cameras.length=0,_e=!0);for(let Ae=0;Ae<ne.length;Ae++){let Ge=ne[Ae],W=null;if(f!==null)W=f.getViewport(Ge);else{let ae=u.getViewSubImage(d,Ge);W=ae.viewport,Ae===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let Oe=I[Ae];Oe===void 0&&(Oe=new yt,Oe.layers.enable(Ae),Oe.viewport=new Ye,I[Ae]=Oe),Oe.matrix.fromArray(Ge.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ge.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(W.x,W.y,W.width,W.height),Ae===0&&(F.matrix.copy(Oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_e===!0&&F.cameras.push(Oe)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Ae=u.getDepthInformation(ne[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,i.renderState)}if(ge&&ge.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<ne.length;Ae++){let Ge=ne[Ae].camera;if(Ge){let W=p[Ge];W||(W=new eo,p[Ge]=W);let Oe=u.getCameraImage(Ge);W.sourceTexture=Oe}}}}for(let ne=0;ne<w.length;ne++){let _e=S[ne],ge=w[ne];_e!==null&&ge!==void 0&&ge.update(_e,Y,l||o)}ee&&ee(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),x=null}let re=new Md;re.setAnimationLoop(te),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}},bs=new Ht,Ly=new Pe;function Dy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,bs.copy(y),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(bs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(x(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(_,w);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=s.createBuffer(),w=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let A=0,M=C.length;A<M;A++){let I=C[A];if(f(I,S,A,w)===!0){let F=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let H=0;H<O.length;H++){let R=O[H],q=g(R);typeof R=="number"||typeof R=="boolean"?(I.__data[0]=R,s.bufferSubData(s.UNIFORM_BUFFER,F+G,I.__data)):R.isMatrix3?(I.__data[0]=R.elements[0],I.__data[1]=R.elements[1],I.__data[2]=R.elements[2],I.__data[3]=0,I.__data[4]=R.elements[3],I.__data[5]=R.elements[4],I.__data[6]=R.elements[5],I.__data[7]=0,I.__data[8]=R.elements[6],I.__data[9]=R.elements[7],I.__data[10]=R.elements[8],I.__data[11]=0):(R.toArray(I.__data,G),G+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,w){let S=_.value,T=v+"_"+y;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let C=w[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(_){let v=_.uniforms,y=0,w=16;for(let T=0,C=v.length;T<C;T++){let A=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,I=A.length;M<I;M++){let F=A[M],O=Array.isArray(F.value)?F.value:[F.value];for(let G=0,H=O.length;G<H;G++){let R=O[G],q=g(R),U=y%w,N=U%q.boundary,z=U+N;y+=N,z!==0&&w-z<q.storage&&(y+=w-z),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=q.storage}}}let S=y%w;return S>0&&(y+=w-S),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ve("WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ny=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ci=null;function Fy(){return Ci===null&&(Ci=new Hi(Ny,32,32,Wa,qn),Ci.minFilter=wt,Ci.magFilter=wt,Ci.wrapS=In,Ci.wrapT=In,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var wc=class{constructor(e={}){let{canvas:t=jf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Set([qa,Xa,Ha]),g=new Set([Xn,Yi,cr,lr,Va,Ga]),m=new Uint32Array(4),p=new Int32Array(4),_=null,v=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=mt;let C=0,A=0,M=null,I=-1,F=null,O=new Ye,G=new Ye,H=null,R=new Ee(0),q=0,U=t.width,N=t.height,z=1,J=null,k=null,ee=new Ye(0,0,U,N),te=new Ye(0,0,U,N),re=!1,X=new Qn,Y=!1,ne=!1,_e=new Pe,ge=new B,Le=new Ye,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ge(){return M===null?z:1}let W=n;function Oe(P,ie){return t.getContext(P,ie)}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),W===null){let ie="webgl2";if(W=Oe(ie,P),W===null)throw Oe(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw P("WebGLRenderer: "+P.message),P}let ae,pe,me,Ie,ce,Z,E,b,V,Q,L,D,K,$,oe,ye,he,fe,Se,Ne,we,De,j,de;function ve(){ae=new Jg(W),ae.init(),De=new Ry(W,ae),pe=new Hg(W,ae,e,De),me=new Ey(W,ae),pe.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),Ie=new tv(W),ce=new py,Z=new Cy(W,ae,me,ce,pe,De,Ie),E=new Xg(S),b=new $g(S),V=new r0(W),j=new Vg(W,V),Q=new Qg(W,V,Ie,j),L=new iv(W,Q,V,Ie),Se=new nv(W,pe,Z),ye=new Wg(ce),D=new dy(S,E,b,ae,pe,j,ye),K=new Dy(S,ce),$=new xy,oe=new My(ae),fe=new kg(S,E,b,me,L,f,c),he=new Ty(S,L,pe),de=new Uy(W,Ie,pe,me),Ne=new Gg(W,ae,Ie),we=new ev(W,ae,Ie),Ie.programs=D.programs,S.capabilities=pe,S.extensions=ae,S.properties=ce,S.renderLists=$,S.shadowMap=he,S.state=me,S.info=Ie}ve();let Me=new du(S,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(U,N,!1))},this.getSize=function(P){return P.set(U,N)},this.setSize=function(P,ie,le=!0){if(Me.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,N=ie,t.width=Math.floor(P*z),t.height=Math.floor(ie*z),le===!0&&(t.style.width=P+"px",t.style.height=ie+"px"),this.setViewport(0,0,P,ie)},this.getDrawingBufferSize=function(P){return P.set(U*z,N*z).floor()},this.setDrawingBufferSize=function(P,ie,le){U=P,N=ie,z=le,t.width=Math.floor(P*le),t.height=Math.floor(ie*le),this.setViewport(0,0,P,ie)},this.getCurrentViewport=function(P){return P.copy(O)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,ie,le,ue){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,ie,le,ue),me.viewport(O.copy(ee).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(te)},this.setScissor=function(P,ie,le,ue){P.isVector4?te.set(P.x,P.y,P.z,P.w):te.set(P,ie,le,ue),me.scissor(G.copy(te).multiplyScalar(z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(P){me.setScissorTest(re=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(P=!0,ie=!0,le=!0){let ue=0;if(P){let se=!1;if(M!==null){let Te=M.texture.format;se=x.has(Te)}if(se){let Te=M.texture.type,Ue=g.has(Te),ze=fe.getClearColor(),Fe=fe.getClearAlpha(),qe=ze.r,je=ze.g,He=ze.b;Ue?(m[0]=qe,m[1]=je,m[2]=He,m[3]=Fe,W.clearBufferuiv(W.COLOR,0,m)):(p[0]=qe,p[1]=je,p[2]=He,p[3]=Fe,W.clearBufferiv(W.COLOR,0,p))}else ue|=W.COLOR_BUFFER_BIT}ie&&(ue|=W.DEPTH_BUFFER_BIT),le&&(ue|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),fe.dispose(),$.dispose(),oe.dispose(),ce.dispose(),E.dispose(),b.dispose(),L.dispose(),j.dispose(),de.dispose(),D.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",vh),Me.removeEventListener("sessionend",yh),Ji.stop()};function be(P){P.preventDefault(),Vr("WebGLRenderer: Context Lost."),T=!0}function xe(){Vr("WebGLRenderer: Context Restored."),T=!1;let P=Ie.autoReset,ie=he.enabled,le=he.autoUpdate,ue=he.needsUpdate,se=he.type;ve(),Ie.autoReset=P,he.enabled=ie,he.autoUpdate=le,he.needsUpdate=ue,he.type=se}function Be(P){it("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ke(P){let ie=P.target;ie.removeEventListener("dispose",Ke),St(ie)}function St(P){gt(P),ce.remove(P)}function gt(P){let ie=ce.get(P).programs;ie!==void 0&&(ie.forEach(function(le){D.releaseProgram(le)}),P.isShaderMaterial&&D.releaseShaderCache(P))}this.renderBufferDirect=function(P,ie,le,ue,se,Te){ie===null&&(ie=Ce);let Ue=se.isMesh&&se.matrixWorld.determinant()<0,ze=Jp(P,ie,le,ue,se);me.setMaterial(ue,Ue);let Fe=le.index,qe=1;if(ue.wireframe===!0){if(Fe=Q.getWireframeAttribute(le),Fe===void 0)return;qe=2}let je=le.drawRange,He=le.attributes.position,at=je.start*qe,vt=(je.start+je.count)*qe;Te!==null&&(at=Math.max(at,Te.start*qe),vt=Math.min(vt,(Te.start+Te.count)*qe)),Fe!==null?(at=Math.max(at,0),vt=Math.min(vt,Fe.count)):He!=null&&(at=Math.max(at,0),vt=Math.min(vt,He.count));let Pt=vt-at;if(Pt<0||Pt===1/0)return;j.setup(se,ue,ze,le,Fe);let Lt,_t=Ne;if(Fe!==null&&(Lt=V.get(Fe),_t=we,_t.setIndex(Lt)),se.isMesh)ue.wireframe===!0?(me.setLineWidth(ue.wireframeLinewidth*Ge()),_t.setMode(W.LINES)):_t.setMode(W.TRIANGLES);else if(se.isLine){let Xe=ue.linewidth;Xe===void 0&&(Xe=1),me.setLineWidth(Xe*Ge()),se.isLineSegments?_t.setMode(W.LINES):se.isLineLoop?_t.setMode(W.LINE_LOOP):_t.setMode(W.LINE_STRIP)}else se.isPoints?_t.setMode(W.POINTS):se.isSprite&&_t.setMode(W.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Js("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))_t.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Xe=se._multiDrawStarts,Et=se._multiDrawCounts,dt=se._multiDrawCount,yn=Fe?V.get(Fe).bytesPerElement:1,Ls=ce.get(ue).currentProgram.getUniforms();for(let _n=0;_n<dt;_n++)Ls.setValue(W,"_gl_DrawID",_n),_t.render(Xe[_n]/yn,Et[_n])}else if(se.isInstancedMesh)_t.renderInstances(at,Pt,se.count);else if(le.isInstancedBufferGeometry){let Xe=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Et=Math.min(le.instanceCount,Xe);_t.renderInstances(at,Pt,Et)}else _t.render(at,Pt)};function jn(P,ie,le){P.transparent===!0&&P.side===At&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,Oo(P,ie,le),P.side=Hn,P.needsUpdate=!0,Oo(P,ie,le),P.side=At):Oo(P,ie,le)}this.compile=function(P,ie,le=null){le===null&&(le=P),v=oe.get(le),v.init(ie),w.push(v),le.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(v.pushLight(se),se.castShadow&&v.pushShadow(se))}),P!==le&&P.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(v.pushLight(se),se.castShadow&&v.pushShadow(se))}),v.setupLights();let ue=new Set;return P.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Te=se.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){let ze=Te[Ue];jn(ze,le,se),ue.add(ze)}else jn(Te,le,se),ue.add(Te)}),v=w.pop(),ue},this.compileAsync=function(P,ie,le=null){let ue=this.compile(P,ie,le);return new Promise(se=>{function Te(){if(ue.forEach(function(Ue){ce.get(Ue).currentProgram.isReady()&&ue.delete(Ue)}),ue.size===0){se(P);return}setTimeout(Te,10)}ae.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let On=null;function $p(P){On&&On(P)}function vh(){Ji.stop()}function yh(){Ji.start()}let Ji=new Md;Ji.setAnimationLoop($p),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(P){On=P,Me.setAnimationLoop(P),P===null?Ji.stop():Ji.start()},Me.addEventListener("sessionstart",vh),Me.addEventListener("sessionend",yh),this.render=function(P,ie){if(ie!==void 0&&ie.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(ie),ie=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,ie,M),v=oe.get(P,w.length),v.init(ie),w.push(v),_e.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),X.setFromProjectionMatrix(_e,Vn,ie.reversedDepth),ne=this.localClippingEnabled,Y=ye.init(this.clippingPlanes,ne),_=$.get(P,y.length),_.init(),y.push(_),Me.enabled===!0&&Me.isPresenting===!0){let Te=S.xr.getDepthSensingMesh();Te!==null&&Wc(Te,ie,-1/0,S.sortObjects)}Wc(P,ie,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(J,k),Ae=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ae&&fe.addToRenderList(_,P),this.info.render.frame++,Y===!0&&ye.beginShadows();let le=v.state.shadowsArray;he.render(le,P,ie),Y===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=_.opaque,se=_.transmissive;if(v.setupLights(),ie.isArrayCamera){let Te=ie.cameras;if(se.length>0)for(let Ue=0,ze=Te.length;Ue<ze;Ue++){let Fe=Te[Ue];bh(ue,se,P,Fe)}Ae&&fe.render(P);for(let Ue=0,ze=Te.length;Ue<ze;Ue++){let Fe=Te[Ue];_h(_,P,Fe,Fe.viewport)}}else se.length>0&&bh(ue,se,P,ie),Ae&&fe.render(P),_h(_,P,ie);M!==null&&A===0&&(Z.updateMultisampleRenderTarget(M),Z.updateRenderTargetMipmap(M)),P.isScene===!0&&P.onAfterRender(S,P,ie),j.resetDefaultState(),I=-1,F=null,w.pop(),w.length>0?(v=w[w.length-1],Y===!0&&ye.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function Wc(P,ie,le,ue){if(P.visible===!1)return;if(P.layers.test(ie.layers)){if(P.isGroup)le=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ie);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){ue&&Le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_e);let Ue=L.update(P),ze=P.material;ze.visible&&_.push(P,Ue,ze,le,Le.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){let Ue=L.update(P),ze=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Le.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Le.copy(Ue.boundingSphere.center)),Le.applyMatrix4(P.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let Fe=Ue.groups;for(let qe=0,je=Fe.length;qe<je;qe++){let He=Fe[qe],at=ze[He.materialIndex];at&&at.visible&&_.push(P,Ue,at,le,Le.z,He)}}else ze.visible&&_.push(P,Ue,ze,le,Le.z,null)}}let Te=P.children;for(let Ue=0,ze=Te.length;Ue<ze;Ue++)Wc(Te[Ue],ie,le,ue)}function _h(P,ie,le,ue){let{opaque:se,transmissive:Te,transparent:Ue}=P;v.setupLightsView(le),Y===!0&&ye.setGlobalState(S.clippingPlanes,le),ue&&me.viewport(O.copy(ue)),se.length>0&&Fo(se,ie,le),Te.length>0&&Fo(Te,ie,le),Ue.length>0&&Fo(Ue,ie,le),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function bh(P,ie,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ue.id]===void 0&&(v.state.transmissionRenderTarget[ue.id]=new Gt(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?qn:Xn,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Te=v.state.transmissionRenderTarget[ue.id],Ue=ue.viewport||O;Te.setSize(Ue.z*S.transmissionResolutionScale,Ue.w*S.transmissionResolutionScale);let ze=S.getRenderTarget(),Fe=S.getActiveCubeFace(),qe=S.getActiveMipmapLevel();S.setRenderTarget(Te),S.getClearColor(R),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),Ae&&fe.render(le);let je=S.toneMapping;S.toneMapping=Ai;let He=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),v.setupLightsView(ue),Y===!0&&ye.setGlobalState(S.clippingPlanes,ue),Fo(P,le,ue),Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te),ae.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let vt=0,Pt=ie.length;vt<Pt;vt++){let Lt=ie[vt],{object:_t,geometry:Xe,material:Et,group:dt}=Lt;if(Et.side===At&&_t.layers.test(ue.layers)){let yn=Et.side;Et.side=sn,Et.needsUpdate=!0,Mh(_t,le,ue,Xe,Et,dt),Et.side=yn,Et.needsUpdate=!0,at=!0}}at===!0&&(Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te))}S.setRenderTarget(ze,Fe,qe),S.setClearColor(R,q),He!==void 0&&(ue.viewport=He),S.toneMapping=je}function Fo(P,ie,le){let ue=ie.isScene===!0?ie.overrideMaterial:null;for(let se=0,Te=P.length;se<Te;se++){let Ue=P[se],{object:ze,geometry:Fe,group:qe}=Ue,je=Ue.material;je.allowOverride===!0&&ue!==null&&(je=ue),ze.layers.test(le.layers)&&Mh(ze,ie,le,Fe,je,qe)}}function Mh(P,ie,le,ue,se,Te){P.onBeforeRender(S,ie,le,ue,se,Te),P.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),se.onBeforeRender(S,ie,le,ue,P,Te),se.transparent===!0&&se.side===At&&se.forceSinglePass===!1?(se.side=sn,se.needsUpdate=!0,S.renderBufferDirect(le,ie,ue,se,P,Te),se.side=Hn,se.needsUpdate=!0,S.renderBufferDirect(le,ie,ue,se,P,Te),se.side=At):S.renderBufferDirect(le,ie,ue,se,P,Te),P.onAfterRender(S,ie,le,ue,se,Te)}function Oo(P,ie,le){ie.isScene!==!0&&(ie=Ce);let ue=ce.get(P),se=v.state.lights,Te=v.state.shadowsArray,Ue=se.state.version,ze=D.getParameters(P,se.state,Te,ie,le),Fe=D.getProgramCacheKey(ze),qe=ue.programs;ue.environment=P.isMeshStandardMaterial?ie.environment:null,ue.fog=ie.fog,ue.envMap=(P.isMeshStandardMaterial?b:E).get(P.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&P.envMap===null?ie.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",Ke),qe=new Map,ue.programs=qe);let je=qe.get(Fe);if(je!==void 0){if(ue.currentProgram===je&&ue.lightsStateVersion===Ue)return wh(P,ze),je}else ze.uniforms=D.getUniforms(P),P.onBeforeCompile(ze,S),je=D.acquireProgram(ze,Fe),qe.set(Fe,je),ue.uniforms=ze.uniforms;let He=ue.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(He.clippingPlanes=ye.uniform),wh(P,ze),ue.needsLights=em(P),ue.lightsStateVersion=Ue,ue.needsLights&&(He.ambientLightColor.value=se.state.ambient,He.lightProbe.value=se.state.probe,He.directionalLights.value=se.state.directional,He.directionalLightShadows.value=se.state.directionalShadow,He.spotLights.value=se.state.spot,He.spotLightShadows.value=se.state.spotShadow,He.rectAreaLights.value=se.state.rectArea,He.ltc_1.value=se.state.rectAreaLTC1,He.ltc_2.value=se.state.rectAreaLTC2,He.pointLights.value=se.state.point,He.pointLightShadows.value=se.state.pointShadow,He.hemisphereLights.value=se.state.hemi,He.directionalShadowMap.value=se.state.directionalShadowMap,He.directionalShadowMatrix.value=se.state.directionalShadowMatrix,He.spotShadowMap.value=se.state.spotShadowMap,He.spotLightMatrix.value=se.state.spotLightMatrix,He.spotLightMap.value=se.state.spotLightMap,He.pointShadowMap.value=se.state.pointShadowMap,He.pointShadowMatrix.value=se.state.pointShadowMatrix),ue.currentProgram=je,ue.uniformsList=null,je}function Sh(P){if(P.uniformsList===null){let ie=P.currentProgram.getUniforms();P.uniformsList=mr.seqWithValue(ie.seq,P.uniforms)}return P.uniformsList}function wh(P,ie){let le=ce.get(P);le.outputColorSpace=ie.outputColorSpace,le.batching=ie.batching,le.batchingColor=ie.batchingColor,le.instancing=ie.instancing,le.instancingColor=ie.instancingColor,le.instancingMorph=ie.instancingMorph,le.skinning=ie.skinning,le.morphTargets=ie.morphTargets,le.morphNormals=ie.morphNormals,le.morphColors=ie.morphColors,le.morphTargetsCount=ie.morphTargetsCount,le.numClippingPlanes=ie.numClippingPlanes,le.numIntersection=ie.numClipIntersection,le.vertexAlphas=ie.vertexAlphas,le.vertexTangents=ie.vertexTangents,le.toneMapping=ie.toneMapping}function Jp(P,ie,le,ue,se){ie.isScene!==!0&&(ie=Ce),Z.resetTextureUnits();let Te=ie.fog,Ue=ue.isMeshStandardMaterial?ie.environment:null,ze=M===null?S.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ot,Fe=(ue.isMeshStandardMaterial?b:E).get(ue.envMap||Ue),qe=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,je=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),He=!!le.morphAttributes.position,at=!!le.morphAttributes.normal,vt=!!le.morphAttributes.color,Pt=Ai;ue.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Pt=S.toneMapping);let Lt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,_t=Lt!==void 0?Lt.length:0,Xe=ce.get(ue),Et=v.state.lights;if(Y===!0&&(ne===!0||P!==F)){let Qt=P===F&&ue.id===I;ye.setState(ue,P,Qt)}let dt=!1;ue.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Et.state.version||Xe.outputColorSpace!==ze||se.isBatchedMesh&&Xe.batching===!1||!se.isBatchedMesh&&Xe.batching===!0||se.isBatchedMesh&&Xe.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Xe.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Xe.instancing===!1||!se.isInstancedMesh&&Xe.instancing===!0||se.isSkinnedMesh&&Xe.skinning===!1||!se.isSkinnedMesh&&Xe.skinning===!0||se.isInstancedMesh&&Xe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Xe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Xe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Xe.instancingMorph===!1&&se.morphTexture!==null||Xe.envMap!==Fe||ue.fog===!0&&Xe.fog!==Te||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ye.numPlanes||Xe.numIntersection!==ye.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==je||Xe.morphTargets!==He||Xe.morphNormals!==at||Xe.morphColors!==vt||Xe.toneMapping!==Pt||Xe.morphTargetsCount!==_t)&&(dt=!0):(dt=!0,Xe.__version=ue.version);let yn=Xe.currentProgram;dt===!0&&(yn=Oo(ue,ie,se));let Ls=!1,_n=!1,Cr=!1,Ct=yn.getUniforms(),un=Xe.uniforms;if(me.useProgram(yn.program)&&(Ls=!0,_n=!0,Cr=!0),ue.id!==I&&(I=ue.id,_n=!0),Ls||F!==P){me.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ct.setValue(W,"projectionMatrix",P.projectionMatrix),Ct.setValue(W,"viewMatrix",P.matrixWorldInverse);let hn=Ct.map.cameraPosition;hn!==void 0&&hn.setValue(W,ge.setFromMatrixPosition(P.matrixWorld)),pe.logarithmicDepthBuffer&&Ct.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ct.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),F!==P&&(F=P,_n=!0,Cr=!0)}if(se.isSkinnedMesh){Ct.setOptional(W,se,"bindMatrix"),Ct.setOptional(W,se,"bindMatrixInverse");let Qt=se.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ct.setValue(W,"boneTexture",Qt.boneTexture,Z))}se.isBatchedMesh&&(Ct.setOptional(W,se,"batchingTexture"),Ct.setValue(W,"batchingTexture",se._matricesTexture,Z),Ct.setOptional(W,se,"batchingIdTexture"),Ct.setValue(W,"batchingIdTexture",se._indirectTexture,Z),Ct.setOptional(W,se,"batchingColorTexture"),se._colorsTexture!==null&&Ct.setValue(W,"batchingColorTexture",se._colorsTexture,Z));let Cn=le.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Se.update(se,le,yn),(_n||Xe.receiveShadow!==se.receiveShadow)&&(Xe.receiveShadow=se.receiveShadow,Ct.setValue(W,"receiveShadow",se.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(un.envMap.value=Fe,un.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ie.environment!==null&&(un.envMapIntensity.value=ie.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Fy()),_n&&(Ct.setValue(W,"toneMappingExposure",S.toneMappingExposure),Xe.needsLights&&Qp(un,Cr),Te&&ue.fog===!0&&K.refreshFogUniforms(un,Te),K.refreshMaterialUniforms(un,ue,z,N,v.state.transmissionRenderTarget[P.id]),mr.upload(W,Sh(Xe),un,Z)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(mr.upload(W,Sh(Xe),un,Z),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ct.setValue(W,"center",se.center),Ct.setValue(W,"modelViewMatrix",se.modelViewMatrix),Ct.setValue(W,"normalMatrix",se.normalMatrix),Ct.setValue(W,"modelMatrix",se.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Qt=ue.uniformsGroups;for(let hn=0,Xc=Qt.length;hn<Xc;hn++){let Qi=Qt[hn];de.update(Qi,yn),de.bind(Qi,yn)}}return yn}function Qp(P,ie){P.ambientLightColor.needsUpdate=ie,P.lightProbe.needsUpdate=ie,P.directionalLights.needsUpdate=ie,P.directionalLightShadows.needsUpdate=ie,P.pointLights.needsUpdate=ie,P.pointLightShadows.needsUpdate=ie,P.spotLights.needsUpdate=ie,P.spotLightShadows.needsUpdate=ie,P.rectAreaLights.needsUpdate=ie,P.hemisphereLights.needsUpdate=ie}function em(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(P,ie,le){let ue=ce.get(P);ue.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),ce.get(P.texture).__webglTexture=ie,ce.get(P.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:le,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,ie){let le=ce.get(P);le.__webglFramebuffer=ie,le.__useDefaultFramebuffer=ie===void 0};let tm=W.createFramebuffer();this.setRenderTarget=function(P,ie=0,le=0){M=P,C=ie,A=le;let ue=!0,se=null,Te=!1,Ue=!1;if(P){let Fe=ce.get(P);if(Fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(W.FRAMEBUFFER,null),ue=!1;else if(Fe.__webglFramebuffer===void 0)Z.setupRenderTarget(P);else if(Fe.__hasExternalTextures)Z.rebindTextures(P,ce.get(P.texture).__webglTexture,ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let He=P.depthTexture;if(Fe.__boundDepthTexture!==He){if(He!==null&&ce.has(He)&&(P.width!==He.image.width||P.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(P)}}let qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ue=!0);let je=ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[ie])?se=je[ie][le]:se=je[ie],Te=!0):P.samples>0&&Z.useMultisampledRTT(P)===!1?se=ce.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?se=je[le]:se=je,O.copy(P.viewport),G.copy(P.scissor),H=P.scissorTest}else O.copy(ee).multiplyScalar(z).floor(),G.copy(te).multiplyScalar(z).floor(),H=re;if(le!==0&&(se=tm),me.bindFramebuffer(W.FRAMEBUFFER,se)&&ue&&me.drawBuffers(P,se),me.viewport(O),me.scissor(G),me.setScissorTest(H),Te){let Fe=ce.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe.__webglTexture,le)}else if(Ue){let Fe=ie;for(let qe=0;qe<P.textures.length;qe++){let je=ce.get(P.textures[qe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+qe,je.__webglTexture,le,Fe)}}else if(P!==null&&le!==0){let Fe=ce.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,le)}I=-1},this.readRenderTargetPixels=function(P,ie,le,ue,se,Te,Ue,ze=0){if(!(P&&P.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe){me.bindFramebuffer(W.FRAMEBUFFER,Fe);try{let qe=P.textures[ze],je=qe.format,He=qe.type;if(!pe.textureFormatReadable(je)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(He)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=P.width-ue&&le>=0&&le<=P.height-se&&(P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze),W.readPixels(ie,le,ue,se,De.convert(je),De.convert(He),Te))}finally{let qe=M!==null?ce.get(M).__webglFramebuffer:null;me.bindFramebuffer(W.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,ie,le,ue,se,Te,Ue,ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe)if(ie>=0&&ie<=P.width-ue&&le>=0&&le<=P.height-se){me.bindFramebuffer(W.FRAMEBUFFER,Fe);let qe=P.textures[ze],je=qe.format,He=qe.type;if(!pe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,at),W.bufferData(W.PIXEL_PACK_BUFFER,Te.byteLength,W.STREAM_READ),P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze),W.readPixels(ie,le,ue,se,De.convert(je),De.convert(He),0);let vt=M!==null?ce.get(M).__webglFramebuffer:null;me.bindFramebuffer(W.FRAMEBUFFER,vt);let Pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Kf(W,Pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,at),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Te),W.deleteBuffer(at),W.deleteSync(Pt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,ie=null,le=0){let ue=Math.pow(2,-le),se=Math.floor(P.image.width*ue),Te=Math.floor(P.image.height*ue),Ue=ie!==null?ie.x:0,ze=ie!==null?ie.y:0;Z.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,le,0,0,Ue,ze,se,Te),me.unbindTexture()};let nm=W.createFramebuffer(),im=W.createFramebuffer();this.copyTextureToTexture=function(P,ie,le=null,ue=null,se=0,Te=null){Te===null&&(se!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=se,se=0):Te=0);let Ue,ze,Fe,qe,je,He,at,vt,Pt,Lt=P.isCompressedTexture?P.mipmaps[Te]:P.image;if(le!==null)Ue=le.max.x-le.min.x,ze=le.max.y-le.min.y,Fe=le.isBox3?le.max.z-le.min.z:1,qe=le.min.x,je=le.min.y,He=le.isBox3?le.min.z:0;else{let Cn=Math.pow(2,-se);Ue=Math.floor(Lt.width*Cn),ze=Math.floor(Lt.height*Cn),P.isDataArrayTexture?Fe=Lt.depth:P.isData3DTexture?Fe=Math.floor(Lt.depth*Cn):Fe=1,qe=0,je=0,He=0}ue!==null?(at=ue.x,vt=ue.y,Pt=ue.z):(at=0,vt=0,Pt=0);let _t=De.convert(ie.format),Xe=De.convert(ie.type),Et;ie.isData3DTexture?(Z.setTexture3D(ie,0),Et=W.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(Z.setTexture2DArray(ie,0),Et=W.TEXTURE_2D_ARRAY):(Z.setTexture2D(ie,0),Et=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ie.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,ie.unpackAlignment);let dt=W.getParameter(W.UNPACK_ROW_LENGTH),yn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ls=W.getParameter(W.UNPACK_SKIP_PIXELS),_n=W.getParameter(W.UNPACK_SKIP_ROWS),Cr=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Lt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,qe),W.pixelStorei(W.UNPACK_SKIP_ROWS,je),W.pixelStorei(W.UNPACK_SKIP_IMAGES,He);let Ct=P.isDataArrayTexture||P.isData3DTexture,un=ie.isDataArrayTexture||ie.isData3DTexture;if(P.isDepthTexture){let Cn=ce.get(P),Qt=ce.get(ie),hn=ce.get(Cn.__renderTarget),Xc=ce.get(Qt.__renderTarget);me.bindFramebuffer(W.READ_FRAMEBUFFER,hn.__webglFramebuffer),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xc.__webglFramebuffer);for(let Qi=0;Qi<Fe;Qi++)Ct&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ce.get(P).__webglTexture,se,He+Qi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ce.get(ie).__webglTexture,Te,Pt+Qi)),W.blitFramebuffer(qe,je,Ue,ze,at,vt,Ue,ze,W.DEPTH_BUFFER_BIT,W.NEAREST);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(se!==0||P.isRenderTargetTexture||ce.has(P)){let Cn=ce.get(P),Qt=ce.get(ie);me.bindFramebuffer(W.READ_FRAMEBUFFER,nm),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,im);for(let hn=0;hn<Fe;hn++)Ct?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Cn.__webglTexture,se,He+hn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Cn.__webglTexture,se),un?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qt.__webglTexture,Te,Pt+hn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Qt.__webglTexture,Te),se!==0?W.blitFramebuffer(qe,je,Ue,ze,at,vt,Ue,ze,W.COLOR_BUFFER_BIT,W.NEAREST):un?W.copyTexSubImage3D(Et,Te,at,vt,Pt+hn,qe,je,Ue,ze):W.copyTexSubImage2D(Et,Te,at,vt,qe,je,Ue,ze);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else un?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Et,Te,at,vt,Pt,Ue,ze,Fe,_t,Xe,Lt.data):ie.isCompressedArrayTexture?W.compressedTexSubImage3D(Et,Te,at,vt,Pt,Ue,ze,Fe,_t,Lt.data):W.texSubImage3D(Et,Te,at,vt,Pt,Ue,ze,Fe,_t,Xe,Lt):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Te,at,vt,Ue,ze,_t,Xe,Lt.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Te,at,vt,Lt.width,Lt.height,_t,Lt.data):W.texSubImage2D(W.TEXTURE_2D,Te,at,vt,Ue,ze,_t,Xe,Lt);W.pixelStorei(W.UNPACK_ROW_LENGTH,dt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,yn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ls),W.pixelStorei(W.UNPACK_SKIP_ROWS,_n),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Cr),Te===0&&ie.generateMipmaps&&W.generateMipmap(Et),me.unbindTexture()},this.initRenderTarget=function(P){ce.get(P).__webglFramebuffer===void 0&&Z.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Z.setTextureCube(P,0):P.isData3DTexture?Z.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Z.setTexture2DArray(P,0):Z.setTexture2D(P,0),me.unbindTexture()},this.resetState=function(){C=0,A=0,M=null,me.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Ed=`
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
`;function Cd(s,e,t){let n=t?1024:2048,i=new Gt(n,n/4,{depthBuffer:!1,generateMipmaps:!0,minFilter:rn});e.u.movingMap.value=i.texture;let r=new dn;r.background=new Ee(0);let o=new wi(-8,8,2,-2,0,3);o.position.set(.84,3,.16),o.rotation.x=-Math.PI/2;let a=new st({side:At,depthWrite:!1,depthTest:!1,blending:Ca,blendEquation:Ra,blendSrc:fo,blendDst:fo,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`void main(){
      gl_FragColor=vec4(1.-gl_FragCoord.z,gl_FragCoord.z,1.,1.);
    }`}),c=[];for(let[u,d]of e.groups)if(/^(fridge|freezer|drawer:.+|lift|pillow:.+|kettlebell:.+|ball|chair|bathDoor|closet[LR]|shower)$/.test(u))for(let f of d.children){if(!f.isMesh||f.userData.flag!=="opaque")continue;let x=new Ze(f.geometry,a);x.matrixAutoUpdate=!1,r.add(x),c.push({group:d,source:f,proxy:x,version:-1})}let l=-1,h=new Pe;return u=>{if(t&&u-l<1/35)return;let d=!1;for(let x of c){let{group:g,source:m,proxy:p}=x;g.updateMatrix(),m.updateMatrix(),h.multiplyMatrices(g.matrix,m.matrix);let _=m.geometry.attributes.position.version;x.version===_&&h.elements.every((v,y)=>Math.abs(v-p.matrix.elements[y])<5e-4)||(x.version=_,p.matrix.copy(h),p.matrixWorldNeedsUpdate=!0,d=!0)}if(!d)return;let f=s.getRenderTarget();s.setRenderTarget(i),s.render(r,o),s.setRenderTarget(f),l=u}}var Rd=`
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
`;function Id(s,e,t){let n=new rt,i=new Float32Array((t?1300:2800)*3),r=7;function o(){return r=r*16807%2147483647,r/2147483647}for(let l=0;l<i.length;l+=3)i[l]=(l%2?-6.21:4.03)+3.78*o(),i[l+1]=2.55*o(),i[l+2]=2.82*o()-1.21;n.setAttribute("position",new We(i,3));let a=new st({transparent:!0,depthWrite:!1,blending:ms,uniforms:{time:e.time,day:e.day,dusk:e.dusk,solar:e.solar,blinds:e.blinds,projector:e.projector,air:e.air},vertexShader:`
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
${Ed}
${Rd}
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
}`;function Pd(s){let e=r=>({value:r}),t={floodMap:null,floodGrid:new Ye,submerged:0,roomImage:null,capture:0,bounds:new Ye,origin:new B,ceilingMap:s.get("overhead"),lampMap:s.get("task"),coreMap:s.get("interior"),tintMap:s.get("bleed"),skyMap:s.get("sky"),solar:new ke(1,.5),tvLight:new Ee(0),movingMap:null,film:null,projector:0,breeze:new B,time:0,day:1,dusk:0,air:1,fire:0,fridge:0,monitors:1,hue:new ke(1,1),candles:[new Ye,new Ye],switches:new Ye(1,1,1,0),lamps:new Ye(1,1,1,1),extra:new B(1,1,1),blinds:new Ye(.46,1,.18,.21),cloud:new ke(.92,1),sunlight:s.get("sun.jpg"),shadows:s.get("shade.jpg")},n=Object.fromEntries(Object.entries(t).map(([r,o])=>[r,e(o)]));function i(r,o,a){let c=a==="glass",l={"burgundy.webp":.0013,"corduroy.webp":.0021,"oak.webp":.0015,"walnut.webp":.0013,"duvet.webp":.0023,"olive.webp":.0018,"rattan.webp":.0015,"brick.webp":.002,"tile.webp":8e-4,"art-kilim_rug.webp":.0013}[o]||0,h=o?{TEXTURED:1}:{};o==="sticker_linen.webp"&&(h.SHADE=1),(["duvet.webp","corduroy.webp","burgundy.webp","olive.webp","heather.webp"].includes(o)||o.endsWith("_flannel.webp"))&&(h.TEXTILE=1);let u=new st({vertexShader:Oy,fragmentShader:By,side:At,transparent:c,depthWrite:!c,defines:h,uniforms:{...n,relief:e(l),surface:e(s.get(o)),alpha:e(c?.21:1),outside:e(+(r==="outside")),glow:e(0)}});return c&&(u.forceSinglePass=!0),u}return{u:n,paint:i}}var Dd=s=>"./assets/"+s+"?v=13";async function Ud(s){let e=await fetch(Dd(s));if(!e.ok)throw new Error(s+" "+e.status);return e}async function Ld(s){let e=await Ud(s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Nd(s,e){let t=new Map,n=new Map,i=new Map,r=new fs,o=Ld("flat.bin"),a=Ld("bounce.bin"),[c,l]=await Promise.all(["flat.json","survey.json"].map(async v=>(await Ud(v)).json())),h=new Set(["sun.jpg","shade.jpg",...c.batches.map(v=>v[2]).filter(Boolean)]),u=Promise.all([...h].map(async v=>{let y=await r.loadAsync(Dd(v));v.endsWith(".jpg")?y.flipY=!1:(y.colorSpace=mt,y.wrapS=y.wrapT=$n,y.anisotropy=4),t.set(v,y),e(.12+.52*t.size/h.size)})),[d,f]=await Promise.all([o,a,u]),x=4260*32*4;if(f.byteLength!==5*x)throw new Error("Bad light volume");for(let[v,y]of["overhead","task","interior","sky","bleed"].entries()){let w=new er(new Uint8Array(f,v*x,x),142,30,32);w.format=on,w.minFilter=w.magFilter=wt,w.needsUpdate=!0,t.set(y,w)}e(.7);let{u:g,paint:m}=Pd(t),p=0;function _(v,y,w=1){let S=new v(y*w),T=new Uint8Array(S.buffer),C=w*v.BYTES_PER_ELEMENT,A=new Uint8Array(d,p,T.length);p+=T.length;let M=0;for(let I=0;I<C;I++)for(let F=I;F<T.length;F+=C)T[F]=A[M++];for(let I=w;I<S.length;I++)S[I]+=S[I-w];return S}for(let[v,y,w,S,T,C,A,M]of c.batches){let I=new rt,F=_(Uint16Array,T,3),O=new Float32Array(3*T);for(let N=0;N<O.length;N++)O[N]=A[N%3]+M[N%3]*F[N]/65535;I.setAttribute("position",new We(O,3)),I.setAttribute("normal",new We(_(Int8Array,T,3),3,!0));let G=_(Uint16Array,T,2);I.setAttribute("uv",new Xr(G,2)),I.setAttribute("island",new We(_(Uint16Array,T,2),2,!0));let H=new Vi(_(Uint8Array,T,12),12);["paint","finish","transport","visibility"].forEach((N,z)=>{I.setAttribute(N,new Gi(H,3,z*3,!0))}),I.setIndex(new We(_(T<65536?Uint16Array:Uint32Array,C),1)),I.computeBoundingSphere();let R=new Ze(I,m(v,w,S));R.name=y,R.userData={file:w,flag:S,zone:v};let q=y?n:i,U=y||v;if(!q.has(U)){let N=new Ut;N.name=U,q.set(U,N),s.add(N)}q.get(U).add(R)}if(p!==d.byteLength)throw new Error("Mismatched geometry index");for(let[v,y]of n){c.pivots[v]?y.position.fromArray(c.pivots[v]):new $e().setFromObject(y).getCenter(y.position);for(let w of y.children)w.position.copy(y.position).negate();y.userData.origin=y.position.clone()}return s.updateMatrixWorld(),{groups:n,rooms:i,u:g,survey:l}}function Fd(s,e,t,n,i){let r=()=>new ir(i?96:192,{generateMipmaps:!0,minFilter:rn,magFilter:wt}),o=r(),a=r(),c=new nr(.055,44,a);c.coordinateSystem=s.coordinateSystem,c.updateCoordinateSystem();for(let m of c.children)m.userData.reflection=!0;let l=[[-6.16,-3.5,-1.34,1.6,-4.8,1.38,.2],[-3.5,-.8,-1.33,1.52,-2.11,1.38,.06],[-.72,1.41,-1.2,.25,.14,1.36,-.26],[-.82,1.48,.28,1.26,.68,1.41,.87],[1.48,4,-1.35,1.26,2.55,1.48,.27],[4,7.8,-.93,1.63,6.25,1.46,.05]],h=0,u="",d="",f=null,x=!1,g=-1;return(m,p)=>{let{x:_,z:v}=t.position,y=_<-3.5?0:_<-.79?1:_<1.48?v<.28?2:3:_<4?4:5,w=l[y],S=[y,Math.round(8*n.day.value),Math.round(8*n.dusk.value),...Object.values(p.lights),...Object.values(p.lamps),p.monitors,p.hues.L,p.hues.R,...p.candles.list.map(C=>C.on),p.screens.getMode(),p.projector,...p.drawers,p.lift,p.fridge,p.freezer,p.shower,p.bathDoor,p.closetL,p.closetR,...Object.values(p.blinds)].join("/");if(d!==S&&(h=0,d=S,g=m,(!p.anyLight()||f!==w)&&(n.capture.value=0)),!h){if(u===S){n.capture.value=1;return}if(m-g<(x?.29:.09))return;f=w,c.position.set(...f.slice(4)),c.updateMatrixWorld(!0)}let T=n.capture.value;n.capture.value=0,a.texture.generateMipmaps=h===5,s.setRenderTarget(a,h),s.render(e,c.children[h]),s.setRenderTarget(null),n.capture.value=T,++h===6&&([o,a]=[a,o],n.roomImage.value=o.texture,n.capture.value=1,n.origin.value.copy(c.position),n.bounds.value.set(...f.slice(0,4)),h=0,x=!0,u=d)}}var zy=[["x",-.8,-1.41,.29],["x",1.51,-1.32,.29],["z",.28,-.73,-.6],["z",.28,.04,1.46],["x",4,-1.42,.42],["x",4,1.22,1.7],["x",4.6,-1,.42],["z",.4,4.06,4.53]],ky=[[-6.16,-.96,-.32,1.12],[-6.16,.53,1.23,.85],[7.81,-1.04,-.34,.85],[7.81,.44,1.14,.85]].map(([s,e,t,n])=>new $e(new B(s-.12,n-.05,e-.05),new B(s+.12,2.53,t+.05)));function Vy(s,e,t){let{min:n,max:i}=s;for(let[r,o,a,c]of zy){let l=o-e[r];if(Math.abs(l)<t||(l>0?n[r]<=o:i[r]>=o))continue;let h=l/(n[r]-e[r]),u=l/(i[r]-e[r]),d=r==="x"?"z":"x",f=e[d],x=n[d]-f,g=i[d]-f;if(f+Math.min(x*h,x*u)<=a||f+Math.max(g*h,g*u)>=c)continue;let m=n.y-e.y,p=i.y-e.y;if(e.y+Math.min(m*h,m*u)>.01&&e.y+Math.max(p*h,p*u)<2.805)return!0}return!1}function Gy(s){let{index:e,attributes:{position:t}}=s,n=e.count>9e4?3750:e.count,i=[],r=e.array,o=t.array;for(let a=0;a<e.count;a+=n){let c=Math.min(n,e.count-a),l=new $e,{min:h,max:u}=l;for(let d=a;d<a+c;d++){let f=r[d]*3,x=o[f],g=o[f+1],m=o[f+2];h.x=Math.min(x,h.x),h.y=Math.min(g,h.y),h.z=Math.min(m,h.z),u.x=Math.max(x,u.x),u.y=Math.max(g,u.y),u.z=Math.max(m,u.z)}i.push({start:a,count:c,box:l.expandByScalar(.05)})}return i}function Od(s,e,t){let n=new Qn,i=new Pe,r=[];for(let[d,f]of t.rooms)if(d!=="shell")for(let x of f.children){let g=x.geometry;if(!g?.index||g.groups.length||x.material.transparent||Array.isArray(x.material)||g.attributes.position.isInterleavedBufferAttribute||g.attributes.position.itemSize!==3)continue;let m=Gy(g),p=()=>({ranges:m.map(()=>({start:0,count:0,materialIndex:0})),groups:[]});r.push({mesh:x,zone:d,parts:m,main:p(),nested:p(),all:g.groups,material:[x.material]})}let o=[];for(let[d,f]of t.groups)d.startsWith("mirror:")&&o.push({mesh:f,box:new $e().setFromObject(f).expandByScalar(.04)});let a=[],c=[];function l(){for(let d of a)d.visible=!0;for(let d of c)d.mesh.material=d.material[0],d.mesh.geometry.groups=d.all;a.length=c.length=0}let h=s.onBeforeRender,u=s.onAfterRender;s.onBeforeRender=function(d,f,x,g){l(),h.call(this,d,f,x,g);let m=x===e,p=x.userData.reflection===!0;if(!m&&!p||f.overrideMaterial)return;let _=x.position,v=x.projectionMatrix;n.setFromProjectionMatrix(i.multiplyMatrices(v,x.matrixWorldInverse),d.coordinateSystem);let y=m?.035+e.near*Math.hypot(1,1/v.elements[0],1/v.elements[5]):0,w=m?T=>n.intersectsBox(T)&&!Vy(T,_,y):T=>n.intersectsBox(T),S=!m||_.x<-6.15+y||_.x>7.8-y||_.y<y||_.y>2.81-y||_.z<-1.35||_.z>1.63||ky.some(w);if(m)for(let T of o)T.mesh.visible&&!w(T.box)&&(T.mesh.visible=!1,a.push(T.mesh));for(let T of r){let{mesh:C,zone:A,parts:M}=T;if(!C.visible)continue;let{ranges:I,groups:F}=m?T.main:T.nested;if(F.length=0,A!=="outside"||S){let O=null;for(let G of M)w(G.box)&&((!O||G.start-O.start-O.count>3750)&&(O=I[F.length],O.start=G.start,O.count=0,F.push(O)),O.count=G.start+G.count-O.start)}F.length?(F.length>1||F[0].count!==C.geometry.index.count)&&(C.geometry.groups=F,C.material=T.material,c.push(T)):(C.visible=!1,a.push(C))}},s.onAfterRender=function(d,f,x){l(),u.call(this,d,f,x)}}var Bd=.0025000000000000005,Ss=1/60,{max:an,min:cn,abs:pu,round:Ri,floor:mu,sqrt:Hy}=Math;function Wy(s,e){if(s<-6.155||s>7.804)return 3;if(s<-.85){let t=cn(1,an(0,(s+2.22)/.84)),n=s<-4.69?-1.343:s<-3.5?-.92:-1.333;return e<n||e>1.604-.342*t*t*(3-2*t)?3:s<-5.81&&e>-.28&&e<.6?.685:s>=-3.5&&e<-.68?s<-2.86?1.84:s>=-2.55&&s<-1.8?.965:.94:s>-1.47&&e<.34?.94:0}return s<1.54?e>1.262?3:e>.31?0:e>.24?s>-.58&&s<.01?.0165:3:e<-1.2||s<-.71||s>1.41?3:s>=.677?.4805:s>-.074&&s<.61&&e<-.68?.843:s>-.51&&s<-.09&&e<-.46?e<-.94?.84:.44:.004:s<3.96?e>1.262||e<-1.349?3:s<1.93&&e>-.71&&e<.32?.99:0:s<4.04?e>.44&&e<1.2?.008:3:e>1.628||e<(s<4.65?.44:s<7.56?-.918:-1.12)?3:s<4.61&&e>1.24?.54:s>4.66&&s<5.1&&e>1.36?.465:s>5.17&&s<5.67&&e>1.18?.58:0}function zd(){let s=()=>new Float32Array(19596),e=s(),t=s(),n=s(),i=s(),r=s(),o=s(),a=s(),c=[],l=[],h=[],u=[],d=Ri((.25- -1.45)/.05);for(let O=0,G=0;O<69;O++)for(let H=0;H<284;H++,G++)if(e[G]=Wy(-6.25+H*.05,-1.45+O*.05),e[G]!==3&&(c.push(G),e[G-1]<3&&l.push(G-1),e[G-284]<3)){let R=-6.25+H*.05;(O===d+1&&R>-.58&&R<.01?u:h).push(G-284)}let f=Uint16Array.from(c),x=Uint16Array.from(l),g=Uint16Array.from(h),m=Uint16Array.from(u),p=s(),_=0,v=!1,y=!1;function w(){_=0,v=y=!1,t.set(e);for(let O of[n,i,o,a,r,p])O.fill(0)}w();function S(O,G,H){if(!(H>0))return;let R=Ri((O- -6.25)/.05),q=Ri((G- -1.45)/.05);if(R<0||q<0||R>=284||q>=69)return;let U=q*284+R;if(e[U]===3)return;let N=0;for(let z=0;z<2;z++)for(let J=-4;J<=4;J++)for(let k=-4;k<=4;k++){let ee=17-k*k-J*J,te=U+J*284+k;ee<=0||!(e[te]<=e[U]+.002)||(z?p[te]+=H*ee/(Bd*N):N+=ee)}v=y=!0}function T(O,G,H){let R=Ri((O- -6.25)/.05),q=Ri((G- -1.45)/.05);if(!v||!(H>0)||R<0||q<0||R>=284||q>=69)return 0;let U=e[q*284+R],N=0;for(let z=0;z<2;z++)for(let J=-3;J<=3;J++)for(let k=-3;k<=3;k++){let ee=(q+J)*284+R+k;if(k*k+J*J>9||!(e[ee]<3))continue;let te=t[ee]-an(U,e[ee]);te<=0||(z?t[ee]-=te*cn(1,H/N):N+=te*Bd)}return cn(N,H)}function C(O,G,H){for(let R=0;R<O.length;R++){let q=O[R],U=q+G,N=t[q],z=t[U],J=an(e[q],e[U]),k=an(N,z)-J;if(k<=0){H[q]=0;continue}let ee=N-z,te=H[q]*.993+9.81*Ss/.05*cn(.25,k)*ee;te=cn(an(0,N-J)*.74,an(-an(0,z-J)*.74,te)),H[q]=te;let re=Ss/.05*te;r[q]-=re,r[U]+=re}}function A(O){let G=cn(1,pu(O)/1.52);for(let H=0;H<m.length;H++){let R=m[H],q=R+284,U=t[R]-t[q],N=an(t[R],t[q])-e[R],z=cn(N,.022+.018*N+.12*an(0,N-1.6)),J=Math.sign(U)*cn(pu(U)*.74,.74*z*Hy(19.62*pu(U))),k=a[R]*.993+9.81*Ss/.05*cn(.25,N)*U,ee=J+(k-J)*G,te=cn(.74*(t[R]-e[R]),an(-.74*(t[q]-e[q]),ee));a[R]=te,r[R]-=te*Ss/.05,r[q]+=te*Ss/.05}}function M(O,G=0){if(!v)return;_+=3*cn(O,.25);let H=mu(_/Ss);if(H){_-=H*Ss;for(let R=0;R<H;R++){C(x,1,o),C(g,284,a),A(G);for(let q=0;q<f.length;q++){let U=f[q],N=y?p[U]/H:0;t[U]=cn(2.65,an(e[U],t[U]+r[U]+N)),r[U]=0}}y&&(p.fill(0),y=!1);for(let R=0;R<f.length;R++){let q=f[R],U=t[q]-e[q],N=U>0?.5/an(.005,U):0;n[q]=(o[q]+o[q-1])*N,i[q]=(a[q]+a[q-284])*N}}}function I(O,G,H){let R=(O- -6.25)/.05,q=(G- -1.45)/.05,U=mu(R),N=mu(q),z=0,J=0,k=0,ee=0,te=0;if(v&&U>=0&&N>=0&&U<283&&N<68)for(let re=0;re<2;re++)for(let X=0;X<2;X++){let Y=(N+re)*284+U+X;if(t[Y]<=e[Y])continue;let ne=(X?R-U:1-R+U)*(re?q-N:1-q+N);z+=ne,J+=t[Y]*ne,te+=(t[Y]-e[Y])*ne,k+=n[Y]*ne,ee+=i[Y]*ne}return H.level=z?J/z:0,H.depth=z?te/z:0,H.vx=z?k/z:0,H.vz=z?ee/z:0,H}function F(O,G,H){if(!v)return;let R=(O- -6.25)/.05,q=(G- -1.45)/.05;for(let U=an(0,Ri(q)-3);U<=cn(67,Ri(q)+3);U++)for(let N=an(0,Ri(R)-3);N<=cn(282,Ri(R)+3);N++){let z=U*284+N,J=cn(.25,t[z]-e[z]);if(J<=0)continue;let k=N-R,ee=U-q,te=J*H*an(0,1-(k*k+ee*ee)/9);e[z+1]<3&&(o[z]+=te*(k+.5)),e[z+284]<3&&(a[z]+=te*(ee+.5))}}return{nx:284,nz:69,step:.05,x0:-6.25,z0:-1.45,bed:e,level:t,vx:n,vz:i,add:S,remove:T,update:M,reset:w,sample:I,disturb:F,get wet(){return v}}}var Ii=class s extends Ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new yt;let n=this,i=t.color!==void 0?new Ee(t.color):new Ee(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new fn,u=new B,d=new B,f=new B,x=new Pe,g=new B(0,0,-1),m=new Ye,p=new B,_=new B,v=new Ye,y=new Pe,w=this.camera,S=new Gt(r,o,{samples:l,type:qn}),T=new st({name:c.name!==void 0?c.name:"unspecified",uniforms:dr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(C,A,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),x.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),x.extractRotation(M.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(x),w.up.reflect(u),w.lookAt(_),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=w.projectionMatrix;v.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],v.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],v.z=-1,v.w=(1+F.elements[10])/F.elements[14],m.multiplyScalar(2/m.dot(v)),F.elements[2]=m.x,F.elements[6]=m.y,F.elements[10]=m.z+1-a,F.elements[14]=m.w,n.visible=!1;let O=C.getRenderTarget(),G=C.xr.enabled,H=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(A,w),C.xr.enabled=G,C.shadowMap.autoUpdate=H,C.setRenderTarget(O);let R=M.viewport;R!==void 0&&C.state.viewport(R),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Ii.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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
`;function kd(s,e,t,n,i,r){let{nx:o,nz:a,step:c,x0:l,z0:h,bed:u,level:d,vx:f,vz:x}=t,g=new nn(c*(o-1),c*(a-1),o-1,a-1);g.rotateX(-Math.PI/2).translate(l+c*(o-1)/2,0,h+c*(a-1)/2),g.setAttribute("depth",new We(new Float32Array(o*a),1)),g.setAttribute("current",new We(new Float32Array(o*a*2),2));let{position:m,normal:p,depth:_,current:v}=g.attributes,y=Math.round((.25-h)/c)*o;for(let N=0;N<o;N++){let z=m.getX(N);z<-.62||z>.04||(m.setZ(y+N,.261),m.setZ(y+o+N,.281))}for(let N of[m,p,_,v])N.setUsage(Bt);g.computeBoundingSphere(),g.boundingSphere.radius+=2.75;let w=new Hi(new Float32Array(o*a),o,a,hr,gn);n.floodMap.value=w,n.floodGrid.value.set(l,h,1/c,0);let S=new Ii(new nn(1,1),{textureWidth:r?336:688,textureHeight:r?452:432,multisample:0,clipBias:2e-4});S.rotation.x=-Math.PI/2,S.camera.userData.reflection=!0;let T={clock:n.time,light:{value:1},hasScene:{value:0},backgroundImage:{value:null},planar:{value:0},projection:{value:new Pe},reflectionMap:{value:S.getRenderTarget().texture}},C=new st({uniforms:T,vertexShader:Xy,fragmentShader:qy,side:At,transparent:!0,depthWrite:!1});C.forceSinglePass=!0;let A=new Ze(g,C);A.renderOrder=-3,A.visible=!1,s.add(A);let M=-100,I=0,F=!1,O=0,G=[-1,1,-o,o],H=new Pe,R={};A.onBeforeRender=(N,z,J)=>{if(T.planar.value=T.hasScene.value=0,!(J!==e||N.getRenderTarget())){if(I>.003&&Math.abs(I-J.position.y)>.035){let k=I>J.position.y?Math.PI/2:-Math.PI/2,ee=n.time.value;(S.rotation.x!==k||ee-M>(r?.091:.041)||Math.abs(I-S.position.y)>.055)&&(M=ee,A.visible=!1,S.rotation.x=k,S.position.y=I,S.updateMatrixWorld(),S.onBeforeRender(N,z,J),A.visible=!0,H.copy(S.matrixWorld).invert(),T.projection.value.multiplyMatrices(S.material.uniforms.textureMatrix.value,H)),T.planar.value=1}i(N,J,T)}};let q=Yy(s);function U(N,z,J){if(T.light.value=J,A.visible=t.wet,n.floodGrid.value.w=+t.wet,!t.wet)return M=-100,n.submerged.value=0,I=0,F=!1,O=0,q.reset(),0;let k=e.position;t.sample(k.x,k.z,R),I=R.level,(F?k.y>I+.012:k.y<I-.012)&&(F=!F),O=lt.damp(O,+F,14,N),Math.abs(O-+F)<.002&&(O=+F),n.submerged.value=O,q.update(N,z,k,I,O,J);let ee=w.image.data;for(let te=0;te<d.length;te++){let re=d[te],X=re-u[te];if(X<1e-5&&(re=0,u[te]>.005))for(let Y=0;Y<4;Y++){let ne=te+G[Y];if(d[ne]>u[ne]+1e-5){re=d[ne],X=re-u[ne];break}}ee[te]=re,m.array[te*3+1]=re+.0019,_.array[te]=X,v.array[2*te]=f[te],v.array[2*te+1]=x[te]}for(let te=0;te<ee.length;te++){let re=ee[te];p.array[3*te]=((ee[te-1]||re)-(ee[te+1]||re))/(2*c),p.array[3*te+2]=((ee[te-o]||re)-(ee[te+o]||re))/(2*c)}return w.needsUpdate=m.needsUpdate=p.needsUpdate=_.needsUpdate=v.needsUpdate=!0,O}return U}function Yy(s){let t=new Float32Array(1680),n=new rt,i=new We(t,3);n.setAttribute("position",i);let r=new st({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
      }`}),o=new wn(n,r);return o.frustumCulled=!1,o.visible=!1,s.add(o),{reset(){o.visible=!1},update(a,c,l,h,u,d){if(o.visible=u>0,!!o.visible){r.uniforms.strength.value=u*Math.sqrt(d);for(let f=0;f<560;f++){let x=f*2.39996,g=3.1*Math.sqrt(f*.7864%1),m=l.x+g*Math.sin(x)+.026*Math.sin(f+2*c),p=l.z+g*Math.cos(x),_=h-((f*.763-c*(.18+.09*Math.sin(x)))%3+3)%3;i.setXYZ(f,m,_,p)}i.needsUpdate=!0}}}}function Gd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new rt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let x=Vd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Vd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new We(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<t;x++){let g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function xu(s,e){if(e===Xl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fr||e===_o){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===fr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var{sin:Dn,cos:ws,atan2:Hd,hypot:Wd,exp:Zy,max:vu,PI:wo}=Math,{damp:Xd,clamp:qd}=lt,gu=B;function jy(){let i=[];function r(f,x,g,m,p,_,v,y=0,w=0,S=0,T=null,C=12){let A=new _i(1,C,C/2),M=A.attributes.position,I=new Ee(f),F=new We(new Float32Array(M.count*3),3);for(let O=0;O<M.count;O++){let G=M.getX(O),H=M.getY(O),R=M.getZ(O),q=.86+.14*H;F.setXYZ(O,I.r*q,I.g*q,I.b*q),T&&M.setXYZ(O,...T(G,H,R))}T&&A.computeVertexNormals(),A.setAttribute("color",F),A.scale(p,_,v).rotateX(y).rotateY(w).rotateZ(S).translate(x,g,m),i.push(A)}function o(){let f=Gd(i);return i.length=0,f.scale(.001,.001,.001)}r(16766242,0,2,-8,49,41,69,0,0,0,(f,x,g)=>{let m=vu(0,-g)**5;return[f*(1-.31*m),x*(1-.24*m)+m*.86,g-.09*m]},28);for(let f of[-1,1]){r(16756490,40*f,8,-15,11,19,35,.22,-.16*f),r(16768829,42*f,10,-14,11,18,34,.22,-.16*f,0,null,20);for(let x=0;x<3;x++)r(16767518,48*f,4+5*x,-19-x*4,5,5,19,.12+.1*x,-.11*f)}let a=o();r(16766242,0,26,1,40,39,39,0,0,0,(f,x,g)=>[f*(1-.07*x),x,g],28);for(let f of[-1,1])r(16753451,27*f,18,27,8,4,2,0,f*.76),r(2233895,21*f,32,33,5,6.4,3,0,f*.61,0,null,16),r(16775659,21*f-1,34,36,1.5,1.6,1.3);r(16736531,0,20,43,23,6.8,16,0,0,0,(f,x,g)=>[f,x+.42*f*f+.21*g*g,g],20);for(let f of[-1,1])r(11419153,f*6,26,46,1.4,.8,1.9);r(9384477,0,16.7,43,21,1.9,15);let c=o();r(16741396,0,13,43,20,4.3,14,-.04,0,0,null,18);let l=o();r(1848926,1,59,-1,31,6,32,.08,0,.17),r(16776435,0,65,-2,32,10,32,.08,0,.17),r(1451843,0,58,28,24,2.1,12,.09,0,.17),r(16756490,0,63,29,4.5,4.5,2);let h=o();for(let f of[-1,1])r(2233895,22*f,32,35,19,14,4,0,.53*f),r(2504009,23*f,32,38,15,11,3,0,.53*f),r(7577005,21*f,36,41,9,1.5,1,0,.52*f,.28),r(2233895,39*f,34,9,2.3,2.4,23,.12,-.04*f);r(2233895,0,34,42,10,2.1,2.3);let u=o();for(let f=0;f<6;f++)r(16776693,28+8*ws(f*wo/3),51+8*Dn(f*wo/3),16,6,6,4,0,.77);r(16736531,30,53,20,5,5,4);let d=o();return{body:a,head:c,bill:l,hat:h,shades:u,flower:d}}var gr=[1,.71,.64,.93,.8,1,.77],Ky=[[-1.78,.14,.055,-.87],[.35,-.32,.055,-.43],[-2.21,.36,.105,.48],[-.29,.77,.125,-1.7],[-3.71,.19,.15,1.1],[2.15,.65,.17,-1.4],[5.1,.43,.19,-1.2]];function Yd(s,e,t,n=[]){let i=[],r=new Rt({vertexColors:!0,roughness:.29}),o=Object.values(jy()).map(R=>{let q=new pn(R,r,gr.length);return q.count=0,q.frustumCulled=!1,q.visible=!1,q.instanceMatrix.setUsage(Bt),s.add(q),q}),[a,c,l,h,u,d]=o,f=[h,null,d,u,null,h,u],x=new ht,g=new ht,m=new ht;x.add(g),g.add(m),g.position.set(0,.032,.023);let p={},_={},v=new gu,y=new ut,w=new Set,S=s.getObjectByName("bathDoor"),T=0;function C(R,q,U,N){if(e.sample(R,U,_),_.depth<.025||Math.abs(_.level-q)>.14)return!1;for(let z of n)if(z.max.y>q-.02&&z.min.y<q+.11&&R>z.min.x-N&&R<z.max.x+N&&U>z.min.z-N&&U<z.max.z+N)return!1;return!0}function A(R){for(let q of Ky){if(w.has(q))continue;let[U,N,z,J]=q;if(e.sample(U,N,p),!(p.depth<z||!C(U,p.level,N,.075))){w.add(q),i.push({p:new gu(U,p.level-.073,N),v:new gu(0,.9,0),yaw:J,heading:J,turn:R+1.1,splash:R,quack:0}),T=R+1.4,e.disturb(U,N,.13);break}}}function M(R,q,U,N){let{p:z,v:J}=R,k=.083*gr[q];e.sample(z.x,z.z,p),U>=R.turn&&(R.heading+=1.72*Dn(U*2.3+q*7),R.turn=U+1.9+.8*ws(q+U)),R.answer&&U>=R.answer&&(R.answer=0,O(R,.84));let ee=.081+.033*Dn(U*6+q)+.17*R.quack,te=Dn(R.heading)*ee+qd(p.vx,-.48,.48),re=ws(R.heading)*ee+qd(p.vz,-.48,.48);for(let ne of i){if(R===ne)continue;let _e=z.x-ne.p.x,ge=z.z-ne.p.z,Le=vu(.001,Wd(_e,ge));Le<.23&&(te+=_e/Le*(.23-Le)*1.9,re+=ge/Le*(.23-Le)*1.9)}J.x=Xd(J.x,te,3,N),J.z=Xd(J.z,re,3,N);let X=p.level,Y=(X-z.y)*135-13*J.y;if(J.y+=Y*N,z.y+=J.y*N,C(z.x+J.x*N,X,z.z,k)?z.x+=J.x*N:(J.x*=-.65,R.heading=-R.heading),C(z.x,X,z.z+J.z*N,k)?z.z+=J.z*N:(J.z*=-.65,R.heading=wo-R.heading),S&&X<2.1){let ne=ws(S.rotation.y),_e=Dn(S.rotation.y),ge=z.x-S.position.x,Le=z.z-S.position.z,Ce=ne*ge-_e*Le,Ae=_e*ge+ne*Le-.019,Ge=k+.029-Math.abs(Ae);if(Ce>-k&&Ce<.572+k&&Ge>0){let W=Ae<0?-1:1;z.x+=_e*Ge*W,z.z+=ne*Ge*W,R.heading=S.rotation.y+(W>0?0:wo)}}if(Wd(J.x,J.z)>.016){let ne=Hd(J.x,J.z)-R.yaw;R.yaw+=Hd(Dn(ne),ws(ne))*(1-Zy(-4*N))}U>R.splash&&(e.disturb(z.x-k*.7*Dn(R.yaw),z.z-k*.7*ws(R.yaw),.035),R.splash=U+.32),R.quack=vu(0,R.quack-N*1.85)}function I(R,q){if(e.wet){i.length<gr.length&&R>=T&&A(R);for(let U of o)U.count=0;for(let[U,N]of i.entries()){M(N,U,R,q);let z=R*3.7+U*1.7,J=N.quack*Dn(N.quack*wo*4);x.position.copy(N.p),x.position.y+=.004*Dn(z),x.scale.setScalar(gr[U]),x.rotation.set(-N.v.y*.25+.062*Dn(z*.9),N.yaw,.09*Dn(z)+.26*J,"YXZ"),g.rotation.set(-.24*J,.29*Dn(z*.62),.08*ws(z*.74)),m.position.y=-.012*Math.abs(J),x.updateMatrixWorld(),a.setMatrixAt(a.count++,x.matrixWorld),c.setMatrixAt(c.count++,g.matrixWorld),l.setMatrixAt(l.count++,m.matrixWorld);let k=f[U];k&&k.setMatrixAt(k.count++,g.matrixWorld)}for(let U of o)U.visible=U.count>0,U.visible&&(U.instanceMatrix.needsUpdate=!0)}}function F(R,q){let U=-1;for(let[N,z]of i.entries()){if(y.center.copy(z.p),y.center.y+=.034*gr[N],y.radius=.082*gr[N],!R.intersectSphere(y,v))continue;let J=v.distanceTo(R.origin);J<q&&(U=N,q=J)}return U}function O(R,q){R.quack=1,R.v.y=1.29*q,R.heading+=.74,e.disturb(R.p.x,R.p.z,.32*q),t("duck",R.p)}function G(R,q){let U=i[R];if(!U)return;O(U,1),U.answer=0;let N=.31;for(let z of i)z===U||z.p.distanceTo(U.p)>2.7||(z.answer=q+N,N+=.23)}function H(){i.length=0,w.clear(),T=0;for(let R of o)R.visible=!1,R.count=0}return{update:I,reset:H,pick:F,activate:G}}var An={kitchen:{x:-1.15,z:.07,drain:[-1.15,.754,.07],outlet:[-1.124,1.074,.063],sections:[[.743,.213,.203,0],[.918,.213,.203,0],[.94,.22,.21,0]],flow:27e-5,speed:8,radius:.016,spacing:.009},bath:{x:.267,z:-.9,drain:[.267,.71,-.9],outlet:[.267,.912,-.907],sections:[[.702,.022,.022,1],[.706,.076,.054,.86],[.717,.155,.098,.53],[.729,.19,.121,.53],[.75,.218,.135,.53],[.782,.234,.146,.53],[.83,.246,.157,.53],[.839,.25,.162,.53],[.843,.26,.169,.38]],flow:18e-5,speed:7,radius:.014,spacing:.0085},tub:{x:1.0435,z:-.476,drain:[1.05,.1595,-1.013],outlet:[1.05,.573,-1.003],sections:[[.1525,.2925,.6305,0],[.4805,.2925,.6305,0]],flow:45e-5,speed:22,radius:.022,spacing:.014}},{min:ai,max:vr,sqrt:$y,abs:Zd,exp:jd,PI:Kd}=Math,Un=1/120,$d=9.81;function Jy(s,e,t){let n=0,i=s[0][0];for(let[r,o,a,c]of s){let l=c?((e/o)**(2/c)+(t/a)**(2/c))**(c/2):vr(e/o,t/a);if(l<=1)return n?i+(r-i)*(n-1)/(n-l||1):r;n=l,i=r}return i}function Jd(s){let e=An[s],{x:t,z:n,sections:i,spacing:r}=e,[o,a,c]=i.at(-1),l=i[0][0],h=2*Math.ceil(a/r)+1,u=2*Math.ceil(c/r)+1,d=h*u,f=2*a/(h-1),x=2*c/(u-1),g=new Float32Array(d),m=new Float32Array(d),p=new Float32Array(d),_=t-a,v=n-c;for(let R=0;R<u;R++)for(let q=0;q<h;q++)g[q+R*h]=Jy(i,Zd(q*f-a),Zd(R*x-c));let y=[0],w=[l],S=0;for(let R=0;R<i.length;R++){let[q,U,N,z]=i[R],J=4;if(z){J=0;let ee=U,te=0;for(let re=1;re<=12;re++){let X=re*Kd/24,Y=U*Math.cos(X)**z,ne=N*Math.sin(X)**z;J+=2*(ee-Y)*(te+ne)/(U*N),ee=Y,te=ne}}let k=J*U*N;R&&(y.push(y[R-1]+(S+k)*.5*(q-w[R-1])),w.push(q)),S=k}let T=y.at(-1),C={kind:s,nx:h,nz:u,ground:g,h:m,dx:f,dz:x,left:_,back:v,rim:o,floor:l,full:T,reset:I,tick:H,impact:O,open:!1},A=0,M=0;function I(){A=M=0,p.fill(0),m.fill(0),Object.assign(C,{volume:0,level:l,open:!1,outflow:0,spill:0,active:!1})}I();function F(R,q){let U=C.volume+R*q,N=vr(0,C.level-l),z=C.open?.62*Kd*e.radius**2*$y(2*$d*N):0,J=ai(U,R*e.speed*z);C.outflow=J/R;let k=U-J;C.spill=vr(0,k-T)/R,C.volume=ai(T,k);let ee=1;for(;y[ee]<C.volume;)ee++;C.level=w[ee-1]+(w[ee]-w[ee-1])*(C.volume-y[ee-1])/(y[ee]-y[ee-1])}function O(R,q,U,N){let z=(R-_)/f,J=(q-v)/x;if(C.volume===0)return;let k=Math.ceil(2.6*N/ai(f,x)),ee=vr(0,Math.floor(z)-k),te=ai(h-1,Math.ceil(z)+k),re=vr(0,Math.floor(J)-k),X=ai(u-1,Math.ceil(J)+k),Y=0,ne=0;for(let _e=re;_e<=X;_e++)for(let ge=ee;ge<=te;ge++){let Le=ge+_e*h;if(g[Le]>=C.level)continue;let Ce=(((ge-z)*f)**2+((_e-J)*x)**2)/(N*N),Ae=(Ce-1)*jd(-Ce)*U;Y+=Ae,p[Le]+=Ae,ne++}if(ne)for(let _e=re;_e<=X;_e++)for(let ge=ee;ge<=te;ge++){let Le=ge+_e*h;g[Le]<C.level&&(p[Le]-=Y/ne)}M=0}function G(){let R=C.level,q=ai($d*(R-l),.44*(ai(f,x)/Un)**2),U=q*Un/(f*f),N=q*Un/(x*x),z=jd(-Un*(s==="tub"?2.3:3.8)),J=0,k=0;for(let te=0,re=0;te<u;te++)for(let X=0;X<h;X++,re++){if(g[re]>=R){p[re]=m[re]=0;continue}let Y=m[re],ne=X&&g[re-1]<R?m[re-1]:Y,_e=X<h-1&&g[re+1]<R?m[re+1]:Y,ge=te&&g[re-h]<R?m[re-h]:Y,Le=te<u-1&&g[re+h]<R?m[re+h]:Y;p[re]=(p[re]+U*(ne+_e-2*Y)+N*(ge+Le-2*Y))*z,J+=Y+p[re]*Un,k++}let ee=k?J/k:0;for(let te=0;te<d;te++)if(g[te]<R){let re=ai(.014,.87*(R-g[te]));m[te]=ai(re,vr(-re,m[te]+p[te]*Un-ee))}}function H(R,q){A+=ai(R,.25);let U=0,N=0;for(;A>=Un;)F(Un,q),U+=C.spill*Un,C.volume>0&&M<4?(G(),M+=Un):C.active&&(p.fill(0),m.fill(0)),C.active=C.volume>0&&M<4,A-=Un,N+=Un;N&&(C.spill=U/N)}return C}function Qd(s){let e=new ke,t,n;return(i,r,o)=>{o.hasScene.value=0,!(r!==s||i.getRenderTarget()||o.center&&r.position.distanceToSquared(o.center.value)>8)&&(n!==o.clock.value&&(i.getDrawingBufferSize(e),(!t||t.image.width!==e.x||t.image.height!==e.y)&&(t?.dispose(),t=new Jr(e.x,e.y),t.minFilter=t.magFilter=wt),i.state.activeTexture(i.getContext().TEXTURE0),i.copyFramebufferToTexture(t),n=o.clock.value),o.backgroundImage.value=t,o.hasScene.value=1)}}var Qy=`
  attribute float bed;
  varying vec3 world,up;
  varying float depth;
  void main(){
    world=position;
    depth=world.y-bed;
    up=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,e_=`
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
`;function ep(s,e,t,n){let{nx:i,nz:r,dx:o,dz:a,left:c,back:l,ground:h,h:u,kind:d}=e,{x:f,z:x,sections:g,drain:m,outlet:p}=An[d],[,_,v]=g.at(-1),y=new nn(_*2,v*2,i-1,r-1);y.rotateX(-Math.PI/2).translate(f,e.floor,x),y.setAttribute("bed",new We(h,1));let{position:w,normal:S}=y.attributes;w.setUsage(Bt),S.setUsage(Bt);let T=new B(f,(e.rim+e.floor)/2,x);y.boundingSphere=new ut(T,Math.hypot(_,v,T.y-e.floor)+.025);let C={center:{value:T},halfSize:{value:new ke(_,v)},bulb:{value:d==="kitchen"?new B(-1.18,1.44,.22):new B(.26,2.06,-1.05)},jet:{value:new ke(p[0],p[2])},drain:{value:new ke(m[0],m[2])},clock:t.time,roomImage:t.roomImage,capture:t.capture,bounds:t.bounds,origin:t.origin,backgroundImage:{value:null},hasScene:{value:0},light:{value:1},flow:{value:0},suction:{value:0},opacity:{value:0}},A=new st({uniforms:C,vertexShader:Qy,fragmentShader:e_,transparent:!0,depthWrite:!1}),M=new Ze(y,A);M.visible=!1,M.renderOrder=-4,M.onBeforeRender=(O,G,H)=>n(O,H,C),s.add(M);let I=-1,F=!1;return(O,G,H)=>{let{level:R,volume:q,active:U,outflow:N}=e;if(M.visible=q>0&&!H,!q){I=-1;return}C.opacity.value=lt.smoothstep(R-e.floor,0,.004),C.light.value=O,C.flow.value=G;let z=Math.min(1,N/(d==="tub"?.018:.004));if(C.suction.value=z,!U&&!F&&I===R&&z===0)return;F=U||z>0,I=R;for(let k=0,ee=0;k<r;k++)for(let te=0;te<i;te++,ee++){let re=(c+o*te-m[0])**2+(l+a*k-m[2])**2,X=z*.018/(1+re*1200);w.setY(ee,R+u[ee]-X)}let J=w.array;for(let k=0,ee=1;k<r;k++)for(let te=0;te<i;te++,ee+=3){let re=(J[te>0?ee-3:ee]-J[te<i-1?ee+3:ee])/(2*o),X=(J[k>0?ee-3*i:ee]-J[k<r-1?ee+3*i:ee])/(2*a);S.setXYZ((ee-1)/3,re,1,X)}S.needsUpdate=w.needsUpdate=!0}}var{min:yr,max:_r,sin:Yn,cos:br,sqrt:yu}=Math,t_={kitchen:[-1.48,.94,.07,.117,.353,.0022],bath:[.267,.843,-.677,.071,.314,.0011],tub:[.677,.4805,-.147,.081,.407,.01]},n_=`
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
`;function i_(s){return{light:{value:0},time:{value:0},capture:s?.capture||{value:0},roomImage:s?.roomImage||{value:null},origin:s?.origin||{value:new B},bounds:s?.bounds||{value:new Ye}}}function tp(s,e,t,n){let[i,r,o,a,c,l]=t_[e],h=e==="bath",u={},d=e==="kitchen"?[-1.62,.07]:h?[.267,-.55]:[.53,-.147],f=e==="kitchen"?150:h?210:48,x=0,g=e==="kitchen"?.02:h?.006:.025,m=7,p=30,_=7,v=new rt,y=[],w=new We(new Float32Array(p*_*m*3),3);w.setUsage(Bt);let S=new We(new Float32Array(p*_*m*2),2),T=a/.37,C=[];for(let J=0;J<m;J++){let k=.15+.28*Yn(J*2.41)**2,ee=(J-3)*c/m,te=1.6*J,re=.032*Math.abs(J-3);C.push({velocity:k,center:ee,offset:te,delay:re});for(let X=0;X<p;X++)for(let Y=0;Y<_;Y++){let ne=(J*p+X)*_+Y;S.setXY(ne,Y/(_-1),X/(p-1)),Y&&X&&y.push(ne-_-1,ne-_,ne,ne-_-1,ne,ne-1)}}v.setIndex(y),v.setAttribute("position",w),v.setAttribute("uv",S),v.boundingSphere=new ut(new B(i,r/2,o),.65);let A=new st({transparent:!0,depthWrite:!1,side:At,uniforms:i_(t),vertexShader:`
      varying vec3 p;
      varying vec2 coord;
      void main(){
        p=position;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:n_+`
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
      }`});A.forceSinglePass=!0;let M=new Ze(v,A);M.visible=!1,s.add(M);let I=new rt,F=new We(new Float32Array(m*64*6),3).setUsage(Bt);I.setAttribute("position",F),I.boundingSphere=v.boundingSphere;let O=new yi(I,new ei({transparent:!0,opacity:.31,depthWrite:!1}));O.visible=!1,s.add(O);let G=new Float32Array(96),H=0,R=0,q=0;function U(J){let k=_r(0,J*60-R),ee=Math.floor(k),te=(H+G.length-ee)%G.length;return G[te]+(G[(te+G.length-1)%G.length]-G[te])*(k-ee)}function N(J,k,ee,te){k=yr(.1,_r(0,k));let[re,X]=d,Y=n.sample(re,X,u).level,ne=_r(g,yr(r,Y+.002)),_e=yu(2*(r-ne)/9.81);x=ee>0?yr(6,x+k):_r(0,x-k);let ge=1+(f-1)*lt.smoothstep(x,1.25,5.4);if(Y>=r){n.add(re,X,ee*ge*k),M.visible=O.visible=!1,G.fill(0),q=0;return}if(ee>1e-8)q=1.25;else if(q<=0)return;for(q-=k,R+=k*60;R>=1;)H=(H+1)%G.length,G[H]=ee,R--;let Le=0,Ce=0,Ae=!1;for(let{center:Ge,offset:W,velocity:Oe,delay:ae}of C){let pe=i+(h?Ge:-Oe*_e),me=o+(h?Oe*_e:Ge);for(let V=0;V<p;V++){let Q=_r(0,(V-7)/(p-8)),L=_e*Q,D=T*yr(V/7,1)+L+ae,K=U(D);K>0&&(Ae=!0);let $=(J-D)*13+W,oe=yr(1,yu(K/l)),ye=.77+.29*Yn(W)+.19*br(2.47*$)+.17*Yn($),fe=c/m*oe*(1+Q*(ye-1)+.11*Yn($))*(V<7?1.15:1/yu(1+4.5*Q)),Se=yr(0,V/7-1)*a+Oe*L,Ne=Q*(.023*Yn(W+J*2.6-Q*1.7)+.013*br($*.42));for(let we=0;we<_;we++){let De=K>1e-8?we/(_-1)-.5:0,j=.0018*br(De*9+$)+.0014*Yn(De*16+2*$),de=Ge+fe*De+Ne,ve=Se+Q*(j+.009*Yn($*.27))-.006*De*De,Me=r+.0015+oe*(.003+j)*(1-Q)-4.905*L*L;w.setXYZ(Le++,i+(h?de:-ve),Me,o+(h?ve:de))}}let Ie=U(T+_e+ae),ce=.023*Yn(W+J*2.6-1.7)+.013*br(((J-T-_e-ae)*13+W)*.42),Z=pe+(h?ce:0),E=me+(h?0:ce);if(Ie>0){let V=1-_e/.44;n.add(Z+(re-Z)*V,E+(X-E)*V,Ie*k*ge/m)}for(let V=0;V<22;V++){let Q=(J+.0763*V+W)%.24;if(U(T+_e+ae+Q)<l*.008)continue;let L=2.4*V+W,D=.42+.68*Yn(L*17)**2;if(!(Q>2*D/9.81))for(let K=0;K<2;K++){let $=Q+K*.007;F.setXYZ(Ce++,Z+$*.39*br(L),ne+_r(0,$*(D-4.905*$)),E+$*.39*Yn(L))}}let b=(J+.817*W)%.33;if(b<.23&&U(T+_e+ae+b)>l*.06)for(let V=0;V<22;V++)for(let Q=V;Q<=V+1;Q++){let L=Q*Math.PI/11,D=.008+.19*b;F.setXYZ(Ce++,pe+D*br(L),ne+.002,me+D*Yn(L))}}M.visible=Ae,Ae&&(w.needsUpdate=!0,A.uniforms.light.value=te,A.uniforms.time.value=J),O.visible=Ce>0,Ce&&(F.needsUpdate=!0,I.setDrawRange(0,Ce),O.material.color.setRGB(.85*te,.94*te,te))}function z(){G.fill(0),q=R=H=0,M.visible=O.visible=!1,x=0}return{update:N,reset:z,destination:d}}var{sin:Xt,cos:Nn,sqrt:Ec,min:bu,max:np,PI:ip}=Math,{smoothstep:Ts,clamp:s_,damp:sp}=lt,To=2*ip,rp=(s,e)=>(Ec(e*e+19.62*s)-e)/9.81;function Mu(s,e,t){let n=new rt,i=new We(new Float32Array(e*6),3).setUsage(Bt);n.setAttribute("position",i);let r=new yi(n,new ei({transparent:!0,opacity:t,depthWrite:!1}));r.visible=!1,r.frustumCulled=!1,s.add(r);let o=0;return{point(a,c,l){i.setXYZ(o++,a,c,l)},ripple(a,c,l,h){for(let u=0;u<12;u++){let d=u*To/12,f=(u+1)*To/12;i.setXYZ(o++,a+h*Nn(d),c,l+h*Xt(d)),i.setXYZ(o++,a+h*Nn(f),c,l+h*Xt(f))}},draw(a){r.visible=o>0,o&&(n.setDrawRange(0,o),i.needsUpdate=!0,r.material.color.setRGB(a*.86,a*.95,a),o=0)}}}function r_(s,e){let t=Mu(s,2e3,.38),n=Array.from({length:54},(l,h)=>{let u=h<18?1:.9*Ec((h-17)/36),d=h<18?h*To/18:2.39996*h,f=u*Nn(d),x=u*Xt(d),g=1.953+x*.027,m=1.69-.41*x;return{x:1.05+.038*f,y:g,z:-.958+.027*x,vx:.435*f,vy:m,vz:1.53+.41*x}}),i=0,r=-10,o=!1,a=0,c=0;return(l,h,u,d,f)=>{if(d&&(i=a=0,r=-10,o=!1),h!==o&&(h?i=l:r=l,o=h),!h&&l-r>.85)return t.draw(u),0;let x=np(e.level,.154,f),g=0;for(let m=0;m<n.length;m++){let p=n[m];if(p.y<=x){g+=+h;continue}p.end=rp(p.y-x,p.vy),l>=i+p.end&&(h||l<r+p.end)&&(g++,l>=a&&m===c&&(e.impact(p.x+p.vx*p.end,p.z+p.vz*p.end,.24,.027),a=l+.012,c=(c+17)%n.length));for(let v=0;v<24;v++){let y=2.39996*v+m,w=(l+.618*m+(v+.21*Xt(y))*.027)%.648;if(w>l-i||!h&&w<l-r||w>p.end+.115)continue;let S=.017*Xt(89*(l-w)+y),T=w>p.end?.005:.008+.009*Nn(y)**2;for(let C=0;C<2;C++){let A=w+C*T,M=bu(A,p.end),I=A-M;t.point(p.x+(p.vx+S)*M+I*.44*Xt(y),p.y-M*(p.vy+4.905*M)+I*(.6-4.905*I),p.z+(p.vz+S)*M+I*.44*Nn(y))}}let _=(l+m*.107)%.28;x<.16&&m%2===0&&l-i>=p.end+_&&(h||l-r<=p.end+_)&&t.ripple(p.x+p.vx*p.end,x+.001,p.z+p.vz*p.end,.004+.15*_)}return t.draw(u),g/n.length}}function _u(s,e,t,n,i,r){let{outlet:[o,a,c],drain:l}=An[e.kind],h=1.07,u=new Tn(1,1,1,12,32,!0),d=u.attributes.position.setUsage(Bt),f=new We(new Float32Array(3*d.count),3).setUsage(Bt);u.setAttribute("color",f);let x=new Ze(u,new Wt({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}));x.position.set(o,a,c),x.visible=!1,u.boundingSphere=new ut(new B(0,(l[1]-a)/2,0),a-l[1]),s.add(x);let g=Mu(s,100,.68),m=0,p=-10,_=!1,v=0;return(y,w,S,T,C,A)=>{C&&(m=v=0,p=-10,_=!1);let M=np(l[1],e.level,A);if(t&&(t.rotation[n]=sp(t.rotation[n],S?i:0,20,w)),S!==_&&(S?m=y:p=y,_=S),a<=M)return x.visible=!1,g.draw(T),+S;let I=rp(a-M,h);if(!S&&y-p>I+.32)return x.visible=!1,g.draw(T),0;let F=S?0:y-p,O=bu(I,y-m);if(x.visible=F<O,x.visible){for(let H=0;H<=32;H++){let R=F+(O-F)*H/32,q=(y-R)*79,U=R*(h+4.905*R),N=r*Ec(h/(h+9.81*R));for(let z=0;z<=12;z++){let J=z*To/12,k=H*13+z,ee=Xt(J*3+q)+.65*Nn(J*5-q*.79),te=N*(1+.065*ee);d.setXYZ(k,te*Xt(J)+.003*R*Xt(q),-U,te*Nn(J));let re=.44+.49*Nn(3*J+.28*ee)**6+.084*ee;f.setXYZ(k,.69*re,.89*re,re)}}d.needsUpdate=f.needsUpdate=!0,x.material.color.setScalar(T)}let G=y>=m+I&&(S||y<p+I);if(G&&y>=v){let H=Ec(h*h+19.62*(a-M));e.impact(o+.004*Xt(43*y),c+.003*Nn(35*y),H*(.2+.086*Xt(y*23)),r*1.45+.008),v=y+.035+.012*Xt(y*41)}for(let H=0;H<48;H++){let R=2.39996*H,q=(y+.0957*H)%.241,U=.52+.58*Xt(11*H)**2;if(!(q>y-m-I||!S&&q<y-p-I||q>2*U/9.81))for(let N=0;N<2;N++){let z=bu(2*U/9.81,q+N*.007),J=r*.7+(.16+.34*Nn(H)**2)*z;g.point(o+J*Xt(R),M+z*(U-4.905*z),c+J*Nn(R))}}if(e.level-e.floor<.004)for(let H=0;H<3;H++){let R=(y+.09*H)%.27;R<y-m-I&&(S||R>=y-p-I)&&g.ripple(o,M+.002,c,.009+.24*R)}return g.draw(T),+G}}function o_(s,e){let t={spin:{value:0},age:{value:0},light:{value:1}},n=new Ze(new no(0,1,64,25),new st({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));n.rotation.x=-ip/2,s.add(n);let i=Mu(s,180,.75);return(r,o)=>{let a=Ts(r,0,.6)*(1-Ts(r,2.1,3.7)),c=.258+.048*Ts(r,0,.9)-.091*Ts(r,.9,2.45)+.043*Ts(r,2.45,5);e.rotation.x=.51*Ts(r,0,.11)*(1-Ts(r,.18,.48));let l=.084+.62*(c-.24)+.002+.007*a;if(n.position.set(-.301,c,-.695),n.scale.set(l,l*1.33,1),t.age.value=s_(r,0,5),t.spin.value=a,t.light.value=o,a>0)for(let h=0;h<156;h++){let u=(r*.89+.618*h)%1,d=.98-.8*u,f=To*u+h*1.716+Xt(h*9.45)*.32;for(let x=0;x<2;x++){let g=f+x*(.024+.065*Xt(h)**2)*a,m=c+a*(.008*d*d-.035*Math.exp(-10*d*d))+.0025;i.point(-.301+l*d*Nn(g),m,-.695-l*1.33*d*Xt(g))}}i.draw(o*a)}}function a_(s,e){let{drain:[t,n,i]}=An[e.kind],r=e.kind==="bath"?.021:e.kind==="tub"?.033:.034,o=new Ze(new Tn(r*.88,r,.006,32),new Rt({color:12895944,metalness:.28,roughness:.22}));o.position.set(t,n+.003,i);let a=new Ze(new Tn(r*.97,r*.97,.002,32),new Rt({color:2697259}));a.position.y=-.003,o.add(a);let c=new Ze(new Tn(.004,.004,.025,10),o.material);return c.position.y=-.015,o.add(c),s.add(o),l=>{o.position.y=sp(o.position.y,n+(e.open?.024:.004),17,l)}}function op(s,e,t,n,i){let r=Qd(n),o={},a=Object.keys(An).map(l=>{let h=o[l]=Jd(l),u=An[l],d=l==="kitchen",f=l==="tub",x=d?_u(s,h,e.get("tapHandle"),"z",.57,.009):f?_u(s,h,null,null,0,.0116):_u(s,h,e.get("bathHandle"),"x",-.43,.0074),g=f?r_(s,h):null,m=ep(s,h,t,r),p=tp(s,l,t,i),[_,v]=p.destination,y={},w=a_(s,h),S=!1;return{reset(){S=!0,h.reset(),p.reset()},update(T,C,A,M,I){d&&(M=I);let F=i.sample(_,v,y).level,O=x(T,C,d?A.tap:f?A.tubTap:A.bathTap,M,S,F),G=g?g(T,A.valve,M,S,F):0;h.tick(C,(u.flow*O+22e-5*G)*u.speed),h.submerged=F>h.rim,h.submerged&&(h.volume=h.full,h.level=h.rim,h.open&&i.remove(_,v,Math.min(h.outflow*15*C,(F-h.rim)*.1))),m(M,O,h.submerged),p.update(T,C,h.spill,M),w(C),S=!1}}}),c=o_(s,e.get("flush"));return{pools:o,copy:r,reset(){for(let l of a)l.reset()},update(l,h,u,d){let f=u.lamps.bath?.95:.019,x=u.lights.kitchen_uc||u.lights.kitchen_ceil?.98:.019+d*.48;for(let g of a)g.update(l,h,u,f,x);c(l-u.flushAt,f)}}}function ap(s){let e=new pn(new _i(1,9,6),new so,110);e.instanceMatrix.setUsage(Bt),e.frustumCulled=!1,s.add(e);let t=new ht,n=new B(0,1,0),i=new B,r=new Ee,o,a,c,l;function h(f,x,g,m,p,_,v,y=null){t.position.set(a+f,x-.72,c+g*l),t.scale.set(m,p,_),y?t.quaternion.setFromUnitVectors(n,y):t.quaternion.identity(),t.updateMatrix(),e.setMatrixAt(o,t.matrix),e.setColorAt(o++,r.setHex(v))}function u(f,x,g,m){i.set(x[0]-f[0],x[1]-f[1],(x[2]-f[2])*l),h((f[0]+x[0])*.5,(f[1]+x[1])*.5,(f[2]+x[2])*.5,g,i.length()*.57,g,m,i.normalize())}function d(f,x,g,m,p){l=x,a=l===1?-8.41:-9.86,c=l*(f*1.15%32-16);let _=f*5.52,v=Math.sin(_),y=.03*Math.cos(_*2),w=.864+y,S=3418404,T=2568259;h(0,w+.285,0,.205,.393,.16,g),h(0,w+.701,.026,.116,.16,.118,m),h(0,w+.777,-.014,.124,.117,.126,S),h(0,w+.705,.135,.032,.027,.032,m);let C=[.245,w+.125,.302];for(let F of[-1,1]){let O=[F*.104,w-.395,F*v*.156+.09],G=[F*.107,.073+.135*Math.max(0,F*Math.cos(_)),F*v*.336];u([F*.104,w,0],O,.094,T),u(O,G,.07,T),h(G[0],G[1]-.012,G[2]+.033,.074,.057,.132,15459288);let H=[F*.213,w+.181,-F*v*.096],R=F===1?C:[F*.221,w-.08,.072+v*.225];u([F*.153,w+.48,0],H,.079,g),u(H,R,.066,g),h(...R,.045,.075,.045,m)}let A=1+.087*Math.sin(f*2),M=.32+.022*Math.sin(_*3);h(.39,M,A,.117,.137,.285,p),h(.39,M+.122,A+.211,.126,.134,.133,p),h(.39,M+.09,A+.331,.076,.067,.111,p),h(.39,M+.118,A+.421,.04,.034,.027,S),u([.39,M,A-.19],[.39+.105*Math.sin(_*2),M+.163,A-.425],.043,p);for(let F of[-1,1]){h(.39+.103*F,M+.14,A+.19,.044,.099,.078,S);for(let O of[-1,1]){let G=.39+F*.075,H=A+.172*O;u([G,M,H],[G,.025+.077*Math.max(0,F*O*Math.sin(_*1.74)),H+.12*O*F*Math.cos(_*1.74)],.038,p)}}let I=[.33,.533,.65];u(C,I,.009,10106661),u(I,[.39,M+.076,A+.164],.009,10106661)}return(f,x,g,m)=>{e.visible=m.x<-2,e.visible&&(o=0,d(f+11,1,10900532,12946026,11761731),d(f*.91+24,-1,2510932,8672825,14141364),e.count=o,e.material.color.setScalar(.06+.86*x+.28*g),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0)}}var et=(s,e)=>s+Math.random()*(e-s),As=s=>Math.min(1,Math.max(0,s)),Su=([s,,e])=>s>-.75&&s<1.44&&e<.265,cp=[15500,2950,1150,470],lp=[1,.66,.38,.14],c_=["living","office","bedroom"];function l_(s,e,t){let n=.001,i=.999;for(let r=0;r<3;r++){let o=e[r]-s[r]||1e-10,a=(t[r]-s[r])/o,c=(t[r+3]-s[r])/o;if(n=Math.max(n,Math.min(a,c)),i=Math.min(i,Math.max(a,c)),i<n)return!1}return!0}function u_(s){let e=Math.ceil(s.sampleRate*5.73),t=s.createBuffer(1,e,s.sampleRate),n=s.createBuffer(1,e,s.sampleRate),i=t.getChannelData(0),r=n.getChannelData(0),o=0,a=0,c=0;for(let l=0;l<e;l++){let h=Math.random()*2-1;o=.997*o+.014*h,a=.964*a+.045*h,c=.61*c+.112*h,i[l]=h*.44,r[l]=o+a+c+.073*h}return{white:t,pink:n}}function h_(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(.34*e),e);for(let i=0;i<2;i++){let r=t.getChannelData(i);for(let o=Math.round(.019*e);o<r.length;o++)r[o]=et(-1,1)*.03*Math.exp(-21*o/e);for(let o of[.006,.011,.017,.026,.041]){let a=Math.round(e*(o+et(-.001,.001)));r[a]+=et(.13,.22)*Math.exp(-25*o)}}let n=s.createConvolver();return n.normalize=!1,n.buffer=t,n}function up(s,e){let t,n,i,r,o,a,c=!0,l,h,u=!0,d=-1,f=0,x=[0,0,0],g={},m={},p=[],_=new WeakMap;function v(ae){let pe=t.createGain();return pe.gain.value=ae,pe}function y(ae,pe,me){let Ie=t.createBiquadFilter();return Ie.type=ae,Ie.frequency.value=pe,Ie.Q.value=me,Ie}function w(ae,pe,me=.065){Math.abs((_.get(ae)??ae.value)-pe)<1e-4||(_.set(ae,pe),ae.setTargetAtTime(pe,t.currentTime,me))}function S(ae){let pe=0;for(let me of h||[])if(l_(x,ae,me)&&++pe===2)break;return Su(x)!==Su(ae)?u?pe:Math.min(3,2+pe):pe?pe+1:0}function T(ae,pe=!1){let me=t.createPanner();me.panningModel="equalpower",me.refDistance=.82,me.rolloffFactor=.94,me.setPosition(...ae);let Ie=S(ae),ce=v(lp[Ie]),Z=y("lowpass",cp[Ie],-3);return Z.connect(ce).connect(me).connect(i),pe&&p.push({point:ae,level:ce,eq:Z,h:Ie}),Z}function C(ae,pe,me,Ie,ce="pink"){let Z=v(0);Z.connect(pe);let E,b;ce==="sine"?(E=t.createOscillator(),E.frequency.value=me,E.connect(Z),E.start()):(E=t.createBufferSource(),E.buffer=a[ce],E.loop=!0,E.playbackRate.value=et(.96,1.04),b=y("lowpass",me,-3),E.connect(b).connect(Z),E.start(0,Math.random()*E.buffer.duration)),g[ae]=(V,Q,L)=>{w(Z.gain,V*Ie*.61,L),Q&&w((b||E).frequency,Q,L)}}let A,M,I,F,O,G,H,R={};function q(){t=new AudioContext,i=v(1),n=v(0),r=v(.22),i.connect(h_(t)).connect(r).connect(n),i.connect(n);let ae=t.createDynamicsCompressor();ae.threshold.value=-13,ae.knee.value=8,ae.ratio.value=6,o=y("lowpass",18e3,-3),n.connect(o).connect(y("highpass",38,-3)).connect(ae).connect(t.destination),a=u_(t);let pe=T([-6.11,1.46,.87],!0),me=T([-6.11,1.26,-.64],!0);G=T([7.76,1.47,.43],!0),C("road",pe,320,.36),C("compressor",me,118,.021,"sine"),C("blower",me,670,.48),C("tiresN",me,900,.37,"white"),C("tiresS",pe,900,.37,"white"),C("leaves",G,1750,.16),C("rain",pe,4200,.27,"white"),C("rainEast",G,2900,.18,"white"),C("purifier",T([4.88,.34,1.41],!0),790,.19),C("desk",T([2.17,.79,-.87],!0),750,.135),C("depth",i,246,.54),C("glide",i,325,.088);for(let[V,Q,L]of[["living",-4.75,.2],["office",2.76,-.1],["bedroom",6.2,.25]]){let D=T([Q,2.52,L],!0);C(V,D,430,.35),C(V+"Motor",D,118,.011,"sine")}let Ie=T([-3.16,.42,-.51],!0);C("fridge",Ie,380,.158),C("hum",Ie,59.93,.017,"sine"),C("coil",Ie,120.09,.009,"sine"),I=T([-1.12,.92,.062],!0);let ce=T([1.05,.67,-.37],!0);C("spray",ce,4860,.53,"white"),C("tile",ce,955,.36),C("water",I,5200,.46,"white"),C("drain",I,630,.255),F=T([.267,.83,-.907],!0),O=T([-.301,.41,-.695],!0),C("lavatory",F,4190,.39,"white"),C("porcelain",F,1060,.24),C("spout",ce,2150,.55,"white");for(let[V,Q]of[["kitchen",I],["bath",F],["tub",ce]])R[V]=Q,C(V+"Outlet",Q,560,.65),C(V+"Spill",Q,3270,.65,"white");C("swirl",O,940,.83),C("refill",O,3100,.33,"white"),C("gas",T([-2.17,.98,-.99],!0),2120,.195,"white");let Z=T([-5.39,.73,-.755],!0);M=v(0),M.connect(Z),A=v(0);let E=v(0),b=T([5.344,.76,1.36],!0);H=v(0),A.connect(E).connect(Z),A.connect(H).connect(b),g.tvFire=V=>w(E.gain,+V),C("projectorFan",b,1080,.13),C("embers",A,255,.39),C("fire",A,2150,.18,"white"),document.addEventListener("visibilitychange",U)}function U(){clearTimeout(l);let ae=c&&!document.hidden;ae&&t.resume().catch(()=>{}),n.gain.setTargetAtTime(ae?.85:0,t.currentTime,.023),ae||(l=setTimeout(()=>t.suspend().catch(()=>{}),160)),d=-1}function N(){return t||q(),c=!c,U(),dispatchEvent(new CustomEvent("roomsound",{detail:c})),c}let z=["pointerdown","keydown","touchend"];function J(){for(let ae of z)window.removeEventListener(ae,J,!0);t||q(),U()}for(let ae of z)window.addEventListener(ae,J,!0);let k,ee=0;function te(ae,pe){t||q(),c||N(),!k&&(ae.crossOrigin="anonymous",k=v(0),t.createMediaElementSource(ae).connect(k).connect(T(pe.toArray(),!0)))}function re(ae){ee=ae,k&&w(k.gain,ae*.8,.08)}function X(ae,pe,me,Ie,ce,Z){let E=t.currentTime+ce,b=v(0);return b.gain.setValueAtTime(0,E),b.gain.linearRampToValueAtTime(me,E+Z),b.gain.exponentialRampToValueAtTime(1e-5,E+Ie),b.connect(ae),pe.stop(E+Ie+.01),b}function Y(ae,pe,me,Ie,ce,Z=0,E=.004){let b=t.createOscillator();b.frequency.setValueAtTime(pe,t.currentTime+Z),b.frequency.exponentialRampToValueAtTime(me,t.currentTime+Z+ce*.43),b.start(t.currentTime+Z),b.connect(X(ae,b,Ie,ce,Z,E))}function ne(ae,pe,me,Ie,ce=0,Z=.002){let E=t.createBufferSource();E.buffer=a.white,E.start(t.currentTime+ce,et(0,4)),E.connect(y("bandpass",pe,.74)).connect(X(ae,E,me,Ie,ce,Z))}function _e(ae,pe,me=2.8){if(!t||!c||document.hidden)return;let Ie=ae==="alexa"?[7.575,.78,1.385]:pe?.toArray(),ce=Ie?T(Ie):i,Z=.42+.58*As(me/5);switch(ae.split(":")[0]){case"kick":case"bounce":{let E=ae==="kick"?1:Z*.72;ne(ce,830,.76*E,.14),Y(ce,151,68,.23*E,.19),Y(ce,255,194,.052*E,.255,.008);break}case"cloth":case"bump":ne(ce,545,Z*.68,.26,.006,.024),ne(ce,2660,Z*.095,.21),ae==="bump"&&Y(ce,104,48,Z*.12,.18);break;case"thud":Y(ce,96,41,Z*.62,.34),ne(ce,210,Z*.9,.16,0,.003),Y(ce,1310,1240,Z*.035,.42,.004);break;case"clank":Y(ce,880,850,.07,.3),Y(ce,1530,1490,.035,.22,.003),ne(ce,2900,.18,.05);break;case"roll":for(let E=0;E<6;E++)ne(ce,et(320,510),.5-E*.052,.18,E*E*.012,.02);break;case"closetL":case"closetR":case"drawer":case"fridge":case"freezer":case"bathDoor":case"lift":ne(ce,1160,.45,.083),ne(ce,305,.67,.37,.015,.056),Y(ce,132,73,.116,.18,.254),ne(ce,712,.48,.14,.258);break;case"splash":ne(ce,690,1.2,.42,0,.024),ne(ce,2300,.48,.29,.06,.031);for(let E=0;E<6;E++){let b=et(130,640);Y(ce,b,b*1.85,.063,.107,E*.039)}break;case"candle":ae==="candle:light"?(ne(ce,2900,.5,.09,0,.004),ne(ce,1300,.32,.16,.03,.01),ne(ce,520,.24,.55,.14,.08)):(ne(ce,480,.55,.32,0,.05),ne(ce,1500,.16,.22,.02,.04));break;case"duck":{let E=et(438,589);for(let b=1;b<=5;b++)Y(ce,E*b*1.14,E*b*.69,.135/b,.26,0,.046);ne(ce,1250,.32,.21,.01,.051);break}case"drain":Y(ce,741,285,.076,.071),ne(ce,680,.61,.125,.012);break;case"flush":Y(ce,495,234,.09,.092),ne(ce,1950,.4,.115,.03),Y(ce,171,74,.08,.16,.24);break;case"shower":case"blind":ne(ce,1320,.26,.57,0,.038);for(let E=0;E<7;E++)ne(ce,et(2600,4420),et(.09,.21),.066,.048*E+et(0,.021));break;case"stove":for(let E=0;E<3;E++)ne(ce,3020,.44,.035,.071*E);break;case"alexa":Y(ce,659,659,.067,.42),Y(ce,988,988,.062,.62,.108);break;case"screen":ne(ce,1610,.4,.072),Y(ce,420,305,.06,.048);break;default:ne(ce,2580,.43,.041),ne(ce,1340,.58,.056,.027),Y(ce,573,350,.064,.066,.025)}}function ge(ae,pe,me,Ie){return pe<(m[ae]||0)?!1:(m[ae]=pe+et(me,Ie),!0)}let Le=[[45,64,71,72],[41,60,64,69],[48,64,67,71],[43,62,69,71]];function Ce(){let ae=f%8,pe=Le[Math.floor(f/8)%Le.length];if(f++,ae===3||ae===7||ae===5&&Math.random()<.6)return;let Ie=440*2**((pe[[0,2,3,0,1,3,2,0][ae]]-69)/12),ce=ae?et(.029,.046):.057;Y(M,Ie,Ie,ce,ae?2.7:4.5,0,.028),Y(M,Ie*2.004,Ie*2,ce*.36,1.4,0,.009)}let Ae=0,Ge=1;function W(ae,pe,me,Ie){ge("car",ae,8,36-19*me)&&(Ae=ae+et(2.5,5),Ge=et(5,11)*(Math.random()<.5?-1:1));let ce=(ae-Ae)*Ge,Z=1/(1+((ce+.64)/4.1)**2),E=1/(1+((ce-.87)/4.1)**2),b=.35+.45*me+.55*Ie;g.road((.36+.46*me)*pe+E*.28,265+E*232),g.tiresN(Z*b,610+1100*Z),g.tiresS(E*b,610+1100*E)}function Oe(ae,pe,me=0,Ie=12){if(!t||!c||document.hidden||ae-d<.032)return;let ce=ae-d;if(w(o.frequency,18e3*Math.pow(.032,pe.immersion),.055),g.depth(pe.immersion,215+64*Math.sin(ae*1.57)),pe.immersion>.2&&ge("bubble",ae,.13,.62)){let de=et(127,307);Y(i,de,de*1.85,.064,.18,.006,.027)}let Z=s.position,E=Math.hypot(Z.x-x[0],Z.y-x[1],Z.z-x[2]);g.glide(ce<.25?As(E/ce/5):0,330,.11),d=ae;let b=t.listener,V=s.matrixWorld.elements;s.position.toArray(x),b.setPosition(...x),b.setOrientation(-V[8],-V[9],-V[10],V[4],V[5],V[6]);let Q=x[0];h||(h=pe.boxes.filter(de=>de[1]<.1&&de[4]>2.52)),u=pe.bathDoor;for(let de of p){let ve=S(de.point);de.h!==ve&&(de.h=ve,w(de.level.gain,lp[ve],.093),w(de.eq.frequency,cp[ve],.095))}w(r.gain,Su(x)?.59:Q>4||Q<-3.5?.18:.32);let L=pe.mode==="live"?As(Math.min(Ie-5.5,22-Ie)/2):{day:1,dusk:.58,night:0}[pe.mode],D=me>=51&&!(me>=71&&me<=77)?1:0,K=.86+.1*Math.sin(ae*.71)+.04*Math.sin(ae*1.91);if(W(ae,K,L,D),g.rain(D*K),g.rainEast(D*K),g.leaves(K*(.47+.42*L),780+760*K),m.birds??=ae+et(5,19),L>.2&&!D&&ge("birds",ae,19,58)){let de=et(1850,2350);Y(G,de,de*1.28,.014,.19,.28,.031),Y(G,de*1.43,de*.97,.011,.29,.484,.026)}g.purifier(K),g.compressor(+pe.ac,118+Math.sin(ae)*2,.47),g.blower(+pe.ac,710+Math.sin(ae*.736)*110,.51),g.desk(+pe.monitors,665+78*Math.sin(.41*ae),.23);for(let de of c_){let ve=e?.get("fan:"+de),Me=(ve?.userData.rpm??[0,1.05,3.5,8.7][pe.fans[de]])/8.7,be=.92+.08*Math.sin(5*(ve?.rotation.y??ae));g[de](Math.sqrt(Me)*be,235+700*Me),g[de+"Motor"](Me*be)}let $=pe.fridge||pe.freezer?1.34:.82;g.fridge($),g.hum($),g.coil($);let{kitchen:oe,bath:ye,tub:he}=pe.water,fe=de=>(de.level-de.floor)/(de.rim-de.floor);for(let de of[oe,ye,he]){let ve=de.kind,Me=de.outflow/(ve==="tub"?.03:.006),be=de.submerged?0:de.spill/(ve==="tub"?.01:.002);if(g[ve+"Outlet"](Math.sqrt(Me)*et(.83,1.14),280+270*fe(de)),g[ve+"Spill"](Math.sqrt(be)*et(.9,1.13),et(2440,3610),.17),Me>.035&&ge(ve+"Bubble",ae,.063,.27)){let xe=et(98,241)*(1.34-.57*fe(de));Y(R[ve],xe,xe*1.7,.042,.143)}}if(g.spout(+pe.tubTap*et(.95,1.07),2320-980*fe(he)),g.spray(+pe.valve*et(.96,1.04),et(4190,5400)-1110*fe(he)),g.tile(+pe.valve*et(.92,1.08)),g.water(+pe.tap*et(.92,1.08),et(3940,5860)),g.drain(+pe.tap*et(.77,1.1),485+540*fe(oe)),pe.tap&&ge("splash",ae,.075,.36)){let de=et(370,1350);Y(I,de,de*1.7,.024,.059)}if(g.lavatory(+pe.bathTap*et(.91,1.08),et(3900,4700)),g.porcelain(+pe.bathTap*et(.78,1.1),740+830*fe(ye)),pe.bathTap&&ge("porcelain",ae,.064,.22)){let de=et(650,1520);Y(F,de,de*1.53,.021,.073)}let Se=ae-pe.flushAt,Ne=As(Se*2.4)*As((2.63-Se)*2.6),we=As((Se-2.18)*3)*As((5-Se)*1.6);if(g.swirl(Ne*et(.9,1.1),530+890*Ne+130*Math.sin(Se*11)),g.refill(we+Ne*.74,we?3400:2220),Se>1.3&&Se<2.75&&ge("gulp",ae,.035,.118)){let de=et(85,189);Y(O,de,de*1.86,.093,.155,0,.014),ne(O,de*2.7,.86,.23,0,.018)}g.gas(+pe.stove*et(.95,1.05));let De=pe.screens.getMode();w(M.gain,(De==="spotify")*(1-ee),.2),De==="spotify"&&ee<.5&&ge("note",ae,.46,.46)&&Ce();let j=De==="fireplace"||pe.projector;w(A.gain,+j),g.tvFire(De==="fireplace"),w(H.gain,pe.projector?.67:0),g.projectorFan(+pe.projector,940,.42),j&&(g.embers(et(.76,1.09)),g.fire(et(.4,.9)),ge("crackle",ae,.13,1.43)&&(ne(A,et(980,3400),et(.16,.46),et(.04,.15)),Math.random()<.35&&ne(A,2450,.15,.054,.064)))}return{update:Oe,foley:_e,toggle:N,vinyl:te,vinylLevel:re,get enabled(){return c}}}var f_=new Pe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Mr=new Ye,Ao=new ke,Sr=new B,wr=new B,wu=new B,Cc=new B,Rc=new B,Eo=new Pe,Co=new fn,Pi=new Ye,hp=new Ye,fp=new Pe,dp=new Pe,pp=new Pe;function mp(s,{color:e,clipBias:t=0,samples:n=0}){let i=new Ze(s);i.isReflector=!0;let r=new st({name:"PlanarMirror",uniforms:dr.clone(Ii.ReflectorShader.uniforms),vertexShader:Ii.ReflectorShader.vertexShader,fragmentShader:Ii.ReflectorShader.fragmentShader}),o=new Pe,a=new Gt(1,1,{samples:n,type:qn});r.uniforms.tDiffuse.value=a.texture,r.uniforms.color.value=new Ee(e),r.uniforms.textureMatrix.value=o,i.material=r;let c=new yt;c.userData.reflection=!0,i.camera=c;let l=[];{let{position:u}=s.attributes,d=new $e().setFromBufferAttribute(u),f=(d.min.z+d.max.z)/2;for(let x of[d.min.x,d.max.x])for(let g of[d.min.y,d.max.y])l.push(new B(x,g,f))}let h=0;return i.lastDrawn=-1e9,i.draw=(u,d,f,x,g)=>{if(wr.setFromMatrixPosition(i.matrixWorld),wu.setFromMatrixPosition(f.matrixWorld),Eo.extractRotation(i.matrixWorld),Sr.set(0,0,1).applyMatrix4(Eo),Cc.subVectors(wr,wu),Cc.dot(Sr)>0)return!1;Cc.reflect(Sr).negate().add(wr),Eo.extractRotation(f.matrixWorld),Rc.set(0,0,-1).applyMatrix4(Eo).add(wu),Rc.subVectors(wr,Rc).reflect(Sr).negate().add(wr),c.position.copy(Cc),c.up.set(0,1,0).applyMatrix4(Eo).reflect(Sr),c.lookAt(Rc),c.far=f.far,c.updateMatrixWorld(),c.projectionMatrix.copy(f.projectionMatrix),pp.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld);let m=1,p=-1,_=1,v=-1,y=!1;for(let U of l){if(Mr.set(U.x,U.y,U.z,1).applyMatrix4(pp),Mr.w<=1e-4){y=!0;break}let N=Mr.x/Mr.w,z=Mr.y/Mr.w;m=Math.min(m,N),p=Math.max(p,N),_=Math.min(_,z),v=Math.max(v,z)}y&&(m=_=-1,p=v=1),u.getDrawingBufferSize(Ao);let w=4/Ao.x,S=4/Ao.y;if(m=Math.max(-1,m-w),p=Math.min(1,p+w),_=Math.max(-1,_-S),v=Math.min(1,v+S),p-m<=w||v-_<=S)return!1;let T=(p-m)/2*Ao.x*x,C=(v-_)/2*Ao.y*x,A=Math.min(1,g/Math.max(T,C));T=Math.max(8,Math.ceil(T*A)),C=Math.max(8,Math.ceil(C*A));let M=U=>Math.min(Math.ceil(g/128)*128,Math.ceil(U/128)*128),I=a.width,F=a.height;h=T<I/2&&C<F/2?h+1:0,(T>I||C>F||h>90)&&(a.setSize(Math.max(M(T),h>90?0:I),Math.max(M(C),h>90?0:F)),h=0),a.viewport.set(0,0,T,C),a.scissor.set(0,0,T,C),a.scissorTest=!0;let O=2/(p-m),G=2/(v-_);fp.set(O,0,0,-(p+m)/(p-m),0,G,0,-(v+_)/(v-_),0,0,1,0,0,0,0,1),c.projectionMatrix.premultiply(fp),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),dp.makeScale(T/a.width,C/a.height,1),o.copy(dp).multiply(f_).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(i.matrixWorld),Co.setFromNormalAndCoplanarPoint(Sr,wr).applyMatrix4(c.matrixWorldInverse),Pi.set(Co.normal.x,Co.normal.y,Co.normal.z,Co.constant);let H=c.projectionMatrix.elements;hp.set((Math.sign(Pi.x)+H[8])/H[0],(Math.sign(Pi.y)+H[9])/H[5],-1,(1+H[10])/H[14]),Pi.multiplyScalar(2/Pi.dot(hp)),H[2]=Pi.x,H[6]=Pi.y,H[10]=Pi.z+1-t,H[14]=Pi.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),i.visible=!1;let R=u.getRenderTarget(),q=u.xr.enabled;return u.xr.enabled=!1,u.setRenderTarget(a),u.state.buffers.depth.setMask(!0),u.autoClear===!1&&u.clear(),u.render(d,c),u.xr.enabled=q,u.setRenderTarget(R),f.viewport!==void 0&&u.state.viewport(f.viewport),i.visible=!0,i.lastDrawn=performance.now(),!0},i.release=()=>{a.width>1&&(a.setSize(1,1),a.dispose())},i.getRenderTarget=()=>a,i}var Ic=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ti.extractUrlBase(e);o=Ti.resolveURL(l,this.path)}else o=Ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new or(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_p){try{o[ot.KHR_BINARY_GLTF]=new qu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new Ru;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new Yu(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new Zu;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new ju;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function d_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cu=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ee(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ot);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Pn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new lo(h),l.distance=u;break;case"spot":l=new co(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ru=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},Iu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(a,a)}return Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Hu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Wu=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Xu=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let x of u){let g=new Pe,m=new B,p=new ft,_=new B(1,1,1),v=new pn(x.geometry,x.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,g.compose(m,p,_));for(let y in c)if(y==="_COLOR_0"){let w=c[y];v.instanceColor=new Wi(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&x.geometry.setAttribute(y,c[y]);ht.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},_p="glTF",Ro=12,xp={JSON:1313821514,BIN:5130562},qu=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ro,r=new DataView(e,Ro),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===xp.JSON){let l=new Uint8Array(e,Ro+o,a);this.content=n.decode(l)}else if(c===xp.BIN){let l=Ro+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=$u[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=$u[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Tr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},a,l,Ot,d)})})}},Zu=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ju=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Pc=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,m=-2*f+3*d,p=f-d,_=1-m,v=p-d+u;for(let y=0;y!==a;y++){let w=o[g+y+a],S=o[g+y+c]*h,T=o[x+y+a],C=o[x+y]*h;r[y]=_*w+v*S+m*T+p*C}return r}},p_=new ft,Ku=class extends Pc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return p_.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gp={9728:Ft,9729:wt,9984:za,9985:ar,9986:vs,9987:rn},vp={33071:In,33648:Zs,10497:$n},Tu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:cs,STEP:as},Au={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Es(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function g_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function v_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function y_(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Eu(t.attributes):e=s.indices+":"+Eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Eu(s.targets[n]);return e}function Eu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ju(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function __(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var b_=new Pe,Qu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new d_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new fs(this.options.manager):this.textureLoader=new ho(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Es(r,a,i),ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ti.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Tu[i.type],a=Tr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new We(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Tu[i.type],l=Tr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(_);v||(g=new l(a,p*f,i.count*f/h),v=new Vi(g,f/h),t.cache.add(_,v)),m=new Gi(v,c,d%f/h,x)}else a===null?g=new l(i.count*c):g=new l(a,d,i.count*c),m=new We(g,c,x);if(i.sparse!==void 0){let p=Tu.SCALAR,_=Tr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new _(o[1],v,i.sparse.count*p),S=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new We(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=w.length;T<C;T++){let A=w[T];if(m.setX(A,S[T*c]),c>=2&&m.setY(A,S[T*c+1]),c>=3&&m.setZ(A,S[T*c+2]),c>=4&&m.setW(A,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=gp[d.magFilter]||wt,h.minFilter=gp[d.minFilter]||rn,h.wrapS=vp[d.wrapS]||$n,h.wrapT=vp[d.wrapT]||$n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==wt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Tt(g);m.needsUpdate=!0,d(m)}),t.load(Ti.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ci(u,o),u.userData.mimeType=o.mimeType||__(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xi,Kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ei,Kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let u=i[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ot),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=At);let h=r.alphaMode||Au.OPAQUE;if(h===Au.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Au.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wt){let u=r.emissiveFactor;a.emissive=new Ee().setRGB(u[0],u[1],u[2],Ot)}return r.emissiveTexture!==void 0&&o!==Wt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&Es(i,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return yp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=y_(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=yp(new rt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?x_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=o[f],p,_=l[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Zr(g,_):new Ze(g,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?p.geometry=xu(p.geometry,_o):m.mode===Fn.TRIANGLE_FAN&&(p.geometry=xu(p.geometry,fr));else if(m.mode===Fn.LINES)p=new yi(g,_);else if(m.mode===Fn.LINE_STRIP)p=new us(g,_);else if(m.mode===Fn.LINE_LOOP)p=new Kr(g,_);else if(m.mode===Fn.POINTS)p=new wn(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&v_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ci(p,r),m.extensions&&Es(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Es(i,u[0],r),u[0];let d=new Ut;r.extensions&&Es(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(lt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,_=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let v=0,y=d.length;v<y;v++){let w=d[v],S=f[v],T=x[v],C=g[v],A=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let M=n._createAnimationTracks(w,S,T,C,A);if(M)for(let I=0;I<M.length;I++)p.push(M[I])}let _=new oo(r,void 0,p);return ci(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,b_)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new rr:l.length>1?h=new Ut:l.length===1?h=l[0]:h=new ht,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ci(h,r),r.extensions&&Es(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ut;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&Es(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Kt||d instanceof Tt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ji[r.path]===ji.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ji[r.path]){case ji.weights:l=ti;break;case ji.rotation:l=ni;break;case ji.translation:case ji.scale:l=ii;break;default:n.itemSize===1?l=ti:l=ii;break}let h=i.interpolation!==void 0?m_[i.interpolation]:cs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let x=new l(c[d]+"."+ji[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ju(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ni?Ku:Pc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M_(s,e,t){let n=e.attributes,i=new $e;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),a.normalized){let h=Ju(Tr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,c=new B;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=Ju(Tr[d.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ut;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function yp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=$u[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ct.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),ci(s,e),M_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?g_(s,e.targets,t):s})}function bp(s,e,t,n){let i=new Ut;i.visible=!1,s.add(i);let r=new ds(16774113,10192760,2.1),o=new Pn(16773852,1.7);o.position.set(-2,4,-3),s.add(r,o);let a;new Ic().load("./assets/flying_benson.glb",u=>{i.add(u.scene),i.scale.setScalar(1.14);let d=u.scene.getObjectByName("benson_body");if(d?.isMesh){let f=d.geometry.attributes.position;a={pos:f,rest:f.array.slice()}}});let c=!1,l=[];for(let[u,d]of e){if(!u.startsWith("mirror:"))continue;let f=d.children[0],x=f.geometry.clone(),g=new B().fromBufferAttribute(x.attributes.normal,1).normalize();u==="mirror:knife"&&g.set(-.5,.078,-Math.sqrt(.75)).normalize(),u==="mirror:bed"&&g.set(1,0,0);let m=new ft().setFromUnitVectors(new B(0,0,1),g),p=new B().fromBufferAttribute(x.attributes.position,0).add(f.position).projectOnVector(g),_=f.position.clone().sub(p);x.translate(..._.toArray()).applyQuaternion(m.clone().invert());let v=mp(x,{color:12303807,clipBias:2e-4,samples:n?0:4});v.material.side=At,v.position.copy(p),v.quaternion.copy(m),f.visible=!1,d.add(v),v.onBeforeRender=(y,w,S)=>{if(!(c||S!==t)){c=!0,i.position.copy(S.position),i.position.y+=.019*Math.sin(performance.now()*.0035)-.043,i.rotation.set(.25*S.rotation.x,S.rotation.y,S.rotation.z,"YXZ");for(let T of l)T.mirror.visible=!1;i.visible=!0,v.draw(y,w,S,(n?.75:1)*h.quality,n?1280:2048),i.visible=!1;for(let T of l)T.mirror.visible=!0;c=!1}},l.push({face:f,mirror:v})}let h={quality:1};return h.illuminate=(u,d)=>{r.intensity=.055+1.05*u+Number(d),o.intensity=.027+.9*u+.81*Number(d)},h.tick=()=>{let u=performance.now();if(a&&l.some(d=>u-d.mirror.lastDrawn<500)){let{pos:d,rest:f}=a;for(let x=0;x<d.count;x++){let g=x*3,m=Math.max(0,Math.abs(f[g])-.04);m>0&&d.setY(x,f[g+1]+m*.35*Math.sin(u*.008))}d.needsUpdate=!0}for(let{mirror:d}of l)u-d.lastDrawn>4e3&&d.release()},h}var Mp=new B,S_=new ft,Sp=new B,Lc=class extends ht{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var li=new Pe,w_=new Pe,Dc=class{constructor(e={}){let t=this,n,i,r,o,a={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:n,height:i}},this.render=function(m,p){let _=p.projectionMatrix.elements[5]*o;p.view&&p.view.enabled?(l.style.transform=`translate( ${-p.view.offsetX*(n/p.view.width)}px, ${-p.view.offsetY*(i/p.view.height)}px )`,l.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):l.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let v,y;p.isOrthographicCamera&&(v=-(p.right+p.left)/2,y=(p.top+p.bottom)/2);let w=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,S=p.isOrthographicCamera?`scale( ${w} )scale(`+_+")translate("+u(v)+"px,"+u(y)+"px)"+d(p.matrixWorldInverse):`scale( ${w} )translateZ(`+_+"px)"+d(p.matrixWorldInverse),C=(p.isPerspectiveCamera?"perspective("+_+"px) ":"")+S+"translate("+r+"px,"+o+"px)";a.camera.style!==C&&(h.style.transform=C,a.camera.style=C),g(m,m,p,S)},this.setSize=function(m,p){n=m,i=p,r=n/2,o=i/2,c.style.width=m+"px",c.style.height=p+"px",l.style.width=m+"px",l.style.height=p+"px",h.style.width=m+"px",h.style.height=p+"px"};function u(m){return Math.abs(m)<1e-10?0:m}function d(m){let p=m.elements;return"matrix3d("+u(p[0])+","+u(-p[1])+","+u(p[2])+","+u(p[3])+","+u(p[4])+","+u(-p[5])+","+u(p[6])+","+u(p[7])+","+u(p[8])+","+u(-p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(-p[13])+","+u(p[14])+","+u(p[15])+")"}function f(m){let p=m.elements;return"translate(-50%,-50%)"+("matrix3d("+u(p[0])+","+u(p[1])+","+u(p[2])+","+u(p[3])+","+u(-p[4])+","+u(-p[5])+","+u(-p[6])+","+u(-p[7])+","+u(p[8])+","+u(p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(p[13])+","+u(p[14])+","+u(p[15])+")")}function x(m){m.isCSS3DObject&&(m.element.style.display="none");for(let p=0,_=m.children.length;p<_;p++)x(m.children[p])}function g(m,p,_,v){if(m.visible===!1){x(m);return}if(m.isCSS3DObject){let y=m.layers.test(_.layers)===!0,w=m.element;if(w.style.display=y===!0?"":"none",y===!0){m.onBeforeRender(t,p,_);let S;m.isCSS3DSprite?(li.copy(_.matrixWorldInverse),li.transpose(),m.rotation2D!==0&&li.multiply(w_.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(Mp,S_,Sp),li.setPosition(Mp),li.scale(Sp),li.elements[3]=0,li.elements[7]=0,li.elements[11]=0,li.elements[15]=1,S=f(li)):S=f(m.matrixWorld);let T=a.objects.get(m);if(T===void 0||T.style!==S){w.style.transform=S;let C={style:S};a.objects.set(m,C)}w.parentNode!==h&&h.appendChild(w),m.onAfterRender(t,p,_)}}for(let y=0,w=m.children.length;y<w;y++)g(m.children[y],p,_,v)}}};var Nc=new B(.011,.175,.216),T_=s=>.064+s.day.value*.58+s.dusk.value*.17+.3;function Ar(s,e){let t=s.onBeforeCompile;s.onBeforeCompile=(i,r)=>{t?.call(s,i,r);for(let o of["floodMap","floodGrid","submerged","day","dusk","time"])i.uniforms[o]=e[o];i.vertexShader=i.vertexShader.replace("void main() {",`varying vec3 vWater;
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
  vec3 tint=vec3(${Nc.toArray().join(",")})*(.064+day*.58+dusk*.17+.3);
  outgoingLight=mix(outgoingLight*mix(vec3(1.),vec3(.48,.84,.96),submerged),tint,scatter);
}
#include <opaque_fragment>`)};let n=String(t||"");s.customProgramCacheKey=()=>"underwater"+n,s.needsUpdate=!0}var wp=new Ee,Uc=new B,Tp=s=>`rgb(${Math.round(s.r*255)},${Math.round(s.g*255)},${Math.round(s.b*255)})`;function Ap(s,e,t,n,i={}){let r=!!e?.wet,o=0;if(r){let l=e.sample(t.x,t.z,{});l?.level!==void 0&&(o=lt.smoothstep(l.level-t.y,0,.031))}let a=r?s.submerged.value:0;Uc.set(1,1,1).lerp(new B(.64,.91,.97),o).multiply(new B(1,1,1).lerp(new B(.48,.84,.96),a)),i.multiply=Tp(wp.setRGB(Uc.x,Uc.y,Uc.z,Ot).convertLinearToSRGB());let c=T_(s);return i.haze=Tp(wp.setRGB(Nc.x*c,Nc.y*c,Nc.z*c).convertLinearToSRGB()),i.opacity=a*(1-Math.exp(-n.distanceTo(t)*.42)),i.active=o>0||a>0,i}var A_=/(^|\.)bensonperry\.com$|^127\.0\.0\.1$/.test(location.hostname)?new URL("/",location.href).href:"https://bensonperry.com/",E_=6,Io=2,Cp=s=>`${s}.xyz*=max(.5,1.-.1/length(${s}.xyz));`;function eh(s){s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Cp("mvPosition")+"gl_Position=projectionMatrix*mvPosition;")},s.needsUpdate=!0}var C_=new st({vertexShader:"void main(){vec4 p=modelViewMatrix*vec4(position,1.);"+Cp("p")+"gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",blending:Ln});function R_(s){s.updateWorldMatrix(!0,!1);let e=s.geometry.attributes.position,t=s.geometry.attributes.uv,n=[[0,0],[1,0],[0,1]].map(()=>new B),i=[1e9,1e9,1e9],r=new B;for(let m=0;m<e.count;m++){r.fromBufferAttribute(e,m).applyMatrix4(s.matrixWorld);let p=t.getX(m),_=t.getY(m);[[0,0],[1,0],[0,1]].forEach(([v,y],w)=>{let S=Math.hypot(p-v,_-y);S<i[w]&&(i[w]=S,n[w].copy(r))})}let[o,a,c]=n,l=a.clone().sub(o),h=c.clone().sub(o),u=l.length(),d=h.length();l.normalize(),h.normalize();let f=new B().crossVectors(l,h).normalize(),x=o.clone().addScaledVector(l,u/2).addScaledVector(h,d/2),g=new Pe().makeBasis(l,h,f);return{center:x,normal:f,width:u,height:d,quaternion:new ft().setFromRotationMatrix(g),sphere:s.geometry.boundingSphere.clone().applyMatrix4(s.matrixWorld)}}var I_="(min-width: 0px)",P_="(max-width: 1px)";function Ep(s){let e=s?.mediaText;!e||!/prefers-color-scheme/.test(e)||(s.mediaText=e.replace(/\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g,I_).replace(/\(\s*prefers-color-scheme\s*:\s*light\s*\)/g,P_))}function L_(s){if(!s)return;let e=s.documentElement,t=new Set,n=new Set;e.style.colorScheme="dark";let i=r=>{for(let o of r){o.media&&Ep(o.media);let a=o.selectorText||"";for(let[,c]of a.matchAll(/\.(dark(?:-mode|-theme)?|theme-dark)\b/g))t.add(c);for(let[,c]of a.matchAll(/\[(data-(?:theme|mode|color-scheme|bs-theme))\s*=\s*["']?dark["']?\]/g))n.add(c);o.cssRules&&i(o.cssRules)}};for(let r of s.styleSheets){Ep(r.media);try{i(r.cssRules)}catch{}}for(let r of[e,s.body])if(r){for(let o of t)r.classList.add(o);for(let o of n)r.setAttribute(o,"dark")}}function Rp(s,e,t,n){let i=new Dc,r=i.domElement;r.id="sites",r.setAttribute("aria-hidden","true"),document.body.prepend(r);let o=new dn,a=new Qn,c=new Pe,l=new B,h=[];window.top!==window&&(e=[]);for(let[v,y]of e){let w=s.get(v)?.children.find(G=>G.isMesh);if(!w)continue;eh(w.material),t&&Ar(w.material,t);let S=R_(w),T=y,C=Math.round(y*S.height/S.width),A=Math.round(T*Io*.06),M=document.createElement("div");M.className="site",M.style.cssText=`width:${T*Io+2*A}px;height:${C*Io+2*A}px;padding:${A}px`;let I=document.createElement("i"),F=document.createElement("i");I.className="tint",F.className="haze",M.append(I,F);let O=new Lc(M);O.position.copy(S.center),O.quaternion.copy(S.quaternion),O.scale.setScalar(S.width/(T*Io)),O.visible=!1,o.add(O),h.push({name:v,mesh:w,f:S,w:T,h:C,box:M,object:O,tint:I,haze:F,look:"",iframe:null,ready:!1,shown:!1,material:null})}function u(v){let y=document.createElement("iframe");y.title="bensonperry.com",y.tabIndex=-1,y.width=v.w,y.height=v.h,y.style.zoom=Io,y.onload=()=>{try{L_(y.contentDocument)}catch{}v.ready=!0},y.src=A_,v.box.append(y),v.iframe=y,v.box.style.display="none",r.querySelector("[style*=preserve-3d]").append(v.box)}function d(v){let y=h.find(w=>w.name===v);if(!y?.ready)return null;try{return{s:y,doc:y.iframe.contentDocument}}catch{return null}}function f(v,y){let w=d(v);if(!w?.doc||!y)return null;let{s:S,doc:T}=w,C=T.elementFromPoint(y.x*S.w,(1-y.y)*S.h);return C&&{el:C,doc:T,s:S}}let x=!1,g=0,m=0,p={};function _(v,y){Ap(t,n?.(),v.f.center,y,p);let w=p.active?p.multiply+p.haze+p.opacity.toFixed(3):"";w!==v.look&&(v.look=w,v.tint.style.background=p.active?p.multiply:"",v.haze.style.background=p.active?p.haze:"",v.haze.style.opacity=p.active?p.opacity:0)}return{link(v,y){let w=f(v,y);return w?!!w.el.closest("a[href],button,[onclick],[role=button],summary,label"):null},click(v,y){let w=f(v,y);if(!w)return!1;let S=w.el.closest("a[href]"),T=S&&S.hash&&S.pathname===w.doc.location.pathname&&S.origin===w.doc.location.origin;return S&&!T&&/^(https?:|mailto:)/.test(S.href)?window.open(S.href,"_blank","noopener,noreferrer"):w.el.click(),!0},scroll(v,y,w,S){let T=f(v,y);if(!T)return!1;let C=T.el;for(;C&&C!==T.doc.documentElement;){let A=T.doc.defaultView.getComputedStyle(C);if(/(auto|scroll)/.test(A.overflowY+A.overflowX)&&(C.scrollHeight>C.clientHeight+1||C.scrollWidth>C.clientWidth+1))break;C=C.parentElement}return(C&&C!==T.doc.documentElement?C:T.doc.scrollingElement)?.scrollBy(w,S),!0},render(v,y,w){c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),a.setFromProjectionMatrix(c);let S=!1;for(let T of h){l.subVectors(v.position,T.f.center);let C=y&&l.length()<E_&&l.dot(T.f.normal)>.04;C&&!T.iframe&&u(T);let A=T.mesh.visible;for(let M=T.mesh.parent;M&&A;M=M.parent)A=M.visible;T.shown=C&&T.ready&&A&&a.intersectsSphere(T.f.sphere),T.object.visible!==T.shown&&(T.object.visible=T.shown),T.shown&&(T.material=T.mesh.material,T.mesh.material=C_,S=!0,t&&_(T,v.position))}(S||x)&&(r.style.visibility=S?"visible":"hidden",(g!==innerWidth||m!==innerHeight)&&i.setSize(g=innerWidth,m=innerHeight),i.render(o,v)),x=S,w();for(let T of h)T.shown&&(T.mesh.material=T.material)}}}var Cs=[24,10,10],Fc=760,D_=560,U_=11,th=(s,e,t)=>s+Cs[0]*(e+Cs[1]*t),Ip=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Pp=["#d8342c","#2f7de1","#2fb65a","#e8c22e","#e7e9ee","#18b8c4","#c844c9","#ef7a24"];function Lp(s,e){let t=new Gt(1024,454,{samples:4});t.texture.colorSpace=mt,t.texture.anisotropy=4;let n=new Wt({map:t.texture,toneMapped:!1});eh(n),Ar(n,e);let i=s.get("monitor");i?.traverse(k=>{k.isMesh&&(k.material=n)});let r=i?new $e().setFromObject(i).getCenter(new B):new B,o=new dn;o.background=new Ee(0);let a=new yt(38,1024/454,.5,80);a.position.set(0,.8,21),a.lookAt(0,0,0),o.add(new uo(16777215,.5));let c=new Pn(16777215,2.6);c.position.set(4,7,9);let l=new Pn(12110079,.7);l.position.set(-6,-3,4),o.add(c,l);let h=new io({color:16777215,specular:10132122,shininess:70}),u=new pn(new Tn(.24,.24,1,16,1,!0),h,Fc),d=new pn(new _i(.34,18,12),h,Fc);for(let k of[u,d])k.count=0,k.frustumCulled=!1,o.add(k);u.setColorAt(0,new Ee),d.setColorAt(0,new Ee);let f=new Set,x=new Pe,g=new ft,m=new B(0,1,0),p=new B,_=new B,v=new B,y=new B,w=new B,S=new Ee,T=null,C=0,A=-1,M=0,I=!1,F=(k,ee)=>ee.set(k[0]-(Cs[0]-1)/2,k[1]-(Cs[1]-1)/2,k[2]-(Cs[2]-1)/2),O=k=>k.every((ee,te)=>ee>=0&&ee<Cs[te]),G=k=>O(k)&&!f.has(th(...k)),H=(k,ee)=>[k[0]+ee[0],k[1]+ee[1],k[2]+ee[2]];function R(k){d.count>=Fc||(F(k,p),d.setMatrixAt(d.count,x.compose(p,g.identity(),w.set(1,1,1))),d.setColorAt(d.count,S),d.count++,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}function q(k,ee,te,re){F(ee,p),F(te,_),y.subVectors(_,p),v.copy(p).addScaledVector(y,re/2),g.setFromUnitVectors(m,y.normalize()),u.setMatrixAt(k,x.compose(v,g,w.set(1,re,1))),u.instanceMatrix.needsUpdate=!0}function U(){for(let k=0;k<60;k++){let ee=Cs.map(re=>Math.floor(Math.random()*re));if(!G(ee))continue;let te=Ip.filter(re=>G(H(ee,re)));if(te.length)return S.set(Pp[Math.floor(Math.random()*Pp.length)]),f.add(th(...ee)),R(ee),T={cell:ee,dir:te[Math.floor(Math.random()*te.length)],run:0,life:25+Math.floor(Math.random()*45)},!0}return!1}function N(){f.clear(),u.count=d.count=0,T=null,C=0,M=0,I=!1}function z(){let k=H(T.cell,T.dir);if(f.add(th(...k)),T.cell=k,T.run++,--T.life<=0){R(k),T=null;return}let ee=G(H(k,T.dir)),te=Ip.filter(re=>re[0]*T.dir[0]+re[1]*T.dir[1]+re[2]*T.dir[2]===0&&G(H(k,re)));if(!(ee&&(T.run<2||Math.random()>.28||!te.length))){if(!te.length){R(k),T=null;return}R(k),T.dir=te[Math.floor(Math.random()*te.length)],T.run=0}}function J(k){if(M>0){M-=k,M<=0&&N();return}if(!T&&(u.count>=D_||!U())){M=1.6;return}for(C+=k*U_;C>=1&&T;)if(C-=1,q(u.count,T.cell,H(T.cell,T.dir),1),u.setColorAt(u.count,S),u.instanceColor.needsUpdate=!0,u.count++,z(),!T||u.count>=Fc-1){C=0;break}I=!!T,T&&(q(u.count,T.cell,H(T.cell,T.dir),Math.max(C,.001)),u.setColorAt(u.count,S),u.instanceColor.needsUpdate=!0,u.count++)}return{power(k){n.color.set(k?16777215:0)},restart:N,render(k,ee,te,re){if(!i||!re||ee.distanceTo(r)>7||ee.z<r.z||(A<0&&(A=te),te-A<1/31))return;let X=Math.min(.1,te-A);A=te,I&&(u.count--,I=!1),J(X);let Y=k.getRenderTarget();k.setRenderTarget(t),k.render(o,a),k.setRenderTarget(Y)}}}var ih="https://bensonperry.com/",Dp=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",hour12:!0});function Up(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Jt(s,e,t,n,i,r,o){s.font=i,s.fillStyle=r;let a=String(e||"");if(o&&s.measureText(a).width>o){for(;a&&s.measureText(a+"\u2026").width>o;)a=a.slice(0,-1);a+="\u2026"}return s.fillText(a,t,n),s.measureText(a).width}function zc(s,e,t,n){let i=Up(t,n),r=new hs(i.canvas);r.colorSpace=mt,r.anisotropy=4;let o=new Wt({map:r,toneMapped:!1});return s.get(e)?.traverse(a=>{a.isMesh&&(a.material=o)}),{ctx:i,material:o,refresh(){r.needsUpdate=!0},power(a){o.color.set(a?16777215:0)}}}async function Bc(s,e=!1){let t=await fetch(new URL(s,ih),{cache:"no-cache",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw new Error(String(t.status));return e?t.text():t.json()}async function nh(s){if(!/^data:image\/(jpeg|png|webp);base64,/.test(s))return null;let e=new Image;e.src=s;try{return await e.decode(),e}catch{return null}}async function N_(s){let e=new Image;e.crossOrigin="anonymous",e.src=s;try{return await e.decode(),e}catch{return null}}var Oc=new Map;function F_(s){if(!/^https:\/\/open\.spotify\.com\//.test(s||""))return Promise.resolve(null);if(!Oc.has(s)){let e="https://open.spotify.com/oembed?url="+encodeURIComponent(s);Oc.set(s,fetch(e,{signal:AbortSignal.timeout(12e3)}).then(t=>t.ok?t.json():null).then(t=>t?.thumbnail_url?N_(t.thumbnail_url.replace("ab67616d00001e02","ab67616d0000b273")):null).catch(()=>null).then(t=>(t||Oc.delete(s),t)))}return Oc.get(s)}async function O_(){let s=document.createElement("template");s.innerHTML=await Bc("/",!0);let e=r=>Array.from(s.content.querySelectorAll(r)),t=r=>e(r).map(o=>{let a=o.textContent.trim(),c=o.getAttribute("href"),l=new URL(c,ih);return l.pathname.startsWith("/cdn-cgi/l/email-protection")&&(l.href="mailto:benson.perry@gmail.com"),{label:a,href:l.href}}).filter(o=>/^(https:|mailto:)/.test(o.href)),n=r=>Promise.all(e(r+" .album-wrap").slice(0,5).map(async o=>({href:o.getAttribute("href"),title:o.querySelector("img")?.alt,artist:o.querySelector(".album-tip span:last-child")?.textContent,cover:await nh(o.querySelector("img")?.getAttribute("src"))}))),i=new Map;return await Promise.all(e("#league-recent img").map(async r=>{i.set(r.alt,await nh(r.getAttribute("src")))})),{nav:t("header nav a"),projects:t(".project-name a"),thoughts:t(".thoughts-section li a"),recent:await n("#spotify-recent"),repeat:await n("#spotify-top"),champions:i}}function B_(s,e,t){let n=s.createLinearGradient(0,0,110,675);n.addColorStop(0,"#19372e"),n.addColorStop(.55,"#111815"),n.addColorStop(1,"#080a0a"),s.fillStyle=n,s.fillRect(0,0,1200,675),s.fillStyle="#47da83",s.beginPath(),s.arc(65,49,21,0,Math.PI*2),s.fill(),s.strokeStyle="#122d22",s.lineWidth=3;for(let i=0;i<3;i++){let r=43+i*7;s.beginPath(),s.moveTo(51+i*2,r),s.quadraticCurveTo(67,r-5,79-i*2,r+3),s.stroke()}Jt(s,t?.app==="spotify"?"listening \xB7 spotify":"recent listens \xB7 spotify",100,60,"bold 34px Arial","#f7f9f7"),Jt(s,"on repeat",45,383,"bold 32px Arial","#f7f9f7");for(let[i,r]of[[88,e.recent],[408,e.repeat]])r.forEach((o,a)=>{let c=45+a*230;o.cover&&s.drawImage(o.cover,c,i,183,183),Jt(s,o.title,c,i+209,"bold 21px Arial","#ffffff",212),Jt(s,o.artist,c,i+233,"18px Arial","#bac4c0",217)})}function z_(s,e,t){s.fillStyle="#091322",s.fillRect(0,0,1200,675),Jt(s,"recent games",45,62,"bold 37px Georgia","#efc877"),Jt(s,"league of legends",836,61,"bold 34px Georgia","#f5ede4");let n=Math.max(1,...e.map(i=>i.damage||0));e.forEach((i,r)=>{let o=91+r*112,a=i.win?"#77ddcf":"#ed9388";s.fillStyle=i.win?"#102c34":"#30212b",s.fillRect(42,o,1116,102);let c=t.get(i.champion);c&&s.drawImage(c,55,o+10,82,82),Jt(s,i.champion,160,o+44,"bold 29px Georgia","#f8ede2",275),Jt(s,i.queue,160,o+77,"22px Arial","#a7bac9",275),Jt(s,i.win?"win":"loss",450,o+44,"bold 27px Arial",a),Jt(s,i.minutes+" min",450,o+77,"20px Arial","#a7bac9"),Jt(s,[i.kills,i.deaths,i.assists].join(" / "),626,o+62,"bold 29px monospace","#f8ede2"),Jt(s,Number(i.damage).toLocaleString("en-US")+" damage",901,o+46,"22px Arial","#e8e7e2"),s.fillStyle=a,s.fillRect(901,o+64,216*i.damage/n,7)})}function k_(s){let e=zc(s,"tv",1200,675),t=["spotify","league","fireplace","off"],n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.preload="none",n.src="./assets/fireplace.mp4";let i=new $r(n);i.colorSpace=mt;let r=e.material.map,o=0,a=!1;function c(){a||t[o]==="fireplace"?n.play().catch(()=>{}):n.pause()}return{fire:i,project(l){a=l,c()},mode:()=>t[o],next(){o=(o+1)%t.length;let l=t[o]==="fireplace";e.material.map=l?i:r,e.material.needsUpdate=!0,c()},draw(l,h,u){t[o]!=="fireplace"&&(t[o]==="spotify"&&B_(e.ctx,l,u),t[o]==="league"&&z_(e.ctx,h,l.champions),t[o]==="off"&&(e.ctx.fillStyle="#060809",e.ctx.fillRect(0,0,1200,675)),e.refresh())}}}function V_(s){let e=zc(s,"tidbyt",320,160),t=Up(64,32),n=e.ctx,i={ocean:"#17579b",ember:"#af3918",aurora:"#0b925f",lavender:"#9262db",forest:"#36732a",mono:"#6a707b",sunset:"#c53553"},r=Object.keys(i),o,a=0,c=.9;return{async poll(){let l=await Bc("https://apt-tidbyt-live.bensonperry.workers.dev/latest");if(!l.ok)return;let h=await nh("data:image/png;base64,"+l.fgPngBase64);h&&(o=h);let u=l.styles?.filter(d=>Object.hasOwn(i,d));return u?.length&&(r=u),c=Math.max(.35,Math.min(1,(l.brightness||90)/100)),l.presence},next(){a++},draw(l){let h=r[(Math.floor(Date.now()/15e3)+a)%r.length],u=31+18*Math.sin(.65*l),d=16+12*Math.cos(.41*l),f=t.createRadialGradient(u,d,0,u,d,39);f.addColorStop(0,i[h]),f.addColorStop(1,"#030815"),t.fillStyle=f,t.fillRect(0,0,64,32),o?(t.globalCompositeOperation="screen",t.drawImage(o,0,0,64,32),t.globalCompositeOperation="source-over"):Jt(t,Dp.format(new Date),2,20,"bold 11px monospace","white",61),n.fillStyle="#030406",n.fillRect(0,0,320,160),n.imageSmoothingEnabled=!1,n.globalAlpha=c,n.drawImage(t.canvas,0,0,320,160),n.globalAlpha=1;for(let x=0;x<320;x+=5)n.fillRect(x,0,1,160);for(let x=0;x<160;x+=5)n.fillRect(0,x,320,1);e.refresh()}}}function G_(s,e){let t=Dp.format(e).split(" ")[0].padStart(5),n=s.ctx;n.fillStyle="#06090c",n.fillRect(0,0,256,106);let i=[63,6,91,79,102,109,125,7,127,111],r="#b5e9ff";n.fillStyle=r,n.shadowBlur=8,n.shadowColor="#55adff";for(let o=0;o<t.length;o++){let a=[17,67,124,148,198][o],c=t[o];c===":"?e.getSeconds()%2===0&&(n.fillRect(a,35,8,8),n.fillRect(a,62,8,8)):[[4,0,33,6],[36,5,6,32],[36,42,6,32],[4,73,33,6],[0,42,6,32],[0,5,6,32],[4,36,33,6]].forEach(([h,u,d,f],x)=>{i[c]&1<<x&&n.fillRect(a+h,13+u,d,f)})}s.refresh()}function H_(s){let e=zc(s,"portraitMonitor",480,832),t=e.ctx,n=`import * as THREE from 'three'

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
`).forEach((i,r)=>{let o=68+r*22;Jt(t,String(r+1),19,o,"15px monospace","#636f82");let a=56;for(let c of i.split(/(\b\w+\b)/)){let l="#becbda";/^(import|from|const|function|for|if|of|new)$/.test(c)?l="#dda1f3":/^[A-Z]/.test(c)?l="#66d6d4":/^\d+$/.test(c)?l="#fac68f":i.includes(c+"(")&&(l="#84b8f6"),a+=Jt(t,c,a,o,"16px monospace",l)}}),e.refresh(),e}function Np(s,e,t){let n=k_(s),i=Lp(s,e),r=H_(s),o=V_(s),a=zc(s,"ovenClock",256,106),c=Rp(s,[["portraitMonitor",460]],e,t);if(e){let v=new Set;for(let y of["tv","tidbyt","ovenClock"])s.get(y)?.traverse(w=>{w.isMesh&&!v.has(w.material)&&(v.add(w.material),Ar(w.material,e))})}let l={recent:[],repeat:[],nav:[],projects:[],thoughts:[],champions:new Map},h=[],u,d=!0,f=0,x=0,g=0,m=-1,p=()=>n.draw(l,h,u);function _(){O_().then(v=>{if(!v.projects.length&&!v.recent.length)return;l=v,p();let y=[...v.recent,...v.repeat];Promise.all(y.map(async w=>{let S=await F_(w.href);S&&(w.cover=S)})).then(()=>{l===v&&p()})}).catch(()=>{}),Promise.allSettled([Bc("/league-history.json"),Bc("/league-client-history.json")]).then(([v,y])=>{let w=[...v.value?.recent||[],...y.value?.games||[]];if(!w.length)return;let S=new Map(w.map(T=>[String(T.gameId),T]));h=Array.from(S.values()).sort((T,C)=>C.startedAt-T.startedAt).slice(0,5),p()})}return p(),{getMode:n.mode,fire:n.fire,project:n.project,sites:c,getPresence:()=>u,draw(v,y,w){i.render(v,y.position,w,d)},setMonitors(v){d=v,i.power(v),r.power(v)},activate(v,y){switch(v){case"tv":case"remote":return n.next(),p(),!0;case"tidbyt":return o.next(),g=0,!0;case"monitor":return!d||!y?!1:(i.restart(),!0);case"portraitMonitor":return!d||!y?!1:(c.click(v,y)||window.open(ih,"_blank","noopener,noreferrer"),!0);default:return!1}},update(v,y=0){v>=f&&(f=v+60,_()),v>=x&&(x=v+30,o.poll().then(w=>{w&&w.app!==u?.app&&n.draw(l,h,w),w&&(u=w)}).catch(()=>{})),y<1.5&&v>=g&&(g=v+.14,o.draw(v)),m!==Math.floor(v)&&(m=Math.floor(v),G_(a,new Date))}}}var Rs=s=>"https://is1-ssl.mzstatic.com/image/thumb/"+s+"/600x600bb.jpg",kc=[["Linkin Park","Hybrid Theory","Cure for the Itch","linkin-park-cure-for-the-itch",Rs("Music115/v4/53/a7/7f/53a77fab-c54c-a57b-8130-248fc12d0c80/093624948995.jpg")],["Despised Icon","The Ills of Modern Man","A Fractured Hand","despised-icon-a-fractured-hand",Rs("Music114/v4/c7/dd/79/c7dd799e-5286-992b-5e93-4d5df07655a1/886443596917.jpg")],["As Blood Runs Black","Allegiance","Legends Never Die","as-blood-runs-black-legends-never-die",Rs("Music124/v4/34/ba/87/34ba87f5-8698-4f10-4dae-7533426a83c0/661278232120_cover.jpg")],["Neutral Milk Hotel","In the Aeroplane Over the Sea","In the Aeroplane Over the Sea","neutral-milk-hotel-in-the-aeroplane-over-the-sea",Rs("Music221/v4/12/e3/5c/12e35c39-de5c-b501-3ef0-00f19fb3d513/56627.jpg")],["Catch the Sun","Aspiration","Confession","catch-the-sun-confession",Rs("Music221/v4/05/73/0f/05730f80-fbe8-b1a3-18b2-5bd09c3c96ad/0.jpg")],["Horse the Band","The Mechanical Hand","A Million Exploding Suns","horse-the-band-a-million-exploding-suns","./assets/records/horse-the-band-the-mechanical-hand.jpg"],["Protest the Hero","Kezia","Turn Soonest to the Sea","protest-the-hero-turn-soonest-to-the-sea",Rs("Music128/v4/06/86/3c/06863c0d-aec4-785e-5301-7e54da27ad5c/4050538155617.jpg")],["The Acacia Strain","The Dead Walk","Whoa! Shut It Down","the-acacia-strain-whoa-shut-it-down",Rs("Music1/v4/91/f9/4d/91f94d56-32df-5b53-b286-f569a84e6eea/656191003339.jpg")],["Have Heart","The Things We Carry","The Unbreakable","have-heart-the-unbreakable","./assets/records/have-heart-the-things-we-carry.jpg"]].map(([s,e,t,n,i])=>({artist:s,album:e,song:t,art:i,clip:"./assets/records/"+n+".m4a?v=1"})),W_="https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/9b/e6/bf/9be6bf95-f257-4d59-51ff-b26e22c393e2/MOSH143FDR-PACKSHOT.jpg/1024x1024bb.jpg",Vc=new Map;function sh(s){if(!Vc.has(s)){let e=new Image;e.crossOrigin="anonymous",e.src=s,Vc.set(s,e.decode().then(()=>e,()=>(Vc.delete(s),null)))}return Vc.get(s)}function rh(s){let e=new hs(s);return e.colorSpace=mt,e.anisotropy=8,e}function Gc(s,e){let t=s.canvas.width,n=t/2;s.clearRect(0,0,t,t),s.fillStyle="#0b0b0c",s.beginPath(),s.arc(n,n,n,0,Math.PI*2),s.fill();for(let r=n*.36;r<n*.985;r+=1.5){let o=r>n*.94||r>n*.6&&r<n*.61||r>n*.78&&r<n*.79;s.strokeStyle=o?"#18181a":Math.random()<.5?"#121214":"#0d0d0e",s.lineWidth=1,s.beginPath(),s.arc(n,n,r,0,Math.PI*2),s.stroke()}let i=s.createConicGradient(0,n,n);for(let[r,o]of[[0,0],[.1,.07],[.2,0],[.5,0],[.6,.07],[.7,0],[1,0]])i.addColorStop(r,`rgba(255,255,255,${o})`);s.fillStyle=i,s.beginPath(),s.arc(n,n,n*.985,0,Math.PI*2),s.arc(n,n,n*.36,0,Math.PI*2,!0),s.fill(),s.save(),s.beginPath(),s.arc(n,n,n*.34,0,Math.PI*2),s.clip(),e?s.drawImage(e,n-n*.34,n-n*.34,n*.68,n*.68):(s.fillStyle="#c9b48a",s.fillRect(0,0,t,t)),s.restore(),s.fillStyle="#111",s.beginPath(),s.arc(n,n,n*.022,0,Math.PI*2),s.fill()}var Fp=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;function Op(s,e){let t=s.get("vinyl"),n=t.children[0].material.uniforms.surface,i=n.value;sh(W_).then(C=>{if(!C)return;let A=new Tt(C);A.colorSpace=mt,A.wrapS=i.wrapS,A.wrapT=i.wrapT,A.anisotropy=8,A.needsUpdate=!0,n.value===i&&(n.value=A),i=A});let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=640;let o=rh(r.canvas),a=document.createElement("canvas").getContext("2d");a.canvas.width=a.canvas.height=1024;let c=rh(a.canvas);Gc(a,null);let l=new Tn(.148,.148,.0018,96,1);l.rotateX(Math.PI/2);let h=new Ze(l,[new Rt({color:789517,roughness:.4}),new Rt({map:c,roughness:.36,metalness:.05}),new Rt({map:c,roughness:.36,metalness:.05})]);h.name="vinyl",h.visible=!1,h.rotation.order="XYZ",t.add(h);let u=new Audio;u.preload="auto";let d=X_(kc,{select(C){y(C)},toggle(){g?w():y(f)},close(){d.hide()}}),f=-1,x=-1,g=!1,m=0,p=0,_=0;u.addEventListener("ended",()=>{g=!1,d.state(f,!1)});async function v(C){let A=await sh(kc[C].art);x===C&&(A&&(r.drawImage(A,0,0,640,640),o.needsUpdate=!0,n.value=o),Gc(a,A),c.needsUpdate=!0)}function y(C){f=C,g=!0,u.src=kc[C].clip,e.vinyl(u,t.position),u.play().catch(()=>{}),d.state(f,!0)}function w(){g=!1,u.pause(),d.state(f,!1)}function S(){return d.show(f<0?0:f),g||y(f<0?0:f),!0}function T(C){let A=0;if(x!==f?m<.002&&(x=f,v(x)):g&&(A=1),m=A>m?Math.min(A,m+C/1.1):Math.max(A,m-C/.8),e.vinylLevel?.(g&&x===f?lt.smoothstep(m,.35,.9):0),_=lt.damp(_,m>.45?3.49:0,2.2,C),p-=_*C,d.update(C),h.visible=m>0,!h.visible)return;let M=Fp(Math.min(1,m/.45)),I=Fp(Math.max(0,(m-.45)/.55)),F=.004*Math.sin(performance.now()*.0021)*I;h.position.set(0,.1*M-.03*I+F,-.0095+.27*I),h.rotation.set(-.42*I,0,p)}return{activate:S,update:T,overlay:d.render,picker:d,albums:kc,get out(){return m}}}var Po={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>',stop:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1"/></svg>',out:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',close:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'};function X_(s,e){let t=s.length,n=new dn,i=new yt(36,1,.1,20);i.position.set(0,.06,2.6),n.add(new ds(16774890,3814448,1.3));let r=new Pn(16777215,1.5);r.position.set(1.2,2,3),n.add(r);let o=new Ze(new nn(2,2),new st({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{level:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float level;varying vec2 p;void main(){gl_FragColor=vec4(.02,.018,.016,level*(.62+.3*length(p*vec2(.8,1.))));}"}));o.frustumCulled=!1;let a=new dn;a.add(o);let c=new Rt({color:1841688,roughness:.8}),l=new Jn(.6,.6,.012),h=new Tn(.285,.285,.004,96,1);h.rotateX(Math.PI/2);let u=s.map((U,N)=>{let z=new Rt({color:9078144,roughness:.55}),J=new Ze(l,[c,c,c,c,z,c]);J.userData.index=N;let k=document.createElement("canvas").getContext("2d");k.canvas.width=k.canvas.height=1024,Gc(k,null);let ee=rh(k.canvas),te=new Ze(h,[new Rt({color:789517,roughness:.4}),new Rt({map:ee,roughness:.32,metalness:.06}),new Rt({map:ee,roughness:.32,metalness:.06})]);te.position.z=-.012,te.rotation.order="XYZ";let re=new Ut;return re.add(J,te),n.add(re),sh(U.art).then(X=>{X&&(z.map=new Tt(X),z.map.colorSpace=mt,z.map.anisotropy=8,z.map.needsUpdate=!0,z.emissiveMap=z.map,z.emissive.set(16777215),z.needsUpdate=!0,Gc(k,X),ee.needsUpdate=!0)}),{item:re,sleeve:J,disc:te,art:z,out:0,spin:0,lit:0}}),d=document.createElement("div");d.id="crate",d.hidden=!0,d.innerHTML=`<div class="now"><b></b><span></span></div>
<div class="keys"><button data-play aria-label="stop">${Po.stop}<span>stop</span></button><a data-spotify target="_blank" rel="noopener"><span>spotify</span>${Po.out}</a><button data-close aria-label="close">${Po.close}</button></div>`,document.body.append(d);let f=d.querySelector(".now b"),x=d.querySelector(".now span"),g=d.querySelector("[data-play]"),m=d.querySelector("[data-spotify]"),p=!1,_=0,v=0,y=0,w=0,S=!1,T=U=>(U%t+t+t/2)%t-t/2,C=new ps,A=new ke;function M(U,N=!0){v+=Math.round(T(U-v)),w=(v%t+t)%t,N&&e.select(w)}function I(U){M(w+U)}d.addEventListener("click",U=>{if(U.target.closest("a"))return;let N=U.target.closest("button");if(N){N.dataset.step?I(Number(N.dataset.step)):N.dataset.close!==void 0?e.close():e.toggle();return}if(Math.abs(U.clientX-(F?.x??U.clientX))>30)return;A.set(U.clientX/innerWidth*2-1,-(U.clientY/innerHeight)*2+1),C.setFromCamera(A,i);let z=C.intersectObjects(u.map(k=>k.sleeve).concat(u.map(k=>k.disc)))[0];if(!z){e.close();return}let J=u.findIndex(k=>k.sleeve===z.object||k.disc===z.object);J===w?e.toggle():M(J)});let F=null;d.addEventListener("pointerdown",U=>{F={x:U.clientX}}),d.addEventListener("pointerup",U=>{if(!F||U.target.closest("button,a"))return;let N=U.clientX-F.x;Math.abs(N)>30&&I(N<0?1:-1)}),d.addEventListener("wheel",U=>{U.preventDefault()},{passive:!1}),addEventListener("keydown",U=>{if(!p||U.altKey||U.metaKey||U.ctrlKey)return;let N=U.key.toLowerCase();if(N==="arrowleft"||N==="a")I(-1);else if(N==="arrowright"||N==="d")I(1);else if(N===" "||N==="enter")e.toggle();else if(N==="escape"||N==="backspace")e.close();else return;U.preventDefault(),U.stopImmediatePropagation()},!0);function O(U){document.pointerLockElement&&document.exitPointerLock(),M(U,!1),y=v,p=!0,d.hidden=!1,document.body.classList.add("crate")}function G(){p=!1,d.hidden=!0,document.body.classList.remove("crate")}function H(U,N){if(S=N,U>=0){let z=s[U];f.textContent=z.song,x.textContent=`${z.artist} \xB7 ${z.album}`,m.href="https://open.spotify.com/search/"+encodeURIComponent(`${z.song} ${z.artist}`),m.setAttribute("aria-label",`${z.song} on Spotify`)}g.innerHTML=N?Po.stop+"<span>stop</span>":Po.play+"<span>play</span>",g.setAttribute("aria-label",N?"stop":"play")}function R(U){if(_=lt.damp(_,+p,9,U),!(_<.002)){y=lt.damp(y,v,7,U);for(let[N,z]of u.entries()){let J=T(N-y),k=Math.abs(J),ee=Math.sign(J),te=Math.min(k,1),re=k<=1?J*.66:ee*(.66+(k-1)*.2);z.item.position.set(re-.1*(1-te)*z.out,0,-.5*te-.04*Math.max(0,k-1)),z.item.rotation.y=-ee*te*1.05,z.item.scale.setScalar(.7+.3*_),z.item.visible=k<4.2,z.out=lt.damp(z.out,N===w&&S?1:0,6,U),z.lit=lt.damp(z.lit,N===w?1:0,8,U);let X=.03+.97*z.lit;z.art.color.setScalar(z.art.map?X:.54*X),z.art.emissiveIntensity=.45*z.lit,z.spin-=(N===w&&S?3.49:0)*U*z.out,z.disc.visible=z.out>.01,z.disc.position.x=.33*z.out,z.disc.rotation.z=z.spin}i.position.y=.06-(1-_)*.25,o.material.uniforms.level.value=_}}function q(U){if(_<.002)return;let N=U.getSize(new ke);i.aspect=N.x/N.y,i.position.z=Math.max(2.6,2/i.aspect),i.updateProjectionMatrix();let z=U.autoClear;U.autoClear=!1,U.clearDepth(),U.render(a,i),U.clearDepth(),U.render(n,i),U.autoClear=z}return{show:O,hide:G,state:H,update:R,render:q,get open(){return p}}}var q_=[["tissues",-5.252,.51,.039,.22],["candle",-5.119,.484,.053,.75],["plush",-5.933,.795,.035,.27],["hat",-5.908,1.655,1.24,.32],["wooden box",-3.036,1.881,-.734,.43],["cookbooks",-3.305,1.883,-.712,.64],["dish soap",-.962,1.032,.329,.54],["sponge",-1.202,.777,.208,.55],["waste bin",-.606,.165,-.904,.21],["hand soap",.492,.923,-1.105,.56],["toothbrush cup",.046,.911,-1.098,.3],["cleanser",-.028,.891,-1.055,.51],["lotion",-.417,.96,-1.096,.45],["vitamins",-.322,.949,-1.086,.35],["tank tissues",-.211,.946,-1.086,.22],["korken jar",-.218,1.134,-1.084,.6],["books",4.44,.578,1.445,.64],["cards",4.433,.552,1.299,.4],["roller",4.175,.71,1.506,.2],["bedside tissues",5.565,.649,1.5,.22],["wicker basket",2.066,.125,-.514,.24],["mouse",3.066,.776,-.782,.46],["bar tissues",1.742,1.038,.201,.22]];function Y_(s){let e=0,t=1/0;for(let i=6;i<=16;i++){let r=Math.floor(4096/i),o=0;for(let{geometry:a}of s){let c=a.attributes.uv;for(let l=0;l<c.count;l+=7){let h=4096*c.getX(l)%r,u=4096*(1-c.getY(l))%r;(h<3.5||h>r-3.5||u<3.5||u>r-3.5)&&o++}}o<t&&(t=o,e=i)}let n=4096/Math.floor(4096/e);return(i,r)=>Math.floor(n*i.getX(r))+e*Math.floor(n*(1-i.getY(r)))}var Z_=[["toothbrush",[.045,.91,-1.116],[.09,1.06,-1.072],.25]];function zp(s,e,t){let n=[],i=new B,r=[];for(let a of s.values())for(let c of a.children)c.userData.file==="objects.webp"&&r.push(c);let o=Y_(r);for(let a of r){let{index:c,attributes:{position:l,uv:h}}=a.geometry,u=0;for(let d=0;d<l.count;){let f=o(h,d),x=new $e;do x.expandByPoint(i.fromBufferAttribute(l,d++));while(d<l.count&&o(h,d)===f);let g=u;for(;u<c.count&&c.array[u]<d;)u++;let m=x.getCenter(i),p=q_.find(([,v,y,w])=>Math.hypot(m.x-v,m.y-y,m.z-w)<.02);if(!p||u===g)continue;let _=Array.from({length:u-g},(v,y)=>g+y);n.push(Bp(a,_,x,p[0],p[4],e,t))}}for(let[a,c,l,h]of Z_){let u=new $e(new B(...c),new B(...l));for(let d of s.values())for(let f of d.children){let x=f.geometry;if(f.userData.file==="objects.webp"||!x?.index||(x.boundingBox||x.computeBoundingBox(),!u.intersectsBox(x.boundingBox)))continue;let{index:{array:g},attributes:{position:m}}=x,p=[],_=new $e;for(let v=0;v<g.length;v+=3){let y=!0;for(let w=0;w<3&&y;w++)y=u.containsPoint(i.fromBufferAttribute(m,g[v+w]));if(y){p.push(v,v+1,v+2);for(let w=0;w<3;w++)_.expandByPoint(i.fromBufferAttribute(m,g[v+w]))}}p.length&&n.push(Bp(f,p,_,a,h,e,t))}}return n}function Bp(s,e,t,n,i,r,o){let a=new B,{index:c,attributes:l}=s.geometry,h=t.getCenter(new B),u=t.getSize(new B),d=.48*Math.min(u.x,u.y,u.z),f=Uint32Array.from(e,C=>c.array[C]),x=new rt;for(let[C,A]of Object.entries(l))x.setAttribute(C,A);x.setIndex(new We(f,1)),x.boundingSphere=t.getBoundingSphere(new ut);let g=new Ut,m=new Ze(x,s.material),p=Math.max(0,u.y/2-d);m.position.copy(h).negate().setY(p-h.y),g.position.copy(h).setY(h.y-p),g.name=n,g.userData.lift=p,g.add(m),g.visible=!1,s.parent.parent.add(g);let _=e[0],v=e.at(-1)+1-_;function y(C){g.visible!==C&&(g.visible=C,e.forEach((A,M)=>{c.array[A]=C?0:f[M]}),c.addUpdateRange(_,v),c.needsUpdate=!0)}for(let C of r)C.getSize(a).length()>u.length()*1.5||(C.getCenter(a).sub(h).divide(u),a.length()<.53&&(C.drifter=g));let w=o(g.position,d);w.lift=p;let S=0,T=0;return{object:g,name:n,density:i,particles:[w],links:[],quiet:0,launch(){y(!0)},restore(){y(!1),g.quaternion.identity(),S=T=0},sync(){let C=Math.min(1,w.immersion*5+(w.sheet?2.5*Math.hypot(w.v.x,w.v.z):0)),A=this.phase+this.age*2.7;S+=(this.age-T)*.31*Math.cos(this.phase)*Math.min(1,Math.hypot(w.v.x,w.v.z)/.12),T=this.age,g.rotation.set(C*(.095*Math.sin(A)+w.v.z*.21),S,C*(.12*Math.cos(A*.75)-w.v.x*.21),"YXZ")}}}var oh=[[-4.397,-.665,.225],[-4.225,-.722,.191],[-4.079,-.752,.16]],j_=new B(0,1,0),Lo=.5,ah=1.86,ch=Math.PI/2,lh=s=>s-2*Math.PI*Math.round(s/(2*Math.PI));function kp(s,e,t){let n=[];for(let c of s.values())for(let l of c.children)l.userData.file==="objects.webp"&&l.geometry.index&&n.push(l);let i=new B,r=new B,o=oh.map(()=>({parts:[],points:[]}));for(let c of n){let{index:l,attributes:{position:h}}=c.geometry,u=l.array;for(let d=0;d<l.count;d+=3){let f=-1;for(let x=0;x<3;x++){i.fromBufferAttribute(h,u[d+x]);let g=-1,m=1/0;if(oh.forEach(([p,_,v],y)=>{let w=Math.hypot(i.x-p,i.z-_)/v;i.y<v+.012&&w<.56&&w<m&&(m=w,g=y)}),g<0||x&&g!==f){f=-1;break}f=g}f<0||o[f].parts.push(c,d)}}let a=[];return o.forEach(({parts:c},l)=>{if(!c.length)return;let[h,u,d]=oh[l],f=c[0],{index:x,attributes:g}=f.geometry,m=[];for(let Ce=1;Ce<c.length;Ce+=2){let Ae=c[Ce];m.push(x.array[Ae],x.array[Ae+1],x.array[Ae+2]),x.array[Ae+1]=x.array[Ae+2]=x.array[Ae]}x.needsUpdate=!0;let p=new $e,_=0,v=0,y=0,w=0,S=1/0,T=-1/0;for(let Ce of m)if(i.fromBufferAttribute(g.position,Ce),p.expandByPoint(i),i.y>.78*d){let Ae=i.x-h,Ge=i.z-u;_+=Ae*Ae,v+=Ge*Ge,y+=Ae*Ge,w++}let C=.5*Math.atan2(2*y,_-v),A=Math.atan2(Math.cos(C),Math.sin(C)),M=new B(Math.cos(C+ch),0,Math.sin(C+ch));for(let Ce of m){if(i.fromBufferAttribute(g.position,Ce),i.y>.5*d)continue;let Ae=(i.x-h)*M.x+(i.z-u)*M.z;S=Math.min(S,Ae),T=Math.max(T,Ae)}let I=Math.max(.04,.5*(T-S)),F=p.getCenter(new B);F.y=p.min.y+I;let O=p.max.y-F.y,G=new rt;for(let[Ce,Ae]of Object.entries(g))G.setAttribute(Ce,Ae);G.setIndex(new We(new x.array.constructor(m),1)),G.boundingSphere=p.getBoundingSphere(new ut),G.boundingBox=p.clone();let H="kettlebell:"+l,R=new Ut,q=new Ze(G,f.material);q.name=H,q.userData={...f.userData},q.position.copy(F).negate(),R.position.copy(F),R.name=H,R.add(q),f.parent.parent.add(R);let U=p.getSize(r);for(let Ce of e)Ce.getSize(i).length()>U.length()*1.5||(Ce.getCenter(i).sub(F).divide(U),i.length()<.6&&(Ce.drifter=R));let N=t(R.position,I);N.rest=new B;let z=new ft,J=new ft,k=new B,ee=new B,te=new B,re=new ke,X=0,Y=0,ne=0,_e=0,ge=!1,Le={object:R,name:H,particles:[N],links:[],quiet:0,density:7.2,mass:14,heavy:!0,grip:[150,15],toss:2.4,sound:"clank",restore(){X=Y=ne=_e=0,re.set(0,0),ge=!1,R.quaternion.identity()},sync(){k.set(Math.cos(ne),0,-Math.sin(ne)),z.setFromAxisAngle(k,X),J.setFromAxisAngle(j_,_e),R.quaternion.multiplyQuaternions(z,J)},rolling:()=>X>Lo,restless:()=>Math.abs(Y)>.05||X>.01&&X<ah-.01,knock(Ce,Ae){X<.2&&Math.hypot(Ce.x,Ce.z)>1e-4&&(ne=Math.atan2(Ce.x,Ce.z)),X<Lo&&(Y+=Ae)},motion(Ce,Ae,Ge,W,Oe){if(N.p.y<I*.5&&(N.p.y=I,N.v.y=Math.max(0,N.v.y)),Ae){re.x+=(lt.clamp(N.v.x*.22,-.4,.4)-re.x)*Math.min(1,Ce*9),re.y+=(lt.clamp(N.v.z*.22,-.4,.4)-re.y)*Math.min(1,Ce*9);let ae=Math.min(.45,re.length());X+=(ae-X)*Math.min(1,Ce*10),ae>.02&&(ne=Math.atan2(re.x,re.y)),Y=0,ge=!1;return}if(ee.set(Math.sin(ne),0,Math.cos(ne)),te.set(Math.cos(ne),0,-Math.sin(ne)),Ge){let ae=Math.hypot(N.v.x,N.v.z);if(!ge&&W>.7&&ae>.55&&X<Lo&&(ne=Math.atan2(N.v.x,N.v.z),Y=Math.max(Y,4.6+2.4*ae),ee.set(Math.sin(ne),0,Math.cos(ne)),te.set(Math.cos(ne),0,-Math.sin(ne))),ge=!0,X<Lo)Y+=(-80*X-5*Y)*Ce;else{Y+=26*Ce;let pe=ne+ch-A;pe=_e+lh(pe-_e),Math.abs(lh(pe+Math.PI-_e))<Math.abs(pe-_e)&&(pe=_e+lh(pe+Math.PI-_e)),_e+=(pe-_e)*Math.min(1,Ce*7)}}else ge=!1;if(X+=Y*Ce,X<0&&(X=-X,Y=-Y,ne+=Math.PI),X>=ah){if(X=ah,Y>1.6){Oe("thud",R.position,Y*.9);let ae=Math.min(.9,Y*.11)*(Math.sin(ne*7.3+_e*3.1)>0?1:-1);N.v.x+=ae*te.x,N.v.z+=ae*te.z}Y=Y>.3?-Y*.22:0}if(Ge&&X>Lo){let ae=Math.max(.05,O*Math.sin(X)),pe=N.v.x*te.x+N.v.z*te.z,me=N.v.x*ee.x+N.v.z*ee.z;pe=Math.sign(pe)*Math.max(0,Math.abs(pe)-1.1*Ce)*Math.exp(-1.4*Ce);let Ie=-pe*Ce/ae;ne+=Ie,_e+=Ie,ee.set(Math.sin(ne),0,Math.cos(ne)),te.set(Math.cos(ne),0,-Math.sin(ne));let ce=me*Math.exp(-24*Ce);N.v.x=pe*te.x+ce*ee.x,N.v.z=pe*te.z+ce*ee.z}}};a.push(Le)}),a}var It=B,Yt=lt.clamp,qt=1/120,hh=Math.PI/180,K_=new It(0,1,0),Hc=new It,$_={kitchen:{x:-1.15,z:.07,w:.213,d:.203,top:.94,lip:[-1,0],x0:-1.48,x1:-.85,z0:-.66,z1:.38},bath:{x:.267,z:-.9,w:.26,d:.169,top:.848,lip:[0,1],x0:-.073,x1:.607,z0:-1.197,z1:-.654}};function Do(s,e){return{p:s,start:s.clone(),v:new It,old:s.clone(),radius:e}}function J_(s,e){let t=e==="pillow:sofa",n=t?17:[10,9,21,17][Number(e.at(-1))-1],i=t?-15:[2.6,-2,4,-5][Number(e.at(-1))-1],r=new ft().setFromEuler(new Ht(n*hh,i*hh,0,"YXZ")),o=r.clone().invert(),a=t?3:5,c=t?.228:.603,l=t?.207:.282,h=t?.069:.084,u=s.position.clone(),d=[],f=[],x=new It,g=new It,m=new It,p=new It,_=new It,v=new Pe,y=new ft,w=new ft,S=[];for(let M=0;M<3;M++)for(let I=0;I<a;I++){let F=new It((I/(a-1)-.5)*c,(M-1)*l/2,0),O=h+(I===(a-1)/2&&M===1?.01:0),G=Do(F.clone().applyQuaternion(r).add(u),O);G.rest=F,G.offset=new It,d.push(G)}function T(M,I,F){let O=d[M],G=d[I];f.push({a:O,b:G,length:O.p.distanceTo(G.p),strength:F})}for(let M=0;M<d.length;M++){let I=M%a,F=M/a|0;I&&T(M,M-1,.88),F&&T(M,M-a,.88),I&&F&&(T(M,M-a-1,.62),T(M-1,M-a,.62)),I>1&&T(M,M-2,.32),F>1&&T(M,M-2*a,.32)}s.traverse(M=>{if(!M.isMesh)return;let I=M.geometry,F=I.getAttribute("position"),O=F.array.slice();F.setUsage(Bt);let G=new Float32Array(F.count*2),H=new Uint8Array(F.count);for(let R=0;R<F.count;R++){p.fromBufferAttribute(F,R).sub(u).applyQuaternion(o);let q=Yt((p.x/c+.5)*(a-1),0,a-1.00001),U=Yt(2*p.y/l+1,0,1.99999);H[R]=Math.floor(U)*a+Math.floor(q),G[2*R]=q%1,G[2*R+1]=U%1}I.computeBoundingSphere(),I.boundingSphere.radius+=.13,I.boundingBox&&I.boundingBox.expandByScalar(.13),S.push({attr:F,rest:O,uv:G,ids:H})});function C(){_.set(0,0,0);for(let M of d)_.add(M.p);_.multiplyScalar(1/d.length),x.subVectors(d[2*a-1].p,d[a].p).normalize(),g.subVectors(d[2*a+1].p,d[1].p),m.crossVectors(x,g).normalize(),g.crossVectors(m,x),y.setFromRotationMatrix(v.makeBasis(x,g,m)).normalize(),s.quaternion.multiplyQuaternions(y,o),s.position.copy(_),w.copy(s.quaternion).invert();for(let M of d)M.offset.subVectors(M.p,_).applyQuaternion(w).add(u).sub(M.start);for(let{attr:M,rest:I,uv:F,ids:O}of S){for(let G=0;G<M.count;G++){let H=O[G],R=F[2*G],q=F[2*G+1],U=d[H].offset,N=d[H+1].offset,z=d[H+a].offset,J=d[H+a+1].offset;p.copy(U).multiplyScalar((1-R)*(1-q)).addScaledVector(N,R*(1-q)).addScaledVector(z,(1-R)*q).addScaledVector(J,R*q),M.setXYZ(G,I[3*G]+p.x,I[3*G+1]+p.y,I[3*G+2]+p.z)}M.needsUpdate=!0}}function A(){s.position.copy(u),s.quaternion.identity();for(let{attr:M,rest:I}of S)M.array.set(I),M.needsUpdate=!0}return{name:e,object:s,particles:d,links:f,sync:C,restore:A,initial:r,active:!1,quiet:0}}function Q_(s,e,t){if(!s)return null;let n=s.position.clone(),i=new It,r=new It,o=[];s.traverse(x=>{if(!x.isMesh)return;let{position:g,normal:m}=x.geometry.attributes,p=[];for(let _=0;_<g.count;_++)g.getY(_)>.355||p.push([_,g.getX(_)-n.x,g.getZ(_)-n.z,m.getX(_),m.getZ(_)]);p.length&&o.push({position:g,normal:m,vertices:p})});let a=0,c=1,l=0,h={};function u(){let x=s.rotation.y,g=Math.cos(x),m=Math.sin(x);for(let{position:p,normal:_,vertices:v}of o){for(let[y,w,S,T,C]of v)p.setX(y,n.x+w*g-S*m),p.setZ(y,n.z+S*g+w*m),_.setX(y,T*g-C*m),_.setZ(y,C*g+T*m);p.needsUpdate=_.needsUpdate=!0}}function d(x,g,m){r.subVectors(s.position,x),r.y=0,i.addScaledVector(r.normalize(),g).clampLength(0,2.15),a=Yt(a+m,-14,14)}function f(x){let g=s.position,p=t?.wet&&t.sample(g.x,g.z,h).depth>0?Yt(h.level-.55,0,1.46):0;if(p>0||g.y>n.y){l+=x;let y=.016*Math.sin(3*l);i.y+=((n.y+p+y-g.y)*37-i.y*7)*x,p>0&&(i.x+=x*(Yt(h.vx,-1,1)+.22*Math.sin(l*.68)),i.z+=x*(Yt(h.vz,-1,1)+.27*Math.cos(l*.52)),a+=x*(.31*Math.sin(.87*l)+i.x-i.z))}else if(i.lengthSq()<1e-5&&Math.abs(a)<.006)return;g.addScaledVector(i,x),g.y>1.49&&(g.y=1.49,i.y=0),g.y<=n.y&&(g.y=n.y,i.y=0);let _=Yt(g.x,2.33,3.5),v=Yt(g.z,-.263,.844);_!==g.x&&(i.x*=-.32),v!==g.z&&(i.z*=-.32),g.x=_,g.z=v,s.rotation.y+=a*x,i.multiplyScalar(Math.exp(-3.2*x)),a*=Math.exp(-1.24*x),u()}return{update:f,push:d,position:s.position,activate(x){c=-c,d(x,.89,c*10.4),e("roll",s.position)},reset(){i.set(0,0,0),a=l=0,c=1,s.position.copy(n),s.quaternion.identity(),u()}}}function e1(s,e,t){let n=(...u)=>new $e(new It(...u.slice(0,3)),new It(...u.slice(3))),i=e.map(u=>n(...u)),r=[];function o(u,d,f=0){let x=s.get(u);x&&r.push({node:x,bounds:d,yaw:f,origin:x.position.clone(),angle:x.rotation.y+f})}if(t){let u=(d,f,x,...g)=>{let m=i.findIndex(({min:p})=>p.x===d&&p.y===f&&p.z===x);m>=0&&i.splice(m,1,...g)};i.push(n(-4.03,.006,.786,-3.7,.354,1.238));for(let[d,f,x]of[[-5.7263,0,-.7],[-5.8551,.34,-.6124],[-5.5802,.358,-.7023],[-5.3018,.34,-.8879],[-5.2951,.385,-.8814],[-5.2935,.42,-.8836],[-5.0505,.34,-.9994],[-5.0463,.371,-.9929],[-5.0414,.424,-.9869]])u(d,f,x);u(-.07,0,-1.205,n(-.073,.004,-1.197,.607,.848,-.654)),u(-.51,0,-1.17,n(-.51,.004,-1.17,-.09,.82,-.945),n(-.49,.004,-.945,-.11,.416,-.45)),u(-3.5,.04,-1.3,n(-3.5,.002,-1.3,-2.86,1.84,-.751),n(-3.5,.002,-.751,-3.45,1.84,-.6),n(-2.91,.002,-.751,-2.86,1.84,-.6)),u(-5.58,.175,-.05,n(-5.58,.175,-.05,-4.96,.442,.56),n(-4.96,.175,-.05,-4.36,.442,.098),n(-4.96,.175,.098,-4.36,.295,.56),n(-4.96,.295,.51,-4.36,.405,.53),n(-4.41,.295,.098,-4.39,.405,.53)),u(-4.7487,.446,.3077),u(-4.6327,.446,.3951),u(5.7604,.265,-.5674,n(5.76,.265,-.567,7.33,.618,1.492)),u(5.6828,.2794,-.6553,n(5.71,.279,-.628,7.38,.682,.985)),u(5.6911,.5927,.4375,n(5.79,.682,.77,7.3,.735,1.016)),u(-4.81,.45,.8426,n(-4.78,.49,1.246,-4.31,.94,1.5)),u(.672,.38,-.4705,n(.677,.022,-1.2,.751,.481,.24),n(.707,.06,-1.209,1.395,.153,.257));for(let[d,f,x,g,m,p,_,v]of t.obbs){let y=d===-5.34&&x===-.74?[n(-g,.147,-p,g,.572,p),...[-.535,.535].flatMap(w=>[-.15,.15].map(S=>n(w-.02,0,S-.02,w+.02,.15,S+.02)))]:[n(-g,f,-p,g,m,p)];r.push({origin:new It(d,0,x),angle:Math.atan2(v,_),bounds:y})}}for(let u=0;u<3;u++)o("drawer:"+u,[n(-.152,-.132,-.48,.152,.132,.026)]);o("closetL",[n(-.393,.014,.002,-.003,2.074,.038)]),o("closetR",[n(.003,.014,.002,.393,2.074,.038)]),o("bathDoor",[n(0,.019,-.015,.572,2.088,.054)]);for(let[u,d]of[["freezer",.255],["fridge",.629]])o(u,[n(-.62,-d,-.044,0,d,.028),n(-.544,-d,-.158,-.076,d,-.044)]);let a=s.get("lift");a&&o("lift",[n(-4.954,.406,.106,-4.36,.442,.56),n(-4.742,.443,.312,-4.623,.539,.411)].map(u=>u.translate(a.position.clone().negate()))),o("shower",[n(-.037,-1.627,-.71,.038,-.043,0)]),o("chair",[n(-.3,0,-.3,.3,.124,.3),n(-.052,.12,-.052,.052,.42,.052),n(-.274,.389,-.224,.274,.54,.266),n(-.247,.49,-.312,.247,1.07,-.137),n(-.162,1.07,-.37,.162,1.31,-.154)],143*hh);let c=r.filter(u=>u.node);for(let u of r){u.c=Math.cos(u.angle),u.s=Math.sin(u.angle),u.reach2=0;for(let{min:d,max:f}of u.bounds){let x=Math.max(-d.x,f.x),g=Math.max(-d.z,f.z);u.reach2=Math.max(u.reach2,(Math.hypot(x,g)+.15)**2)}}function l(u){let d=!1;for(let f of c){let{node:x,origin:g}=f,m=x.rotation.y+f.yaw,p=x.name==="shower"?-.71*x.scale.z:null;f.moved=g.distanceToSquared(x.position)>1e-12||Math.abs(m-f.angle)>1e-6||p!==null&&Math.abs(f.bounds[0].min.z-p)>1e-6,f.vx=(x.position.x-g.x)/(u*qt),f.vz=(x.position.z-g.z)/(u*qt),f.moved&&(d=!0,g.lerp(x.position,1/u),f.angle+=(m-f.angle)/u,f.c=Math.cos(f.angle),f.s=Math.sin(f.angle),p!==null&&(f.bounds[0].min.z+=(p-f.bounds[0].min.z)/u))}return d}let h=i.filter((u,d)=>{if(d<49)return!0;let{x:f,y:x,z:g}=u.getSize(new It);return x<.06&&f>.45&&g>.19||x>.4&&f>.26&&g>.29&&u.min.y<2.2&&u.max.z<0});return{solids:i,frames:r,moving:c,advance:l,blockers:h}}function uh(s,e,{origin:t,c:n,s:i}){let r=e.x-t.x,o=e.z-t.z;return s.set(r*n-o*i,e.y-t.y,r*i+o*n)}function Vp(s,e,t,n,i,r,o){let a=Q_(s.get("chair"),n,r),c=[],l=s.get("ball"),h=new It,u=new It,d=new It,f=new It,x=new It,g=new ft,m=new Wn,{solids:p,frames:_,moving:v,advance:y,blockers:w}=e1(s,t,i),S=Array.from({length:32},(L,D)=>{let K=D*.5-7;return p.filter($=>$.min.x<=K+.65&&$.max.x>=K-.15)});for(let[L,D]of s)L.startsWith("pillow:")&&c.push(J_(D,L));let T;if(l){let L=Do(l.position,.11);T={name:"ball",object:l,particles:[L],links:[],active:!1,quiet:0,sync(){},restore(){l.quaternion.identity()}},c.push(T)}o&&r&&c.push(...zp(o,p,Do));let C=o?kp(o,p,Do):[];for(let L of C)s.set(L.name,L.object);c.push(...C);let A={},M=[];function I(L){for(let D of M){let{pool:K,x:$,z:oe,w:ye,d:he,lip:fe}=D;if(K.volume<=0||K.submerged||Math.abs(L.p.x-$)>ye||Math.abs(L.p.z-oe)>he)continue;let Se=.32*D.rush;return A.level=K.level+.014*D.rush,A.depth=K.level-K.floor,A.vx=fe[0]*Se,A.vz=fe[1]*Se,A.pool=K,!0}return!1}function F(L){A.pool=null;let D=I(L)?A:r.sample(L.p.x,L.p.z,A),K=L.lift||0;return D.depth>0?Yt(.5+(D.level-L.p.y-K)/(2*(L.radius+K)),0,1):0}function O(L,D){L.sheet=null;for(let K of M){if(K.rush<=0)continue;let{x0:$,x1:oe,z0:ye,z1:he,top:fe,lip:Se}=K,{x:Ne,y:we,z:De}=L.p;if(Ne<$||Ne>oe||De<ye||De>he||we<fe||we>fe+L.radius+.1)continue;let j=D.phase+D.age*1.7,de=K.rush*(.34+.08*Math.sin(j)),ve=Ne-K.x,Me=De-K.z,be=Math.hypot(ve,Me)||1;ve=Se[0]+.45*ve/be+.12*Math.cos(j),Me=Se[1]+.45*Me/be+.12*Math.sin(.8*j);let xe=Math.hypot(ve,Me);return L.sheet={vx:de*ve/xe,vz:de*Me/xe},L.sheet}return null}function G(L){let D=!1;for(let K of M){let{pool:$}=K;K.spilling=$.spill>1e-7?K.spilling+L:0;let oe=K.spilling>.8?Math.min(1,$.spill/(.6*K.flow)):0;K.rush+=(oe-K.rush)*Math.min(1,L*(oe>K.rush?1.5:.6)),K.rush<.01&&(K.rush=0),($.volume>0||K.rush>0)&&(D=!0)}return D}let H=new ft,R=new ft,q=new ft().setFromAxisAngle(K_,Math.PI),U=!1,N=null,z=.9,J=0,k=0,ee=0,te=0,re=!1;function X(L){if(!(L.launch&&!L.object.visible)){if(!L.active&&L!==T&&!L.launch){for(let D=0;D<6;D++)E(L);for(let D of L.particles)D.old.copy(D.p),D.v.set(0,0,0)}L.active=!0,L.quiet=0}}function Y(L){if(N)return!1;if(L==="chair"&&a)return a.activate(e.position),!0;let D=c.find(K=>K.name===L);if(!D||D.launch)return!1;if(X(D),D===T){e.getWorldDirection(h),h.y=0;let K=T.particles[0].v;K.addScaledVector(h.normalize(),4.25),K.y=Math.max(1.48,K.y+1.48),K.clampLength(0,7.5),D.impactUntil=k+.9,te=.28,n("kick",l.position)}else N=D,D.lifted=k,D.initial?(H.multiplyQuaternions(D.object.quaternion,D.initial),U=f.set(0,0,1).applyQuaternion(H).dot(e.getWorldDirection(h))>0):(H.copy(e.quaternion),U=!1),z=.9,n(D.sound||"cloth",D.object.position);return!0}function ne(L,D=Hc){if(!N)return!1;e.getWorldDirection(h);for(let K of N.particles)K.v.copy(D||Hc).multiplyScalar(L?.45:.22),L&&(K.v.addScaledVector(h,N.toss??4.7),K.v.y+=1.02+K.rest.x*1.8),K.v.clampLength(0,7.5);return N.impactUntil=L?k+.8:0,X(N),n(N.sound||"cloth",N.object.position),N=null,!0}function _e(){N=null,re=!1;for(let L of M)L.rush=L.spilling=0;ee=te=J=k=0;for(let L of c){for(let D of L.particles)D.immersion=0,D.p.copy(D.start),D.old.copy(D.start),D.v.set(0,0,0);L.restore(),L.age=L.nextWave=0,L.active=!1,L.impactUntil=0}a?.reset()}let ge=new It,Le=new Wn;function Ce(L,D,K){return D.drifter?.visible||!L.intersectBox(D,f)?K:Math.min(K,Math.max(.18,f.distanceTo(L.origin)-.136))}function Ae(){e.getWorldDirection(h),m.set(e.position,h);let L=z;for(let D of p)L=Ce(m,D,L);for(let D of _){uh(Le.origin,m.origin,D),Le.direction.set(h.x*D.c-h.z*D.s,h.y,h.x*D.s+h.z*D.c);for(let K of D.bounds)L=Ce(Le,K,L)}d.copy(e.position).addScaledVector(h,L),R.copy(e.quaternion),U&&R.multiply(q)}function Ge(L,D,K){if(D.drifter?.visible)return;let{p:$,radius:oe}=L,{min:ye,max:he}=D,fe=K?uh(ge,$,K):$;if(fe.x+oe<=ye.x||fe.x-oe>=he.x||fe.y+oe<=ye.y||fe.y-oe>=he.y||fe.z+oe<=ye.z||fe.z-oe>=he.z)return;f.copy(fe).clamp(ye,he).sub(fe);let Se=f.length();if(Se>=oe)return;if(Se<1e-8){let we=Math.min(fe.x-ye.x,he.x-fe.x),De=Math.min(fe.y-ye.y,he.y-fe.y),j=Math.min(fe.z-ye.z,he.z-fe.z),de=Math.min(we,De,j);de===we?f.set(fe.x-ye.x===we?1:-1,0,0):de===De?f.set(0,fe.y-ye.y===De?1:-1,0):f.set(0,0,fe.z-ye.z===j?1:-1),Se=-de}else f.multiplyScalar(1/Se);if(K&&f.set(f.x*K.c+f.z*K.s,f.y,f.z*K.c-f.x*K.s),$.addScaledVector(f,Se-oe),L===Oe){L.displaced=!0;let we=L.v.dot(f);we>0&&L.v.addScaledVector(f,-we);return}f.y<-.48&&(L.ground=!0,L.support=K);let Ne=L.v.dot(f);Ne>L.speed&&(L.speed=Ne,L.hit.copy(f))}function W(L){let D=S[Yt(Math.floor((L.p.x+7)*2),0,S.length-1)];for(let K of D)Ge(L,K);for(let K of _){let $=L.p.x-K.origin.x,oe=L.p.z-K.origin.z;if(!($*$+oe*oe>K.reach2))for(let ye of K.bounds)Ge(L,ye,K)}}let Oe=Do(e.position,.133);function ae(L,D,K=Hc){let $=Math.max(1,Math.ceil(D.length()/.065));Oe.p=L,Oe.v=K;for(let oe=0;oe<$;oe++)L.addScaledVector(D,1/$),Oe.displaced=!1,W(Oe),Oe.displaced&&W(Oe),L.x=Yt(L.x,-6.01,7.665),L.y=Yt(L.y,.14,2.67),L.z=Yt(L.z,-1.21,L.x>4?1.49:1.47)}function pe(L){for(let D of v)if(D.moved)for(let K of L.particles){uh(ge,K.p,D);for(let $ of D.bounds)if($.distanceToPoint(ge)<K.radius+.025)return!0}return!1}function me(L,D){if(!(N&&(L===N||D===N)&&k-N.lifted<.32))for(let K of L.particles)for(let $ of D.particles){let oe=K.radius+$.radius,ye=K.p.distanceToSquared($.p);if(ye>=oe*oe||ye<1e-10)continue;let he=Math.sqrt(ye);f.subVectors(K.p,$.p).multiplyScalar(1/he);let fe=L===N?.12:D===N?.88:(D.mass||1)/((L.mass||1)+(D.mass||1)),Se=$.v.dot(f)-K.v.dot(f),Ne=Se*Math.min(1.6,Math.sqrt(((L===N?0:D.mass)||1)/(L.mass||1)));L.knock&&L!==N&&Ne>2.4&&(X(L),L.knock(f,Ne*1.3));let we=Se*Math.min(1.6,Math.sqrt(((D===N?0:L.mass)||1)/(D.mass||1)));D.knock&&D!==N&&we>2.4&&(X(D),D.knock(x.copy(f).negate(),we*1.3)),Se>1.25&&(!L.active||!D.active)&&(!L.active&&D.impactUntil>k&&X(L),!D.active&&L.impactUntil>k&&X(D),f.subVectors(K.p,$.p).normalize());let De=Math.min(oe-he,.004);L.active&&K.p.addScaledVector(f,De*(D.active?fe:1)),D.active&&$.p.addScaledVector(f,-De*(L.active?1-fe:1)),f.y>.6&&(K.ground=!0),f.y<-.6&&($.ground=!0)}}c.forEach((L,D)=>{L.phase=D*2.4,L.age=L.nextWave=0,L.density??=L===T?.15:.34;for(let K of L.particles)K.hit=new It,K.immersion=0});function Ie(L,D){let K=F(L),{v:$,p:oe}=L;if(K>0){let ye=Math.hypot($.x,$.z),he=!L.immersion&&$.y<-.6;if((he||ye>.28)&&k>=D.nextWave&&(A.pool?A.pool.impact(oe.x,oe.z,he?Math.min(.5,-$.y*.2):.08,L.radius*1.6+.01):r.disturb(oe.x,oe.z,he?Math.min(.42,-$.y*.1):Math.min(.12,ye*.075)),D.nextWave=k+.16),D!==N){let fe=Math.min(1,K*6)*(D.heavy?.04:1),Se=D.phase+D.age*.52,Ne=A.pool?.08:1,we=Yt(A.vx,-1.6,1.6)+Ne*.17*Math.cos(Se),De=Yt(A.vz,-1.6,1.6)+Ne*(.18*Math.sin(.81*Se)-.12*oe.z);$.x+=(we-$.x)*qt*3*fe,$.z+=(De-$.z)*qt*3*fe;let j=1+.09*Math.sin(D.phase+D.age*3.6);$.y+=qt*(9.81*Math.min(3,j*K/D.density)-$.y*6*fe)}}L.immersion=K}let ce=[385,29];function Z(L){L.age+=qt;for(let D of L.particles){if(D.old.copy(D.p),D.ground=!1,D.support=null,D.speed=0,N===L){f.copy(D.rest).applyQuaternion(H).add(d).sub(D.p);let[K,$]=L.grip||ce;D.v.addScaledVector(f,qt*K).multiplyScalar(Math.exp(-qt*$))}else D.v.y-=9.81*qt,D.v.multiplyScalar(L===T?.999:.996);re?(Ie(D,L),O(D,L)):D.sheet=null,D.p.addScaledVector(D.v.clampLength(0,8),qt)}}function E(L){for(let{a:D,b:K,length:$,strength:oe}of L.links){f.subVectors(K.p,D.p);let ye=.5*oe*(1-$/Math.max(f.length(),1e-5));D.p.addScaledVector(f,ye),K.p.addScaledVector(f,-ye)}for(let D of L.particles)W(D)}function b(L){let D=L===T,K=!1,$=0;for(let oe of L.particles){if(oe.v.subVectors(oe.p,oe.old).multiplyScalar(1/qt),oe.speed>.58){let Se=D?.62:L.heavy?.04:.075;oe.v.addScaledVector(oe.hit,-oe.speed*Se-oe.hit.dot(oe.v)),oe.speed>(L.heavy?.75:1.28)&&L!==N&&k>ee&&(ee=k+.13,n(D?"bounce":L.heavy?"thud":"bump",oe.p,oe.speed))}L.motion?.(qt,L===N,oe.ground,oe.speed,n);let ye=oe.sheet||oe.support,he=ye?.vx||0,fe=ye?.vz||0;if(oe.ground&&L.rolling?.())K=!0;else if(oe.ground){K=!0;let Se=D?.011:.163;oe.v.x+=(he-oe.v.x)*Se,oe.v.z+=(fe-oe.v.z)*Se}if(oe.v.clampLength(0,7.5),D){u.set(oe.v.z-fe,0,he-oe.v.x);let Se=u.length()*qt/oe.radius;Se>1e-7&&l.quaternion.premultiply(g.setFromAxisAngle(u.normalize(),Se))}$=Math.max($,oe.v.lengthSq())}if(L.quiet=K&&$<.0025&&!L.particles.some(oe=>oe.sheet)&&!L.restless?.()?L.quiet+qt:0,L!==N&&L.quiet>.22){L.active=!1;for(let oe of L.particles)oe.v.set(0,0,0)}}function V(){k+=qt,N&&H.slerp(R,.12);for(let L of c)L.active&&Z(L);for(let L=0;L<4;L++){for(let D=0;D<c.length;D++){let K=c[D];if(!(K.launch&&!K.object.visible))for(let $=D+1;$<c.length;$++){let oe=c[$];oe.launch&&!oe.object.visible||!(K.active||oe.active)||K.object.position.distanceToSquared(oe.object.position)>1.27||me(K,oe)}}for(let D of c)D.active&&E(D)}for(let L of c)L.active&&(L.changed=!0,b(L))}function Q(L,D=Hc){let K=Yt(L,0,.066);if(te-=K,te<=0&&D&&D.lengthSq()>.012&&(a&&e.position.y<1.45&&(x.subVectors(a.position,e.position),x.y=0,x.lengthSq()<.258&&x.dot(D)>0&&(a.push(e.position,Math.min(1.35,D.length()*.66),x.x*D.z-x.z*D.x),te=.18)),l&&(x.subVectors(l.position,e.position),x.lengthSq()<.094&&x.dot(D)>0))){X(T);let $=T.particles[0].v;$.addScaledVector(D,1.2).clampLength(0,5),$.y=Math.max($.y,.84),T.impactUntil=k+.7,te=.27,n("kick",l.position)}if(te<=0&&D&&D.lengthSq()>.012)for(let $ of C){if($===N||(x.subVectors($.object.position,e.position),x.lengthSq()>.1||x.dot(D)<=0))continue;X($),$.particles[0].v.addScaledVector(D,.2).clampLength(0,.8),$.knock(D,6+D.length()*1.5),te=.3,n("clank",$.object.position)}if(re=(r?.wet||!1)|G(K),re){for(let $ of c)if(!$.active){for(let oe of $.particles)if(!(F(oe)<$.density+.035&&!($.launch&&O(oe,$)))){$.launch?.(),X($);break}}}a?.update(K),J+=K;for(let $=Math.floor(J/qt);$>0;$--){if(J-=qt,y($)){for(let oe of c)!oe.active&&(!oe.launch||oe.object.visible)&&pe(oe)&&X(oe);Oe.p=e.position,Oe.v=D,Oe.displaced=!1;for(let oe of v)if(oe.moved)for(let ye of oe.bounds)Ge(Oe,ye,oe);Oe.displaced&&W(Oe)}N&&Ae(),c.some(oe=>oe.active)&&V()}for(let $ of c)$.changed&&($.sync(),$.changed=!1)}return{update:Q,reset:_e,activate:Y,release:ne,move:ae,blockers:w,bodies:c,sinks(L,D){M=Object.entries($_).filter(([K])=>L[K]).map(([K,$])=>({...$,pool:L[K],flow:D[K].flow*D[K].speed,rush:0,spilling:0}))},holding:()=>N!==null,adjust(L){z=Yt(z+L,.58,2.2)}}}var t1=[{key:"living",center:[-5.119,.484,.053],rim:.526,drifter:"candle"},{key:"bedroom",center:[5.227,.618,1.239],rim:.656}],n1=.013,Gp=[.015,.04],Hp=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,i1=`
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
}`,s1=`
varying vec2 vUv;
uniform float lit;
void main(){
  vec2 p=vUv*2.-1.;
  float d=dot(p,p);
  float a=(exp(-d*4.)*.42+exp(-d*28.)*.45)*lit*(1.-smoothstep(.8,1.,d));
  gl_FragColor=vec4(vec3(1.,.62,.27)*a,a);
}`,r1=`
uniform float fade;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=(1.-smoothstep(.2,1.,dot(p,p)))*fade;
  gl_FragColor=vec4(vec3(.62,.61,.6),a*.32);
}`;function Wp(s,e,t,n,i){let r={transparent:!0,depthWrite:!1,blending:ms,side:At},o=new nn(1,1).translate(0,.5,0),a=new nn(1,1),c={},l=t1.map((g,m)=>{let p=new Ze(o,new st({vertexShader:Hp,fragmentShader:i1,...r,uniforms:{lit:{value:0},sway:{value:0},time:{value:0}}})),_=new Ze(a,new st({vertexShader:Hp,fragmentShader:s1,...r,uniforms:{lit:{value:0}}}));_.scale.setScalar(.26),_.renderOrder=p.renderOrder=2;let v=18,y=new Float32Array(v*3),w=new rt;w.setAttribute("position",new We(y,3));let S=new wn(w,new st({vertexShader:"uniform float size;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*(.6+position.y*30.)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:r1,transparent:!0,depthWrite:!1,uniforms:{fade:{value:0},size:{value:900*.0045}}}));S.frustumCulled=p.frustumCulled=_.frustumCulled=!1,p.visible=_.visible=S.visible=!1,s.add(p,_,S);let T=new B(...g.center);return{...g,id:"candle:"+g.key,flame:p,halo:_,smoke:S,positions:y,on:!1,lit:0,snuffed:-10,seed:m*17.3,local:new B(0,g.rim-n1-T.y,0),base:new B,center:T,sphere:new ut(T.clone(),.06),body:g.drifter?t.bodies.find(C=>C.name===g.drifter):null}}),h=new B,u=new B;function d(g){let m=l.find(p=>p.id===g);return m?(m.on=!m.on,m.on||(m.snuffed=m.time??0),m):null}function f(){for(let g of l)g.on&&(g.on=!1,g.snuffed=g.time??0)}function x(g,m,p){l.forEach((_,v)=>{_.time=g;let{flame:y,halo:w,smoke:S,body:T}=_,C=T?.object.visible;C?(_.base.copy(_.local),_.base.y+=T.object.userData.lift||0,_.base.applyQuaternion(T.object.quaternion).add(T.object.position)):_.base.copy(_.local).add(_.center),_.sphere.center.set(_.base.x,_.base.y-.03,_.base.z),_.on&&!C&&n.wet&&(n.sample(_.base.x,_.base.z,c),c.depth>0&&c.level>_.base.y-.004&&(_.on=!1,_.snuffed=g)),_.lit=lt.damp(_.lit,+_.on,_.on?6:16,m);let A=_.seed+g,M=.86+.08*Math.sin(A*11.3)+.05*Math.sin(A*23.7+1.3)+.04*Math.sin(A*5.1+_.seed),I=p*(.3+.3*Math.sin(A*1.7))*Math.sin(A*7.9),F=_.lit>.01;if(y.visible=w.visible=F,F){y.position.copy(_.base),u.subVectors(e.position,_.base),y.rotation.set(0,Math.atan2(u.x,u.z),0);let G=Math.min(1,_.lit*1.25);y.scale.set(Gp[0]*(.85+.15*G),Gp[1]*G*M*(1+.15*Math.abs(I)),1),y.material.uniforms.lit.value=G,y.material.uniforms.sway.value=.12*I,y.material.uniforms.time.value=g+_.seed,w.position.copy(_.base).add(h.set(0,.012,0)),w.quaternion.copy(e.quaternion),w.material.uniforms.lit.value=_.lit*M}i.candles.value[v].set(_.base.x,_.base.y+.014,_.base.z,_.lit*M);let O=g-_.snuffed;if(S.visible=O<3.2,S.visible){S.position.copy(_.base);let G=_.positions;for(let H=0;H<G.length/3;H++){let R=O*.075-H*.0055;G[3*H]=.006*Math.sin(R*90+_.seed)*R*12,G[3*H+1]=R<0?-50:R+.004,G[3*H+2]=.006*Math.cos(R*70+_.seed)*R*12}S.geometry.attributes.position.needsUpdate=!0,S.material.uniforms.fade.value=(1-Math.min(1,O/3.2))*Math.min(1,O*8)}})}return{list:l,toggle:d,out:f,update:x,any:()=>l.some(g=>g.on)}}var{damp:Zn,clamp:vS,smoothstep:fh}=lt,o1=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Xp=["living","office","bedroom"],qp={westN:.6,westS:.06,eastN:.96,eastS:.92},a1=new Ee("#9ec9e7"),c1=new Ee("#ec906d"),l1=new Ee("#152343"),ln={sunrise:7,sunset:17.5,clouds:.18,wind:4};async function Yp(){try{let s=await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442&current=cloud_cover,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=America%2FNew_York&forecast_days=1");if(!s.ok)return;let{daily:e,current:t}=await s.json(),n=i=>Number(i.slice(11,13))+Number(i.slice(14,16))/60;ln.sunrise=n(e.sunrise[0]),ln.sunset=n(e.sunset[0]),ln.clouds=t.cloud_cover*.01,ln.wind=t.wind_speed_10m,ln.weather=t.weather_code}catch{}}function Zp(s,e,t,n){let{groups:i,u:r,survey:o}=s,a=up(t,i),c=Np(i,r,()=>f),l=Op(i,a),h=bp(e,i,t,n);r.film.value=c.fire;let u=i.get("projector")?.children.find(k=>k.userData.flag==="glow"),d=o.boxes.slice();d.push([-6.31,0,-1.36,-6.155,2.82,1.61],[7.804,0,-1.2,7.96,2.82,1.66]);let f=zd(),x=Vp(i,t,d,a.foley,o,f,s.rooms),g=op(e,i,r,t,f);x.sinks(g.pools,An);let m=kd(e,t,f,r,g.copy,n),p=Yd(e,f,a.foley,x.blockers),_=Wp(e,t,x,f,r),v={flood:f,flock:p,record:l,candles:_,immersion:0,water:g.pools,screens:c,physics:x,mirrors:h,audio:a,boxes:d,lights:{living:!0,office:!0,bedroom:!0,kitchen_uc:!0,kitchen_ceil:!1},lamps:{living:!0,office:!0,bedroom:!0,bath:!0,hall:!0,happylight:!0},fans:{living:1,office:1,bedroom:1},speed:1,hue:!0,hues:{L:!0,R:!0},monitors:!0,mode:"live",blinds:{...qp}},y=-10,w=-10,S=-1,T=0;function C(){Object.assign(v,{ac:!1,closetL:!1,closetR:!1,bathTap:!1,tubTap:!1,flushAt:-10,fridge:!1,freezer:!1,bathDoor:!0,shower:!1,valve:!1,tap:!1,stove:!1,lift:!1}),v.drawers=[!1,!1,!1],F(!1),Object.assign(v.blinds,qp),f.reset(),p.reset(),_.out(),v.immersion=0,x.reset(),g.reset()}C();function A(k){if(k)v.fans[k]=(v.fans[k]+1)%4;else{v.speed=(v.speed+1)%4;for(let ee of Xp)v.fans[ee]=v.speed}}let M=s.rooms.get("office").children.filter(k=>k.userData.flag==="glow");function I(k){v.monitors=k,c.setMonitors(k);for(let ee of M)ee.material.uniforms.glow.value=k?1.8:0}I(v.monitors);function F(k){v.projector=k,c.project(k),u&&(u.material.uniforms.glow.value=k?4:0)}function O(){return v.projector||v.hue||v.monitors||[...Object.values(v.lamps),...Object.values(v.lights)].some(Boolean)}function G(k,ee,te){if(x.activate(k))return!0;let[re,X]=k.split(":");if(k==="vinyl")return l.activate();if(c.activate(k,ee))return a.foley("screen",i.get(k)?.position),!0;switch(re){case"candle":{let Y=_.toggle(k);return Y?(a.foley(Y.on?"candle:light":"candle:blow",Y.base),!0):!1}case"duck":return p.activate(Number(X),te),!0;case"drain":{let Y=v.water[X];if(!Y)return!1;Y.open=!Y.open;let ne=new B(...An[X].drain);return Y.impact(ne.x,ne.z,.59,.045),a.foley(k,ne),!0}case"tubTap":case"valve":return v[re]=!v[re],v[re==="valve"?"tubTap":"valve"]=!1,a.foley(k,i.get("valve").position),!0;case"flush":if(te-v.flushAt<5)return!0;v.flushAt=te;break;case"closetL":case"closetR":case"bathTap":case"stove":case"fridge":case"freezer":case"bathDoor":case"tap":case"shower":case"lift":v[re]=!v[re];break;case"ac":case"vent":v.ac=!v.ac;break;case"projector":case"bedRemote":F(!v.projector);break;case"drawer":v.drawers[X]=!v.drawers[X];break;case"blind":v.blinds[X]=v.blinds[X]>.4?.06:X==="westN"?.71:.98;break;case"lamp":if(X in v.lamps){v.lamps[X]=!v.lamps[X];break}v.lights[X]=!v.lights[X];break;case"switch":case"ceil":X==="bath"?v.lamps.bath=!v.lamps.bath:v.lights[X]=!v.lights[X];break;case"mirror":if(X==="hall"||X==="bath")v.lamps[X]=!v.lamps[X];else return!1;break;case"fan":A(X);break;case"hue":{let Y=v.hues;X in Y?Y[X]=!Y[X]:Y.L=Y.R=!(Y.L||Y.R),v.hue=Y.L||Y.R;break}case"monitors":case"monitor":case"portraitMonitor":I(!v.monitors);break;case"master":{let Y=!O();for(let ne of[v.lights,v.lamps])for(let _e in ne)ne[_e]=Y;Y||F(!1),v.hues.L=v.hues.R=v.hue=Y,I(Y);break}case"echo":return w=te,a.foley("alexa"),!0;case"reset":C();break;default:return!1}return a.foley(k,i.get(k)?.position),!0}function H(k,ee){for(let te of i.get(k).children){let re=te.material.uniforms?.glow;re&&(re.value=ee)}}Yp(),setInterval(Yp,900*1e3);let R=u1(e),q=ap(e),U=Id(e,r,n),N=new pn(new Jn(.012,1,.016),new Rt({color:4209207,metalness:.52}),4),z=new ht;N.frustumCulled=!1,e.add(N);function J(k,ee,te){let{lights:re,lamps:X}=v;if(l.update(k),ee>=T){let[b,V,Q]=o1.format(new Date).split(":").map(Number);S=b+V/60+Q/3600,T=ee+.25}let Y=v.mode==="live",ne=v.mode==="day"?1:0,_e=v.mode==="dusk"?1:0;if(Y){let b=Math.min(S-ln.sunrise,ln.sunset-S);ne=fh(b,-.22,.83),_e=(1-ne)*fh(b,-.84,-.03)}r.day.value=Zn(r.day.value,ne,11,k),r.dusk.value=Zn(r.dusk.value,_e,11,k);let{x:ge,z:Le}=t.position,Ce=ge<-3.5?re.living||X.living:ge<-.79?re.kitchen_ceil||re.kitchen_uc:ge<1.48?Le<.28?X.bath:X.hall:ge<4?re.office||X.office||X.happylight:re.bedroom||X.bedroom;h.illuminate(r.day.value+.31*r.dusk.value,Ce),h.tick(),q(ee,r.day.value,r.dusk.value,t.position),e.background.copy(l1).lerp(a1,r.day.value).lerp(c1,r.dusk.value),r.time.value=ee,r.projector.value=Zn(r.projector.value,v.projector&&c.fire.image.readyState>=2?1:0,10,k);let Ae=Y?fh(S,(ln.sunrise+ln.sunset)/2-1.25,(ln.sunrise+ln.sunset)/2+1.25):.83;r.solar.value.set(.06+Ae,.06+1-Ae);let Ge=c.getMode();Ge==="fireplace"?r.tvLight.value.setRGB(.63+.09*Math.sin(ee*9)+.04*Math.cos(ee*16),.158,.029):Ge==="spotify"?r.tvLight.value.setRGB(.062,.081,.071):Ge==="league"?r.tvLight.value.setRGB(.053,.078,.113):r.tvLight.value.setRGB(0,0,0),r.cloud.value.set(Y?1-ln.clouds*.63:1,0),r.air.value=.015*ln.wind+.17,r.breeze.value.set(v.fans.living*.52+(v.ac?1.45:0),v.fans.office*.47,v.fans.bedroom*.48);let W=i.get("vent");W.rotation.z=Zn(W.rotation.z,v.ac?.79+.14*Math.sin(ee*.736):0,5,k);for(let b of i.get("ac").children)b.userData.flag==="glow"&&(b.material.uniforms.glow.value=v.ac&&v.anyLight()?1.8:0);r.switches.value.set(+re.living,+re.office,+re.bedroom,+re.kitchen_ceil),r.lamps.value.set(+X.living,+X.office,+X.bedroom,+re.kitchen_uc),r.extra.value.set(+X.bath,+X.hall,+X.happylight),r.hue.value.set(+v.hues.L,+v.hues.R),r.monitors.value=+v.monitors,r.fire.value=v.stove?.83+.17*Math.sin(ee*28):0,r.fridge.value=+(v.fridge||v.freezer);let Oe=0;for(let[b,V]of Object.entries(v.blinds)){let Q=i.get("blind:"+b);Q.scale.y=Zn(Q.scale.y,V,6,k),r.blinds.value.setComponent(Oe++,1.04-.92*Q.scale.y)}for(let b of Xp){let V=i.get("fan:"+b);V.userData.rpm=Zn(V.userData.rpm||0,[0,1.05,3.5,8.7][v.fans[b]],2.5,k),V.rotation.y-=k*V.userData.rpm,H("ceil:"+b,re[b]?3:0),H("lamp:"+b,X[b]?b==="office"?1.53:b==="living"?1.12:1.7:0)}for(let b of["kitchen_uc","kitchen_ceil","bath","hall","happylight"])H("lamp:"+b,re[b]??X[b]?2.3:0);for(let b of["L","R"])H("hue:"+b,v.hues[b]?1.84:0);for(let[b,V]of[["bathDoor",1.605],["fridge",1.6],["freezer",1.6],["closetL",-1.77],["closetR",1.77]]){let Q=i.get(b);Q.rotation.y=Zn(Q.rotation.y,v[b]?V:0,7,k)}let ae=i.get("shower");ae.scale.z=Zn(ae.scale.z,v.shower?.19:1,7,k);for(let b=0;b<v.drawers.length;b++){let V=i.get("drawer:"+b),Q=V.userData.origin.z+(v.drawers[b]?.405:0);V.position.z=Zn(V.position.z,Q,8,k)}let pe=i.get("valve");pe.rotation.z=Zn(pe.rotation.z,v.valve?-1.8:v.tubTap?1.12:0,8,k),g.update(ee,k,v,r.day.value+.31*r.dusk.value),f.update(k,i.get("bathDoor").rotation.y),p.update(ee,k),_.update(ee,k,r.air.value*(1+v.fans[ge<0?"living":"bedroom"]*.4));let me=.022+.43*(r.day.value+.26*r.dusk.value)+.54*Number(Ce),Ie=m(k,ee,me);v.immersion>.5!=Ie>.5&&f.wet&&ee-y>.8&&(y=ee,f.disturb(t.position.x,t.position.z,.56),a.foley("splash")),v.immersion=Ie,U(ge);let ce=i.get("lift");ce.userData.open=Zn(ce.userData.open||0,+v.lift,7,k),ce.position.copy(ce.userData.origin),ce.position.y+=.2*ce.userData.open,ce.position.z+=.14*ce.userData.open;let Z=.036+.2*ce.userData.open,E=-.222+.14*ce.userData.open;z.rotation.x=Math.atan2(E,Z),z.scale.y=Math.hypot(Z,E);for(let b=0;b<4;b++)z.position.set(b<2?-4.899:-4.451,.37+Z/2,(b%2?.51:.36)+E/2),z.updateMatrix(),N.setMatrixAt(b,z.matrix);N.instanceMatrix.needsUpdate=!0,i.get("flames").visible=v.stove,H("flames",2*r.fire.value),i.get("coats").rotation.x=.013*Math.sin(ee*1.63)*r.air.value,H("echo",ee-w<3.6?2+Math.sin((ee-w)*5):0),i.get("hand:h").rotation.x=-S*Math.PI/6,i.get("hand:m").rotation.x=-S*2*Math.PI,i.get("hand:s").rotation.x=-S*120*Math.PI;for(let b of s.rooms.get("outside")?.children||[])b.userData.flag==="glow"&&(b.material.uniforms.glow.value=1.25*(1-r.day.value));R(ee,Y?ln.weather:0),c.update(ee,t.position.x),x.update(k,te),a.update(ee,v,Y?ln.weather:0,S)}return Object.assign(v,{activate:G,anyLight:O,update:J})}function u1(s){let e=new rt,t=new Float32Array(1800);for(let r=0;r<t.length;r+=3)t[r]=r%2?-6.44-Math.random()*4:8.13+Math.random()*4,t[r+1]=Math.random()*6,t[r+2]=Math.random()*7-3.5;let n=new We(t,3);e.setAttribute("position",n);let i=new wn(e,new Xi({size:.019,color:14412799,transparent:!0,opacity:.54}));return s.add(i),(r,o)=>{if(i.visible=o>=51,!i.visible)return;let a=o>=71&&o<=77;i.material.size=a?.027:.012;for(let c=1;c<t.length;c+=3)t[c]=5-(c*1.391+r*(a?.58:4.4))%6;n.needsUpdate=!0}}var pt=B,vn=s=>document.querySelector(s),{clamp:dh,damp:ph}=lt,h1=new Set(["ovenClock","hand:h","hand:m","hand:s","coats","flames","mirror:knife"]),f1={tapHandle:"tap",bathHandle:"bathTap",toilet:"flush"},Er=(s,e)=>s.setAttribute("aria-pressed",String(!!e)),jp=new Set(["monitor","portraitMonitor"]);function Kp(s,e,t,n){let i=vn("#view"),r=vn("#controls"),o=vn("#aim"),{groups:a,survey:c}=e,l=new pt,h=(Z,E)=>t.physics.move(Z,E,l),u=new Set,d=new Map,f=new Ht(0,0,0,"YXZ"),x=!1,g=!1,m=null,p=0,_=0,v=null,y=null,w=0,S=new ps,T=new ke,C=3.65,A=[];for(let[Z,E]of a)if(!h1.has(Z))for(let b of E.children)b.isMesh&&b.userData.flag!=="mirror"&&!b.isReflector&&A.push(b);let M=t.physics.blockers,I=["mirror:hall","mirror:bath"].map(Z=>({id:Z,box:new $e().setFromObject(a.get(Z).children[0])})),F=[],O=new pt,G=Object.entries(An).map(([Z,{drain:E}])=>({id:"drain:"+Z,area:new ut(new pt(...E),Z==="tub"?.074:Z==="bath"?.042:.055)})),H=G.find(Z=>Z.id==="drain:bath").area,R=M.find(Z=>Z.containsPoint(H.center)),q=new $e(new pt(.99,.524,-1.17),new pt(1.11,.648,-.98)),U=[new ut(new pt(1.05,1.955,-.96),.102),new ut(new pt(1.05,.918,-1.12),.123)],N=[["tap",new $e(new pt(-1.345,.748,-.118),new pt(-.952,.922,.254))],["tap",new $e(new pt(-1.158,.92,.03),new pt(-.859,1.19,.143))],["bathTap",new $e(new pt(.029,.7,-1.14),new pt(.506,.846,-.741))],["bathTap",new $e(new pt(.211,.842,-1.145),new pt(.323,1.018,-.879))],["flush",new $e(new pt(-.437,.2,-.88),new pt(-.165,.44,-.515))],["hue:L",new $e(new pt(2.47,.735,-1.32),new pt(2.75,.82,-1.235))],["hue:R",new $e(new pt(3.02,.735,-1.32),new pt(3.3,.82,-1.235))]],z=new ut(new pt(5.344,.745,1.367),.102),J=new $e(new pt(4.721,1.662,-.92),new pt(6.012,2.391,-.905)),k=new $e(new pt(-2.53,.915,-1.28),new pt(-1.82,.965,-.7)),ee=["living","office","bedroom"].map(Z=>{let E="ceil:"+Z;return{id:E,sphere:new ut(a.get(E).position,.135)}}),te=[[-6.11,-.96,-.32,"westN"],[-6.11,.53,1.23,"westS"],[7.75,-1.04,-.34,"eastN"],[7.75,.44,1.14,"eastS"]];function re(Z=innerWidth/2,E=innerHeight/2){s.updateMatrixWorld(),T.set(Z/innerWidth*2-1,1-E/innerHeight*2),S.setFromCamera(T,s);let b=null,V=C,{origin:Q,direction:L}=S.ray;for(let K of M)K===R&&Q.y>K.max.y&&S.ray.intersectsSphere(H)||S.ray.intersectBox(K,O)&&(V=Math.min(V,Q.distanceTo(O)+.045));F.length=0,S.far=V;for(let K of S.intersectObjects(A,!1,F)){if(K.distance>V)break;if(!K.object.parent.visible||!K.object.visible)continue;let $=f1[K.object.name]||K.object.name;V=K.distance,$!=="sofa"&&$!=="bedding"&&(b={id:$,uv:K.uv});break}for(let K of t.candles.list)if(S.ray.intersectSphere(K.sphere,O)&&Q.distanceTo(O)<V+.04)return{id:K.id};let D=t.flock.pick(S.ray,V);if(D>=0)return{id:"duck:"+D};if(a.has("projector")&&S.ray.intersectSphere(z,O)&&Q.distanceTo(O)<V)return{id:"projector"};if(t.projector&&S.ray.intersectBox(J,O)&&Q.distanceTo(O)<V)return{id:"projector"};for(let K of U)if(S.ray.intersectSphere(K,O)&&Q.distanceTo(O)<V)return{id:"valve"};if(S.ray.intersectBox(q,O)&&Q.distanceTo(O)<V)return{id:"tubTap"};for(let{id:K,area:$}of G)if(Q.y>$.center.y&&S.ray.intersectSphere($,O)&&Q.distanceTo(O)<V)return{id:K};for(let[K,$]of N)S.ray.intersectBox($,O)&&Q.distanceTo(O)<V&&(V=Q.distanceTo(O),b={id:K});for(let K of ee)if(S.ray.intersectSphere(K.sphere,O)&&Q.distanceTo(O)<V)return{id:K.id};if(Q.y>.93&&S.ray.intersectBox(k,O)&&Q.distanceTo(O)<V)return{id:"stove"};if(Math.abs(L.x)>1e-6)for(let[K,$,oe,ye]of te){let he=(K-Q.x)/L.x;if(!(he<.03||he>V||he>3.15)&&(S.ray.at(he,O),O.z>$&&O.z<oe&&O.y<2.51&&O.y>(ye==="westN"?1.48:.858)))return{id:"blind:"+ye}}if(L.z<0){for(let K of I)if(S.ray.intersectBox(K.box,O)&&Q.distanceTo(O)<V)return{id:K.id}}return b}function X(){for(let Z of r.querySelectorAll("[data-light]"))Er(Z,t.lights[Z.dataset.light]);for(let Z of r.querySelectorAll("[data-time]"))Er(Z,t.mode===Z.dataset.time);Er(vn("#monitors"),t.monitors),Er(vn("#hue"),t.hue),vn("#master").textContent=t.anyLight()?"all lights off":"all lights on",vn("#fan").textContent="fan: "+["off","lazy","medium","turbo"][t.speed],Er(vn("#fan"),t.speed)}function Y(Z){Z&&x&&document.exitPointerLock(),r.hidden=!Z,vn("#menu").setAttribute("aria-expanded",String(Z)),X()}function ne(Z){let E=vn("#sound");Er(E,Z),E.textContent=Z?"sound on":"sound off"}function _e(Z,E){let b=t.activate(Z,E,w);return r.hidden||X(),b}function ge(Z,E,b=0){if(t.physics.holding())return t.physics.release(b!==2,l),!0;if(b!==0)return!1;let V=re(Z,E);return!!V&&_e(V.id,V.uv)}vn("#menu").onclick=()=>Y(r.hidden),vn("#sound").onclick=()=>t.audio.toggle(),addEventListener("roomsound",Z=>ne(Z.detail)),ne(t.audio.enabled),r.onclick=Z=>{let E=Z.target.closest("button");E&&(E.dataset.time?(t.mode=E.dataset.time,X()):_e(E.dataset.light?"ceil:"+E.dataset.light:E.id))};function Le(Z,E,b=!1){let V=new pt(...Z),Q=t.closetL||t.closetR||Math.abs(a.get("closetL").rotation.y)>.1||a.get("closetR").rotation.y>.1;Q&&Z===c.bookmarks[7][1]&&(V.z=.62);let L=new ft().setFromRotationMatrix(new Pe().lookAt(V,new pt(...E),s.up));if(l.set(0,0,0),b||V.distanceTo(s.position)<.002){m=null,s.position.copy(V),s.quaternion.copy(L),f.copy(s.rotation);return}let D=s.position.clone(),K=[D],$=Se=>Se.x>-.75&&Se.x<1.41&&Se.z<.35,oe=new pt(-.24,1.44,.65),ye=$(D)!==$(V);ye&&(t.bathDoor=!0,$(D)&&K.push(oe));let he=Math.sign(V.x-D.x),fe=[[-1.76,1.45,.76],[-.94,1.45,.82],[.12,1.46,.82],[3.68,1.48,.84],[4.7,1.49,.84]];Q&&fe.splice(3,1,[2.69,1.48,.65],[3.64,1.48,.66],[3.96,1.48,.79]),(t.fridge||t.freezer||a.get("fridge").rotation.y>.12||a.get("freezer").rotation.y>.12)&&fe.unshift([-3.72,1.35,.32],[-2.84,1.35,.35]),he<0&&fe.reverse();for(let Se of fe)he*(Se[0]-D.x)>.14&&he*(V.x-Se[0])>.14&&K.push(new pt(...Se));ye&&$(V)&&K.push(oe),K.push(V),m={path:new to(K),from:s.quaternion.clone(),end:L,t:0,duration:dh(.46+D.distanceTo(V)*.083,.5,1.42)}}c.bookmarks[0]=["living room",[-2.95,1.31,.31],[-5.43,1.04,.19]],c.bookmarks[1]=["shelves & kitchen",[-5.06,1.34,.13],[-3.29,1.31,-.48]],c.bookmarks[2]=["tv & window",[-3.89,1.25,-.1],[-5.7012,.774,-.6344]];for(let[Z,[E,b,V]]of c.bookmarks.entries()){let Q=document.createElement("button");Q.textContent=E,Q.onclick=()=>{Y(!1),Le(b,V),vn("nav [aria-current]")?.removeAttribute("aria-current"),Q.setAttribute("aria-current","true"),n&&Q.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},vn("nav").append(Q),Z||(Q.setAttribute("aria-current","true"),Le(b,V,!0))}function Ce(){m&&(m=null,f.copy(s.rotation))}function Ae(Z,E,b){Ce(),f.y-=Z*b,f.x=dh(f.x-E*b,-1.49,1.49)}document.addEventListener("pointerlockchange",()=>{let Z=document.pointerLockElement===i;x!==Z&&(g=!Z),x=Z,o.hidden=!x,y=null,v=null}),i.oncontextmenu=Z=>Z.preventDefault(),i.onpointerdown=Z=>{let E=g&&Z.pointerType==="mouse"&&Z.button===0;!r.hidden&&(Y(!1),!E)||(i.focus(),Ce(),Z.pointerType==="touch"?(i.setPointerCapture(Z.pointerId),d.set(Z.pointerId,new ke(Z.clientX,Z.clientY)),v=d.size===1?{x:Z.clientX,y:Z.clientY,t:w}:null,d.size===2&&(_=[...d.values()][0].distanceTo([...d.values()][1]))):x?ge(void 0,void 0,Z.button):(E||!ge(Z.clientX,Z.clientY,Z.button))&&(i.setPointerCapture(Z.pointerId),y=Z.pointerId,Z.button===0&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})))};let Ge=new pt,W=new pt;function Oe(Z){if(Ce(),t.physics.holding()){t.physics.adjust(Z);return}h(s.position,s.getWorldDirection(Ge).multiplyScalar(dh(Z,-.48,.48)))}i.onpointermove=Z=>{if(x){Ae(Z.movementX,Z.movementY,.00245);return}let E=d.get(Z.pointerId);if(E){let b=Z.clientX,V=Z.clientY,Q=b-E.x,L=V-E.y;if(E.set(b,V),v&&Math.hypot(b-v.x,V-v.y)>7&&(v=null),d.size===1&&Ae(Q,L,.0044),d.size===2){let[D,K]=d.values(),$=D.distanceTo(K);Oe(($-_)*.013),_=$}}else if(y===Z.pointerId)Ae(Z.movementX,Z.movementY,.0035);else if(Z.pointerType!=="touch"){let b=g?null:re(Z.clientX,Z.clientY);i.style.cursor=pe(b)?/^(pillow|kettlebell):/.test(b.id)?"grab":"pointer":""}},i.onpointerup=i.onpointercancel=Z=>{d.delete(Z.pointerId),y=null,Z.type==="pointerup"&&v&&w-v.t<.42&&ge(Z.clientX,Z.clientY),v=null};let ae=t.screens.sites;function pe(Z){return Z?(t.monitors&&jp.has(Z.id)&&Z.uv?ae.link(Z.id,Z.uv):null)??!0:!1}i.addEventListener("wheel",Z=>{if(Z.preventDefault(),t.monitors&&!t.physics.holding()){let E=x?re():re(Z.clientX,Z.clientY),b=Z.deltaMode===1?16:Z.deltaMode===2?innerHeight:1;if(E&&jp.has(E.id)&&E.uv&&ae.scroll(E.id,E.uv,Z.deltaX*b,Z.deltaY*b))return}Oe(-Z.deltaY*.003)},{passive:!1});for(let Z of document.querySelectorAll("[data-move]"))Z.onpointerdown=E=>{Ce(),Z.setPointerCapture(E.pointerId),p=Number(Z.dataset.move)},Z.onlostpointercapture=Z.onpointerup=Z.onpointercancel=()=>p=0;window.addEventListener("keydown",Z=>{if(Z.altKey||Z.metaKey||Z.ctrlKey&&Z.key!=="Control")return;let E=Z.key.toLowerCase();if(E==="escape"){document.pointerLockElement===i&&document.exitPointerLock(),Y(!1);return}if(!(E===" "&&Z.target.tagName==="BUTTON")&&((E===" "||E.startsWith("arrow"))&&Z.preventDefault(),u.add(E),!Z.repeat))if(E==="g")if(t.physics.holding())t.physics.release(!1,l);else{let b=re();/^(pillow|kettlebell):/.test(b?.id)&&_e(b.id)}else E==="m"?ne(t.audio.toggle()):E==="f"?_e("fan"):E==="l"?_e("master"):E==="r"?_e("reset"):E==="t"&&_e("tidbyt")}),window.onkeyup=Z=>u.delete(Z.key.toLowerCase()),window.onblur=()=>{u.clear(),p=0,y=null,d.clear(),v=null};let me=(Z,E)=>+(u.has(Z)||u.has(E)),Ie=0;function ce(Z,E){w=E;let b=me("d","arrowright")-me("a","arrowleft"),V=me("w","arrowup")-me("s","arrowdown")+p,Q=me("e"," ")-me("q","control");if((b||V||Q)&&Ce(),m){m.t=Math.min(1,m.t+Z/m.duration);let L=m.t*m.t*(3-2*m.t);m.path.getPointAt(L,s.position),s.quaternion.slerpQuaternions(m.from,m.end,L),m.t===1&&Ce()}else{let L=s.rotation;L.x=ph(L.x,f.x,19,Z),L.y=ph(L.y,f.y,19,Z),L.z=ph(L.z,-b*.034,9,Z),s.getWorldDirection(Ge),W.set(b*Math.cos(L.y),Q,-b*Math.sin(L.y)).addScaledVector(Ge,V),W.normalize().multiplyScalar(u.has("shift")?5.1:2.3),l.lerp(W,1-Math.exp(-Z*9)),l.lengthSq()>1e-6&&h(s.position,W.copy(l).multiplyScalar(Z))}x&&E>Ie&&(Ie=E+.08,o.classList.toggle("hot",pe(re()))),t.update(Z,E,l)}return{update:ce,fly:Le,pick:re,vel:l}}var $i=s=>document.querySelector(s),mh=$i("#view"),Uo=matchMedia("(pointer:coarse)").matches||innerWidth<760,Li=new wc({canvas:mh,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Ps=new dn;Ps.background=new Ee("#a3caed");var En=new yt(65,1,.032,60);En.rotation.order="YXZ";var xh=Math.min(devicePixelRatio,Uo?1.6:1.5),No=xh,Ki=0,Is=0;function gh(){Li.setPixelRatio(No),Li.setSize(innerWidth,innerHeight,!1),En.aspect=innerWidth/innerHeight,En.fov=En.aspect<.8?78:65,En.updateProjectionMatrix()}gh();addEventListener("resize",gh);async function d1(){let s=await Nd(Ps,c=>$i("progress").value=c),e=Zp(s,Ps,En,Uo);Od(Ps,En,s);let t=Cd(Li,s,Uo),n=Fd(Li,Ps,En,s.u,Uo),i=Kp(En,s,e,Uo);location.hostname==="127.0.0.1"&&(window.preview={scene:Ps,camera:En,model:s,sim:e,flight:i,pose:(c,l)=>i.fly(c,l,!0),renderer:Li});let r=0,o=0,a=0;$i("progress").value=.91,Li.setAnimationLoop(c=>{let l=c/1e3,h=r?l-r:1/60,u=Math.min(.055,h);if(r=l,i.update(u,l),t(l),e.screens.draw(Li,En,l),n(l,e),e.screens.sites.render(En,e.monitors,()=>Li.render(Ps,En)),e.record.overlay(Li),$i("#load")&&$i("#load").remove(),h>.4){a=o=0;return}if(a+=h,o++,a>=.7){$i("#stats").textContent=Math.round(o/a)+" fps \xB7 webgl2 \xB7 "+mh.width+"\xD7"+mh.height;let d=o/a;Ki=d<46?Ki+1:0,Is=d>57?Is+1:0;let f=e.mirrors;Ki>=2&&f.quality>.5?(f.quality-=.25,Ki=Is=0):Ki>=2&&No>.8||Is>=10&&No<xh?(No=lt.clamp(No+(Ki?-.2:.1),.8,xh),gh(),Ki=Is=0):Is>=10&&f.quality<1&&(f.quality+=.25,Ki=Is=0),a=0,o=0}})}d1().catch(s=>{console.error(s),$i("#load").textContent="could not load apartment \u2014 tap to retry",$i("#load").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
