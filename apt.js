var wf=0,Xl=1,Sf=2;var ql=1,Tf=2,ci=3,qn=0,ln=1,St=2,Nn=0,us=1,Pi=2,Yl=3,jl=4,Ua=5,qi=100,Af=101,Ef=102,Cf=103,Na=104,Rf=200,vo=201,If=202,Pf=203,xa=204,va=205,Lf=206,Df=207,Uf=208,Nf=209,Ff=210,Of=211,Bf=212,zf=213,kf=214,Fa=0,Oa=1,Ba=2,hs=3,za=4,ka=5,Va=6,Ga=7,yo=0,Vf=1,Gf=2,Li=0,Hf=1,Wf=2,Xf=3,qf=4,Yf=5,jf=6,Zf=7,Dl="attached",Kf="detached",Zl=300,ys=301,_s=302,Ha=303,Wa=304,_o=306,Jn=1e3,Dn=1001,er=1002,Bt=1003,Xa=1004;var bs=1005;var Ct=1006,dr=1007;var un=1008;var Yn=1009,Kl=1010,$l=1011,pr=1012,qa=1013,$i=1014,Mn=1015,jn=1016,Ya=1017,ja=1018,mr=1020,Jl=35902,Ql=35899,eu=1021,tu=1022,hn=1023,tr=1026,gr=1027,xr=1028,Za=1029,Ka=1030,$a=1031;var Ja=1033,bo=33776,Mo=33777,wo=33778,So=33779,Qa=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,cc=37810,lc=37811,uc=37812,hc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,vc=37820,yc=37821,_c=36492,bc=36494,Mc=36495,wc=36283,Sc=36284,Tc=36285,Ac=36286;var fs=2300,ds=2301,ga=2302,Ul=2400,Nl=2401,Fl=2402,$f=2500;var nu=0,To=1,vr=2,Jf=3200,Qf=3201;var Ao=0,ed=1,Di="",xt="srgb",zt="srgb-linear",Wr="linear",bt="srgb";var ls=7680;var Ol=519,td=512,nd=513,id=514,iu=515,sd=516,rd=517,od=518,ad=519,ya=35044,_t=35048;var su="300 es",Wn=2e3,Xr=2001;function ru(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cd(){let s=nr("canvas");return s.style.display="block",s}var Bh={},ir=null;function qr(...s){let e="THREE."+s.shift();ir?ir("log",e,...s):console.log(e,...s)}function qe(...s){let e="THREE."+s.shift();ir?ir("warn",e,...s):console.warn(e,...s)}function at(...s){let e="THREE."+s.shift();ir?ir("error",e,...s):console.error(e,...s)}function sr(...s){let e=s.join(" ");e in Bh||(Bh[e]=!0,qe(...s))}function ld(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,Gr=Math.PI/180,ps=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function ou(s,e){return(s%e+e)%e}function Pm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Lm(s,e,t){return s!==e?(t-s)/(e-s):0}function Hr(s,e,t){return(1-t)*s+t*e}function Dm(s,e,t,n){return Hr(s,e,1-Math.exp(-t*n))}function Um(s,e=1){return e-Math.abs(ou(s,e*2)-e)}function Nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Om(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bm(s,e){return s+Math.random()*(e-s)}function zm(s){return s*(.5-Math.random())}function km(s){s!==void 0&&(zh=s);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vm(s){return s*Gr}function Gm(s){return s*ps}function Hm(s){return(s&s-1)===0&&s!==0}function Wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var et={DEG2RAD:Gr,RAD2DEG:ps,generateUUID:Xn,clamp:st,euclideanModulo:ou,mapLinear:Pm,inverseLerp:Lm,lerp:Hr,damp:Dm,pingpong:Um,smoothstep:Nm,smootherstep:Fm,randInt:Om,randFloat:Bm,randFloatSpread:zm,seededRandom:km,degToRad:Vm,radToDeg:Gm,isPowerOfTwo:Hm,ceilPowerOfTwo:Wm,floorPowerOfTwo:Xm,setQuaternionFromProperEuler:qm,normalize:nt,denormalize:on},ze=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);p=Math.sin(p*_)/v,a=Math.sin(a*_)/v,c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+x*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new P,kh=new ft,it=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],v=i[4],y=i[7],w=i[2],b=i[5],S=i[8];return r[0]=o*x+a*_+c*w,r[3]=o*g+a*v+c*b,r[6]=o*p+a*y+c*S,r[1]=l*x+h*_+u*w,r[4]=l*g+h*v+u*b,r[7]=l*p+h*y+u*S,r[2]=d*x+f*_+m*w,r[5]=d*g+f*v+m*b,r[8]=d*p+f*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sl.makeScale(e,t)),this}rotate(e){return this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sl=new it,Vh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let s={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zt]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}var ht=Ym();function bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zs,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=nr("canvas")),zs.width=e.width,zs.height=e.height;let i=zs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jm=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rl(i[o].image)):r.push(rl(i[o]))}else r=rl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_a.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Zm=0,ol=new P,Rt=class s extends Mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=Ct,o=un,a=hn,c=Yn,l=s.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Xn(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Zl;Rt.DEFAULT_ANISOTROPY=1;var Ke=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,w=(p+1)/2,b=(h+d)/4,S=(u+x)/4,E=(m+g)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=S/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=E/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=S/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Rt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xe=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Xo.subVectors(this.max,Ur),ks.subVectors(e.a,Ur),Vs.subVectors(e.b,Ur),Gs.subVectors(e.c,Ur),zi.subVectors(Vs,ks),ki.subVectors(Gs,Vs),rs.subVectors(ks,Gs);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-rs.z,rs.y,zi.z,0,-zi.x,ki.z,0,-ki.x,rs.z,0,-rs.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-rs.y,rs.x,0];return!al(t,ks,Vs,Gs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!al(t,ks,Vs,Gs,Xo))?!1:(qo.crossVectors(zi,ki),t=[qo.x,qo.y,qo.z],al(t,ks,Vs,Gs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,Wo=new Xe,ks=new P,Vs=new P,Gs=new P,zi=new P,ki=new P,rs=new P,Ur=new P,Xo=new P,qo=new P,os=new P;function al(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){os.fromArray(s,r);let a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),c=e.dot(os),l=t.dot(os),h=n.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Km=new Xe,Nr=new P,cl=new P,rt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Nr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(cl)),this.expandByPoint(Nr.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new P,ll=new P,Yo=new P,Vi=new P,ul=new P,jo=new P,hl=new P,an=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ll.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=Vi.dot(this.direction),c=-Vi.dot(Yo),l=Vi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ll).addScaledVector(Yo,d),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,i,r){ul.subVectors(t,e),jo.subVectors(n,e),hl.crossVectors(ul,jo);let o=this.direction.dot(hl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);let c=a*this.direction.dot(jo.crossVectors(Vi,jo));if(c<0)return null;let l=a*this.direction.dot(ul.cross(Vi));if(l<0||c+l>o)return null;let h=-a*Vi.dot(hl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,Jm)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Gi.crossVectors(n,Tn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Gi.crossVectors(n,Tn)),Gi.normalize(),Zo.crossVectors(Tn,Gi),i[0]=Gi.x,i[4]=Zo.x,i[8]=Tn.x,i[1]=Gi.y,i[5]=Zo.y,i[9]=Tn.y,i[2]=Gi.z,i[6]=Zo.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],v=n[7],y=n[11],w=n[15],b=i[0],S=i[4],E=i[8],T=i[12],M=i[1],R=i[5],C=i[9],O=i[13],G=i[2],W=i[6],L=i[10],q=i[14],D=i[3],B=i[7],V=i[11],K=i[15];return r[0]=o*b+a*M+c*G+l*D,r[4]=o*S+a*R+c*W+l*B,r[8]=o*E+a*C+c*L+l*V,r[12]=o*T+a*O+c*q+l*K,r[1]=h*b+u*M+d*G+f*D,r[5]=h*S+u*R+d*W+f*B,r[9]=h*E+u*C+d*L+f*V,r[13]=h*T+u*O+d*q+f*K,r[2]=m*b+x*M+g*G+p*D,r[6]=m*S+x*R+g*W+p*B,r[10]=m*E+x*C+g*L+p*V,r[14]=m*T+x*O+g*q+p*K,r[3]=_*b+v*M+y*G+w*D,r[7]=_*S+v*R+y*W+w*B,r[11]=_*E+v*C+y*L+w*V,r[15]=_*T+v*O+y*q+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,y=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,w=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,b=t*_+n*v+i*y+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=_*S,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*S,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*S,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*S,e[4]=v*S,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*S,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*S,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*S,e[8]=y*S,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*S,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*S,e[12]=w*S,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*S,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*S,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,v=c*h,y=c*u,w=n.x,b=n.y,S=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+y)*w,i[2]=(m-v)*w,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+p))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(m+v)*S,i[9]=(g-_)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Hs.set(i[0],i[1],i[2]).length(),o=Hs.set(i[4],i[5],i[6]).length(),a=Hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Wn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Wn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Wn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Wn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new P,Gn=new Ue,$m=new P(0,0,0),Jm=new P(1,1,1),Gi=new P,Zo=new P,Tn=new P,Hh=new Ue,Wh=new ft,Yt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qm=0,Xh=new P,Ws=new ft,gi=new Ue,Ko=new P,Fr=new P,e0=new P,t0=new ft,qh=new P(1,0,0),Yh=new P(0,1,0),jh=new P(0,0,1),Zh={type:"added"},n0={type:"removed"},Xs={type:"childadded",child:null},fl={type:"childremoved",child:null},pt=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Yt,n=new ft,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new it}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Fr,Ko,this.up):gi.lookAt(Ko,Fr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(gi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n0),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};pt.DEFAULT_UP=new P(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new P,xi=new P,dl=new P,vi=new P,qs=new P,Ys=new P,Kh=new P,pl=new P,ml=new P,gl=new P,xl=new Ke,vl=new Ke,yl=new Ke,Xi=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),xi.subVectors(n,t),dl.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(xi),c=Hn.dot(dl),l=xi.dot(xi),h=xi.dot(dl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return xl.setScalar(0),vl.setScalar(0),yl.setScalar(0),xl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(vl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),xi.subVectors(e,t),Hn.cross(xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Hn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;qs.subVectors(i,n),Ys.subVectors(r,n),pl.subVectors(e,n);let c=qs.dot(pl),l=Ys.dot(pl);if(c<=0&&l<=0)return t.copy(n);ml.subVectors(e,i);let h=qs.dot(ml),u=Ys.dot(ml);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(qs,o);gl.subVectors(e,r);let f=qs.dot(gl),m=Ys.dot(gl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ys,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Kh.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Kh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function _l(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=ou(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ht.workingToColorSpace($t.copy(this),e),Math.round(st($t.r*255,0,255))*65536+Math.round(st($t.g*255,0,255))*256+Math.round(st($t.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,r=$t.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=xt){ht.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL($o);let n=Hr(Hi.h,$o.h,t),i=Hr(Hi.s,$o.s,t),r=Hr(Hi.l,$o.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ce;Ce.NAMES=ud;var i0=0,Qt=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=us,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=va,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_i=s0();function s0(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function An(s){Math.abs(s)>65504&&qe("DataUtils.toHalfFloat(): Value out of range."),s=st(s,-65504,65504),_i.floatView[0]=s;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function Jo(s){let e=s>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(s&1023)]+_i.exponentTable[e],_i.floatView[0]}var Ot=new P,Qo=new ze,r0=0,Ve=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ya&&(e.usage=this.usage),e}};var jr=class extends Ve{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends Ve{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Kr=class extends Ve{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Jo(this.array[e*this.itemSize]);return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=An(t),this}getY(e){let t=Jo(this.array[e*this.itemSize+1]);return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=An(t),this}getZ(e){let t=Jo(this.array[e*this.itemSize+2]);return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=An(t),this}getW(e){let t=Jo(this.array[e*this.itemSize+3]);return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=An(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=An(t),this.array[e+1]=An(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=An(t),this.array[e+1]=An(n),this.array[e+2]=An(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=An(t),this.array[e+1]=An(n),this.array[e+2]=An(i),this.array[e+3]=An(r),this}},Et=class extends Ve{constructor(e,t,n){super(new Float32Array(e),t,n)}},o0=0,Ln=new Ue,bl=new pt,js=new P,En=new Xe,Or=new Xe,Wt=new P,Je=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?Zr:jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(En.min,Or.min),En.expandByPoint(Wt),Wt.addVectors(En.max,Or.max),En.expandByPoint(Wt)):(En.expandByPoint(Or.min),En.expandByPoint(Or.max))}En.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),Wt.add(js)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new P,c[E]=new P;let l=new P,h=new P,u=new P,d=new ze,f=new ze,m=new ze,x=new P,g=new P;function p(E,T,M){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(x),a[T].add(x),a[M].add(x),c[E].add(g),c[T].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,T=_.length;E<T;++E){let M=_[E],R=M.start,C=M.count;for(let O=R,G=R+C;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new P,y=new P,w=new P,b=new P;function S(E){w.fromBufferAttribute(i,E),b.copy(w);let T=a[E];v.copy(T),v.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(b,T);let R=y.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,R)}for(let E=0,T=_.length;E<T;++E){let M=_[E],R=M.start,C=M.count;for(let O=R,G=R+C;O<G;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ve(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Ue,as=new an,ea=new rt,Jh=new P,ta=new P,na=new P,ia=new P,Ml=new P,sa=new P,Qh=new P,ra=new P,He=class extends pt{constructor(e=new Je,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ml.fromBufferAttribute(u,e),o?sa.addScaledVector(Ml,h):sa.addScaledVector(Ml.sub(t),h))}t.add(sa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(ea.containsPoint(as.origin)===!1&&(as.intersectSphere(ea,Jh)===null||as.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&($h.copy(r).invert(),as.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let b=a.getX(y),S=a.getX(y+1),E=a.getX(y+2);i=oa(this,p,e,n,l,h,u,b,S,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);i=oa(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let b=y,S=y+1,E=y+2;i=oa(this,p,e,n,l,h,u,b,S,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;i=oa(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function a0(s,e,t,n,i,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===qn,a),c===null)return null;ra.copy(a),ra.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ra);return l<t.near||l>t.far?null:{distance:l,point:ra.clone(),object:s}}function oa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ta),s.getVertexPosition(c,na),s.getVertexPosition(l,ia);let h=a0(s,e,t,n,ta,na,ia,Qh);if(h){let u=new P;Xi.getBarycoord(Qh,ta,na,ia,u),i&&(h.uv=Xi.getInterpolatedAttribute(i,a,c,l,u,new ze)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,a,c,l,u,new ze)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Xi.getNormal(ta,na,ia,d.normal),h.face=d,h.barycoord=u}return h}var Qn=class s extends Je{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function m(x,g,p,_,v,y,w,b,S,E,T){let M=y/S,R=w/E,C=y/2,O=w/2,G=b/2,W=S+1,L=E+1,q=0,D=0,B=new P;for(let V=0;V<L;V++){let K=V*R-O;for(let ee=0;ee<W;ee++){let j=ee*M-C;B[x]=j*_,B[g]=K*v,B[p]=G,l.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[p]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(ee/S),u.push(1-V/E),q+=1}}for(let V=0;V<E;V++)for(let K=0;K<S;K++){let ee=d+K+W*V,j=d+K+W*(V+1),Z=d+(K+1)+W*(V+1),ce=d+(K+1)+W*V;c.push(ee,j,ce),c.push(j,Z,ce),D+=6}a.addGroup(f,D,T),f+=D,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=Ms(s[t]);for(let i in n)e[i]=n[i]}return e}function c0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function au(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var yr={clone:Ms,merge:en},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$r=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new P,ef=new ze,tf=new ze,wt=class extends $r{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Ks=1,cr=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wt(Zs,Ks,e,t);i.layers=this.layers,this.add(i);let r=new wt(Zs,Ks,e,t);r.layers=this.layers,this.add(r);let o=new wt(Zs,Ks,e,t);o.layers=this.layers,this.add(o);let a=new wt(Zs,Ks,e,t);a.layers=this.layers,this.add(a);let c=new wt(Zs,Ks,e,t);c.layers=this.layers,this.add(c);let l=new wt(Zs,Ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jr=class extends Rt{constructor(e=[],t=ys,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lr=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Jr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qn(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Nn});r.uniforms.tEquirect.value=t;let o=new He(i,r),a=t.minFilter;return t.minFilter===un&&(t.minFilter=Ct),new cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Dt=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var vn=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ya,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new P,ti=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ve(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nf=new P,sf=new Ke,rf=new Ke,f0=new P,of=new Ue,aa=new P,wl=new rt,af=new Ue,Sl=new an,Qr=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dl,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xe),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,aa),this.boundingBox.expandByPoint(aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,aa),this.boundingSphere.expandByPoint(aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1&&(af.copy(i).invert(),Sl.copy(e.ray).applyMatrix4(af),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;sf.fromBufferAttribute(i.attributes.skinIndex,e),rf.fromBufferAttribute(i.attributes.skinWeight,e),nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=rf.getComponent(r);if(o!==0){let a=sf.getComponent(r);of.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(f0.copy(nf).applyMatrix4(of),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends Rt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Bt,h=Bt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cf=new Ue,d0=new Ue,eo=class s{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:d0;cf.multiplyMatrices(a,t[r]),cf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yi(t,e,e,hn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new hr),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ji=class extends Ve{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Ue,lf=new Ue,ca=[],uf=new Xe,p0=new Ue,Br=new He,zr=new rt,yn=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,p0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xe),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),uf.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),zr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$s),lf.multiplyMatrices(n,$s),Br.matrixWorld=lf,Br.raycast(e,ca);for(let o=0,a=ca.length;o<a;o++){let c=ca[o];c.instanceId=r,c.object=this,t.push(c)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(i*this.count),i,this.count,xr,Mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tl=new P,m0=new P,g0=new it,Jt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Tl.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g0.getNormalMatrix(e),i=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new rt,x0=new ze(.5,.5),la=new P,ni=class{constructor(e=new Jt,t=new Jt,n=new Jt,i=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(i[0].setComponents(l-o,f-h,p-m,w-_).normalize(),i[1].setComponents(l+o,f+h,p+m,w+_).normalize(),i[2].setComponents(l+a,f+u,p+x,w+v).normalize(),i[3].setComponents(l-a,f-u,p-x,w-v).normalize(),n)i[4].setComponents(c,d,g,y).normalize(),i[5].setComponents(l-c,f-d,p-g,w-y).normalize();else if(i[4].setComponents(l-c,f-d,p-g,w-y).normalize(),t===Wn)i[5].setComponents(l+c,f+d,p+g,w+y).normalize();else if(t===Xr)i[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=x0.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(la.x=i.normal.x>0?e.max.x:e.min.x,la.y=i.normal.y>0?e.max.y:e.min.y,la.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ii=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new P,wa=new P,hf=new Ue,kr=new an,ua=new rt,Al=new P,ff=new P,ms=class extends pt{constructor(e=new Je,t=new ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ma.fromBufferAttribute(t,i-1),wa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ma.distanceTo(wa);e.setAttribute("lineDistance",new Et(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;hf.copy(i).invert(),kr.copy(e.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),v=ha(this,e,kr,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=ha(this,e,kr,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=ha(this,e,kr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ha(this,e,kr,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ha(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ma.fromBufferAttribute(a,i),wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ma,wa,Al,ff)>n)return;Al.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Al);if(!(l<e.near||l>e.far))return{distance:l,point:ff.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var df=new P,pf=new P,wi=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)df.fromBufferAttribute(t,i),pf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+df.distanceTo(pf);e.setAttribute("lineDistance",new Et(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},to=class extends ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zi=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mf=new Ue,Bl=new an,fa=new rt,da=new P,cn=class extends pt{constructor(e=new Je,t=new Zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(i),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;mf.copy(i).invert(),Bl.copy(e.ray).applyMatrix4(mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);da.fromBufferAttribute(u,g),gf(da,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)da.fromBufferAttribute(u,m),gf(da,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gf(s,e,t,n,i,r,o){let a=Bl.distanceSqToPoint(s);if(a<t){let c=new P;Bl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var no=class extends Rt{constructor(e,t,n,i,r=Ct,o=Ct,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var io=class extends Rt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bt,this.minFilter=Bt,this.generateMipmaps=!1,this.needsUpdate=!0}};var Si=class extends Rt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends Rt{constructor(e,t,n=$i,i,r,o,a=Bt,c=Bt,l,h=tr,u=1){if(h!==tr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ro=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Cn=class s extends Je{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2));function _(){let y=new P,w=new P,b=0,S=(t-e)/n;for(let E=0;E<=r;E++){let T=[],M=E/r,R=M*(t-e)+e;for(let C=0;C<=i;C++){let O=C/i,G=O*c+a,W=Math.sin(G),L=Math.cos(G);w.x=R*W,w.y=-M*n+g,w.z=R*L,u.push(w.x,w.y,w.z),y.set(W,S,L).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-M),T.push(m++)}x.push(T)}for(let E=0;E<i;E++)for(let T=0;T<r;T++){let M=x[T][E],R=x[T+1][E],C=x[T+1][E+1],O=x[T][E+1];(e>0||T!==0)&&(h.push(M,R,O),b+=3),(t>0||T!==r-1)&&(h.push(R,C,O),b+=3)}l.addGroup(p,b,0),p+=b}function v(y){let w=m,b=new ze,S=new P,E=0,T=y===!0?e:t,M=y===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let R=m;for(let C=0;C<=i;C++){let G=C/i*c+a,W=Math.cos(G),L=Math.sin(G);S.x=T*L,S.y=g*M,S.z=T*W,u.push(S.x,S.y,S.z),d.push(0,M,0),b.x=W*.5+.5,b.y=L*.5*M+.5,f.push(b.x,b.y),m++}for(let C=0;C<i;C++){let O=w+C,G=R+C;y===!0?h.push(G,G+1,O):h.push(G+1,G,O),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ze:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,c=new Ue;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function cu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var pa=new P,El=new cu,Cl=new cu,Rl=new cu,oo=class extends Sa{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(pa.subVectors(i[0],i[1]).add(i[0]),l=pa);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(pa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=pa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),El.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Cl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Rl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(El.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Cl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Rl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(El.calc(c),Cl.calc(c),Rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Vt=class s extends Je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),w=_+1+l*(p+1),b=_+1+l*p;f.push(v,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ao=class s extends Je{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new P,m=new ze;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,v=_,y=_+n+1,w=_+n+2,b=_+1;a.push(v,y,b),a.push(y,w,b)}}this.setIndex(a),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ti=class s extends Je{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let b=w/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let v=h[p][_+1],y=h[p][_],w=h[p+1][_],b=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,b),(p!==n-1||c<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ut=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},co=class extends Qt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ce(16777215),this.specular=new Ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lo=class extends Qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ta=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ma(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function v0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function y0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function hd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends Ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,a=2*t-n;break;case Fl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:o=e,c=2*n-t;break;case Fl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[l+w]+v*o[c+w]+y*o[u+w];return r}},Ca=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ra=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ds:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ds;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){at("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&v0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ds;var Ei=class extends bn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=fs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}};uo.prototype.ValueTypeName="color";var si=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}};si.prototype.ValueTypeName="number";var Ia=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},ri=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends bn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=fs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}};oi.prototype.ValueTypeName="vector";var ho=class{constructor(e="",t=-1,n=[],i=$f){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(b0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=y0(c);c=xf(c,1,h),l=xf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new si(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(qe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return at("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];hd(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){let v=d[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new si(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(oi,f+".position",d,"pos",i),n(ri,f+".quaternion",d,"rot",i),n(oi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return si;case"vector":case"vector2":case"vector3":case"vector4":return oi;case"color":return uo;case"quaternion":return ri;case"bool":case"boolean":return Ei;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function b0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_0(s.type);if(s.times===void 0){let t=[],n=[];hd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $n={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Pa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new Pa,ai=class{constructor(e){this.manager=e!==void 0?e:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},zl=class extends Error{constructor(e,t){super(e),this.response=t}},fr=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$n.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=yi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,S=h.length;b<S;b++){let E=h[b];E.onProgress&&E.onProgress(w)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(g)}else throw new zl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{$n.add(`file:${e}`,l);let h=yi[e];delete yi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Js=new WeakMap,La=class extends ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$n.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Js.get(o);u===void 0&&(u=[],Js.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=nr("img");function c(){h(),t&&t(this);let u=Js.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),$n.remove(`image:${e}`);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var gs=class extends ai{constructor(e){super(e)}load(e,t,n,i){let r=new Rt,o=new La(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ki=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xs=class extends Ki{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Il=new Ue,vf=new P,yf=new P,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ni,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yf),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=class extends fo{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},po=class extends Ki{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_f=new Ue,Vr=new P,Pl=new P,Vl=class extends fo{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),Pl.copy(n.position),Pl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pl),n.updateMatrixWorld(),i.makeTranslation(-Vr.x,-Vr.y,-Vr.z),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f,n.coordinateSystem,n.reversedDepth)}},mo=class extends Ki{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends $r{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=class extends fo{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Un=class extends Ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},go=class extends Ki{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ll=new WeakMap,xo=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$n.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ll.has(o)===!0)i&&i(Ll.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $n.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ll.set(c,l),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Da=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lu="\\[\\]\\.:\\/",M0=new RegExp("["+lu+"]","g"),uu="[^"+lu+"]",w0="[^"+lu.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",uu),T0=/(WCOD+)?/.source.replace("WCOD",w0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),C0=new RegExp("^"+S0+T0+A0+E0+"$"),R0=["material","materials","bones","map"],Hl=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Hl;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xb=new Float32Array(1);var bf=new Ue,vs=class{constructor(e,t,n=0,i=1/0){this.ray=new an(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(e,t=!0,n=[]){return Wl(e,this,n,t),n.sort(Mf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Wl(e[i],this,n,t);return n.sort(Mf),n}};function Mf(s,e){return s.distance-e.distance}function Wl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Wl(r[o],e,t,!0)}}function hu(s,e,t,n){let i=I0(n);switch(t){case eu:return s*e;case xr:return s*e/i.components*i.byteLength;case Za:return s*e/i.components*i.byteLength;case Ka:return s*e*2/i.components*i.byteLength;case $a:return s*e*2/i.components*i.byteLength;case tu:return s*e*3/i.components*i.byteLength;case hn:return s*e*4/i.components*i.byteLength;case Ja:return s*e*4/i.components*i.byteLength;case bo:case Mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wo:case So:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(s,16)*Math.max(e,8)/4;case Qa:case tc:return Math.max(s,8)*Math.max(e,8)/2;case ic:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _c:case bc:case Mc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wc:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(s){switch(s){case Yn:case Kl:return{byteLength:1,components:1};case pr:case $l:case jn:return{byteLength:2,components:1};case Ya:case ja:return{byteLength:2,components:4};case $i:case qa:case Mn:return{byteLength:4,components:1};case Jl:case Ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Nd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function L0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Pg=`uniform sampler2D dfgLUT;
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:k0,batching_pars_vertex:V0,batching_vertex:G0,begin_vertex:H0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:$0,color_fragment:J0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:cg,colorspace_fragment:lg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:bg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:wg,lights_pars_begin:Sg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Eg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:jg,morphtarget_vertex:Zg,normal_fragment_begin:Kg,normal_fragment_maps:$g,normal_pars_fragment:Jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:cx,project_vertex:lx,dithering_fragment:ux,dithering_pars_fragment:hx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:vx,skinning_pars_vertex:yx,skinning_vertex:_x,skinnormal_vertex:bx,specularmap_fragment:Mx,specularmap_pars_fragment:wx,tonemapping_fragment:Sx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Ex,uv_pars_fragment:Cx,uv_pars_vertex:Rx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:zx,distanceRGBA_vert:kx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Hx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:jx,meshlambert_frag:Zx,meshmatcap_vert:Kx,meshmatcap_frag:$x,meshnormal_vert:Jx,meshnormal_frag:Qx,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:cv,shadow_frag:lv,sprite_vert:uv,sprite_frag:hv},De={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},li={basic:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:en([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:en([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:en([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:en([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:en([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:en([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:en([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:en([De.lights,De.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};li.physical={uniforms:en([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ec={r:0,b:0,g:0},ws=new Yt,fv=new Ue;function dv(s,e,t,n,i,r,o){let a=new Ce(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,w=m(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===_o)?(h===void 0&&(h=new He(new Qn(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Ms(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ws.copy(y.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(ws)),h.material.toneMapped=ht.getTransfer(w.colorSpace)!==bt,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new He(new Vt(2,2),new Qe({name:"BackgroundMaterial",uniforms:Ms(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ht.getTransfer(w.colorSpace)!==bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Ec,au(s)),n.buffers.color.setClear(Ec.r,Ec.g,Ec.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function pv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,R,C,O,G){let W=!1,L=u(O,C,R);r!==L&&(r=L,l(r.object)),W=f(M,O,C,G),W&&m(M,O,C,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(M,R,C,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,C){let O=C.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let W=G[R.id];W===void 0&&(W={},G[R.id]=W);let L=W[O];return L===void 0&&(L=d(c()),W[O]=L),L}function d(M){let R=[],C=[],O=[];for(let G=0;G<t;G++)R[G]=0,C[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,R,C,O){let G=r.attributes,W=R.attributes,L=0,q=C.getAttributes();for(let D in q)if(q[D].location>=0){let V=G[D],K=W[D];if(K===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),V===void 0||V.attribute!==K||K&&V.data!==K.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function m(M,R,C,O){let G={},W=R.attributes,L=0,q=C.getAttributes();for(let D in q)if(q[D].location>=0){let V=W[D];V===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));let K={};K.attribute=V,V&&V.data&&(K.data=V.data),G[D]=K,L++}r.attributes=G,r.attributesNum=L,r.index=O}function x(){let M=r.newAttributes;for(let R=0,C=M.length;R<C;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){let C=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;C[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),G[M]!==R&&(s.vertexAttribDivisor(M,R),G[M]=R)}function _(){let M=r.newAttributes,R=r.enabledAttributes;for(let C=0,O=R.length;C<O;C++)R[C]!==M[C]&&(s.disableVertexAttribArray(C),R[C]=0)}function v(M,R,C,O,G,W,L){L===!0?s.vertexAttribIPointer(M,R,C,G,W):s.vertexAttribPointer(M,R,C,O,G,W)}function y(M,R,C,O){x();let G=O.attributes,W=C.getAttributes(),L=R.defaultAttributeValues;for(let q in W){let D=W[q];if(D.location>=0){let B=G[q];if(B===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){let V=B.normalized,K=B.itemSize,ee=e.get(B);if(ee===void 0)continue;let j=ee.buffer,Z=ee.type,ce=ee.bytesPerElement,$=Z===s.INT||Z===s.UNSIGNED_INT||B.gpuType===qa;if(B.isInterleavedBufferAttribute){let J=B.data,se=J.stride,ue=B.offset;if(J.isInstancedInterleavedBuffer){for(let ge=0;ge<D.locationSize;ge++)p(D.location+ge,J.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<D.locationSize;ge++)g(D.location+ge);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ge=0;ge<D.locationSize;ge++)v(D.location+ge,K/D.locationSize,Z,V,se*ce,(ue+K/D.locationSize*ge)*ce,$)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)p(D.location+J,B.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<D.locationSize;J++)g(D.location+J);s.bindBuffer(s.ARRAY_BUFFER,j);for(let J=0;J<D.locationSize;J++)v(D.location+J,K/D.locationSize,Z,V,K*ce,K/D.locationSize*J*ce,$)}}else if(L!==void 0){let V=L[q];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(D.location,V);break;case 3:s.vertexAttrib3fv(D.location,V);break;case 4:s.vertexAttrib4fv(D.location,V);break;default:s.vertexAttrib1fv(D.location,V)}}}}_()}function w(){E();for(let M in n){let R=n[M];for(let C in R){let O=R[C];for(let G in O)h(O[G].object),delete O[G];delete R[C]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let C in R){let O=R[C];for(let G in O)h(O[G].object),delete O[G];delete R[C]}delete n[M.id]}function S(M){for(let R in n){let C=n[R];if(C[M.id]===void 0)continue;let O=C[M.id];for(let G in O)h(O[G].object),delete O[G];delete C[M.id]}}function E(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function mv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==hn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Yn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Mn&&!E)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:b}}function xv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Jt,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function vv(s){let e=new WeakMap;function t(o,a){return a===Ha?o.mapping=ys:a===Wa&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Wa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new lr(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ji=4,dd=[.125,.215,.35,.446,.526,.582],Ts=20,yv=256,Eo=new Ri,pd=new Ce,fu=null,du=0,pu=0,mu=!1,_v=new P,Rc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=_v}=r;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:jn,format:hn,colorSpace:zt,depthBuffer:!1},i=md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=bv(r)),this._blurMaterial=wv(r,e,t),this._ggxMaterial=Mv(r,e,t)}return i}_compileMaterial(e){let t=new He(new Je,e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,i,r){let c=new wt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(pd),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new Qn,new kt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(pd),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;_r(i,y*w,v>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ys||e.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;_r(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Ji?n-m+Ji:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,_r(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(a,Eo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,_r(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(a,Eo)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ts;g>Ts&&qe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let p=[],_=0;for(let S=0;S<Ts;++S){let E=S/x,T=Math.exp(-E*E/2);p.push(T),S===0?_+=T:S<g&&(_+=2*T)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-Ji?i-v+Ji:0),b=4*(this._cubeSize-y);_r(t,w,b,3*y,2*y),c.setRenderTarget(t),c.render(u,Eo)}};function bv(s){let e=[],t=[],n=[],i=s,r=s-Ji+1+dd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ji?c=dd[o-s+Ji-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let b=0;b<f;b++){let S=b%3*2/3-1,E=b>2?0:-1,T=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(T,x*m*b),v.set(d,g*m*b);let M=[b,b,b,b,b,b];y.set(M,p*m*b)}let w=new Je;w.setAttribute("position",new Ve(_,x)),w.setAttribute("uv",new Ve(v,g)),w.setAttribute("faceIndex",new Ve(y,p)),n.push(new He(w,null)),i>Ji&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function md(s,e,t){let n=new Xt(s,e,t);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Mv(s,e,t){return new Qe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function wv(s,e,t){let n=new Float32Array(Ts),i=new P(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function gd(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function xd(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function Sv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ha||c===Wa,h=c===ys||c===_s;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Rc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Rc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&sr("WebGLRenderer: "+n+" extension not supported."),i}}}function Av(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],b=_[v+1],S=_[v+2];d.push(w,b,b,S,S,w)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,b=v+1,S=v+2;d.push(w,b,b,S,S,w)}}else return;let g=new(ru(d)?Zr:jr)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ev(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Cv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Rv(s,e,t){let n=new WeakMap,i=new Ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),S=new Yr(b,y,w,u);S.type=Mn,S.needsUpdate=!0;let E=v*4;for(let M=0;M<u;M++){let R=g[M],C=p[M],O=_[M],G=y*w*4*M;for(let W=0;W<R.count;W++){let L=W*E;f===!0&&(i.fromBufferAttribute(R,W),b[G+L+0]=i.x,b[G+L+1]=i.y,b[G+L+2]=i.z,b[G+L+3]=0),m===!0&&(i.fromBufferAttribute(C,W),b[G+L+4]=i.x,b[G+L+5]=i.y,b[G+L+6]=i.z,b[G+L+7]=0),x===!0&&(i.fromBufferAttribute(O,W),b[G+L+8]=i.x,b[G+L+9]=i.y,b[G+L+10]=i.z,b[G+L+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new ze(y,w)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Iv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fd=new Rt,vd=new so(1,1),Od=new Yr,Bd=new or,zd=new Jr,yd=[],_d=[],bd=new Float32Array(16),Md=new Float32Array(9),wd=new Float32Array(4);function Mr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=yd[i];if(r===void 0&&(r=new Float32Array(i),yd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lc(s,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Pv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function Dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function Nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;wd.set(n),s.uniformMatrix2fv(this.addr,!1,wd),Ht(t,n)}}function Fv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Md.set(n),s.uniformMatrix3fv(this.addr,!1,Md),Ht(t,n)}}function Ov(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;bd.set(n),s.uniformMatrix4fv(this.addr,!1,bd),Ht(t,n)}}function Bv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function Gv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function Wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(vd.compareFunction=iu,r=vd):r=Fd,t.setTexture2D(e||r,i)}function Yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Bd,i)}function jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zd,i)}function Zv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Od,i)}function Kv(s){switch(s){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Zv}}function $v(s,e){s.uniform1fv(this.addr,e)}function Jv(s,e){let t=Mr(e,this.size,2);s.uniform2fv(this.addr,t)}function Qv(s,e){let t=Mr(e,this.size,3);s.uniform3fv(this.addr,t)}function e1(s,e){let t=Mr(e,this.size,4);s.uniform4fv(this.addr,t)}function t1(s,e){let t=Mr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function n1(s,e){let t=Mr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function i1(s,e){let t=Mr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function s1(s,e){s.uniform1iv(this.addr,e)}function r1(s,e){s.uniform2iv(this.addr,e)}function o1(s,e){s.uniform3iv(this.addr,e)}function a1(s,e){s.uniform4iv(this.addr,e)}function c1(s,e){s.uniform1uiv(this.addr,e)}function l1(s,e){s.uniform2uiv(this.addr,e)}function u1(s,e){s.uniform3uiv(this.addr,e)}function h1(s,e){s.uniform4uiv(this.addr,e)}function f1(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Fd,r[o])}function d1(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Bd,r[o])}function p1(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zd,r[o])}function m1(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Od,r[o])}function g1(s){switch(s){case 5126:return $v;case 35664:return Jv;case 35665:return Qv;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return c1;case 36294:return l1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Sd(s,e){s.seq.push(e),s.map[e.id]=e}function x1(s,e,t){let n=s.name,i=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),o=gu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Sd(t,l===void 0?new xu(a,s,e):new vu(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new yu(a),Sd(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);x1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Td(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var v1=37297,y1=0;function _1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ad=new it;function b1(s){ht._getMatrix(Ad,ht.workingColorSpace,s);let e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case Wr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ed(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_1(s.getShaderSource(e),a)}else return r}function M1(s,e){let t=b1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w1(s,e){let t;switch(e){case Hf:t="Linear";break;case Wf:t="Reinhard";break;case Xf:t="Cineon";break;case qf:t="ACESFilmic";break;case jf:t="AgX";break;case Zf:t="Neutral";break;case Yf:t="Custom";break;default:qe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new P;function S1(){ht.getLuminanceCoefficients(Cc);let s=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function A1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Co(s){return s!==""}function Cd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(s){return s.replace(C1,I1)}var R1=new Map;function I1(s,e){let t=ot[e];if(t===void 0){let n=R1.get(e);if(n!==void 0)t=ot[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _u(t)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(s){return s.replace(P1,L1)}function L1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function D1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function U1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ys:case _s:e="ENVMAP_TYPE_CUBE";break;case _o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===_s&&(e="ENVMAP_MODE_REFRACTION"),e}function F1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yo:e="ENVMAP_BLENDING_MULTIPLY";break;case Vf:e="ENVMAP_BLENDING_MIX";break;case Gf:e="ENVMAP_BLENDING_ADD";break}return e}function O1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=D1(t),l=U1(t),h=N1(t),u=F1(t),d=O1(t),f=T1(t),m=A1(r),x=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(g=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ot.tonemapping_pars_fragment:"",t.toneMapping!==Li?w1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,M1("linearToOutputTexel",t.outputColorSpace),S1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=_u(o),o=Cd(o,t),o=Rd(o,t),a=_u(a),a=Cd(a,t),a=Rd(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,w=Td(i,i.VERTEX_SHADER,v),b=Td(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(R){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(w)||"",G=i.getShaderInfoLog(b)||"",W=C.trim(),L=O.trim(),q=G.trim(),D=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,b);else{let V=Ed(i,w,"vertex"),K=Ed(i,b,"fragment");at("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+V+`
`+K)}else W!==""?qe("WebGLProgram: Program Info Log:",W):(L===""||q==="")&&(B=!1);B&&(R.diagnostics={runnable:D,programLog:W,vertexShader:{log:L,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(w),i.deleteShader(b),E=new br(i,x),T=E1(i,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,v1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var z1=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=z1++,this.code=e,this.usedTimes=0}};function k1(s,e,t,n,i,r,o){let a=new ar,c=new bu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,M,R,C,O){let G=C.fog,W=O.geometry,L=T.isMeshStandardMaterial?C.environment:null,q=(T.isMeshStandardMaterial?t:e).get(T.envMap||L),D=q&&q.mapping===_o?q.image.height:null,B=m[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&qe("WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let V=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,K=V!==void 0?V.length:0,ee=0;W.morphAttributes.position!==void 0&&(ee=1),W.morphAttributes.normal!==void 0&&(ee=2),W.morphAttributes.color!==void 0&&(ee=3);let j,Z,ce,$;if(B){let dt=li[B];j=dt.vertexShader,Z=dt.fragmentShader}else j=T.vertexShader,Z=T.fragmentShader,c.update(T),ce=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);let J=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),ue=O.isInstancedMesh===!0,ge=O.isBatchedMesh===!0,fe=!!T.map,pe=!!T.matcap,_e=!!q,Ee=!!T.aoMap,k=!!T.lightMap,Pe=!!T.bumpMap,Le=!!T.normalMap,Oe=!!T.displacementMap,Re=!!T.emissiveMap,ct=!!T.metalnessMap,le=!!T.roughnessMap,H=T.anisotropy>0,I=T.clearcoat>0,A=T.dispersion>0,U=T.iridescence>0,te=T.sheen>0,Q=T.transmission>0,ie=H&&!!T.anisotropyMap,z=I&&!!T.clearcoatMap,F=I&&!!T.clearcoatNormalMap,ne=I&&!!T.clearcoatRoughnessMap,ae=U&&!!T.iridescenceMap,X=U&&!!T.iridescenceThicknessMap,he=te&&!!T.sheenColorMap,ve=te&&!!T.sheenRoughnessMap,Se=!!T.specularMap,ye=!!T.specularColorMap,Ne=!!T.specularIntensityMap,Y=Q&&!!T.transmissionMap,we=Q&&!!T.thicknessMap,Me=!!T.gradientMap,Ae=!!T.alphaMap,be=T.alphaTest>0,xe=!!T.alphaHash,Be=!!T.extensions,Te=Li;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Te=s.toneMapping);let tt={shaderID:B,shaderType:T.type,shaderName:T.name,vertexShader:j,fragmentShader:Z,defines:T.defines,customVertexShaderID:ce,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ge,batchingColor:ge&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:zt,alphaToCoverage:!!T.alphaToCoverage,map:fe,matcap:pe,envMap:_e,envMapMode:_e&&q.mapping,envMapCubeUVHeight:D,aoMap:Ee,lightMap:k,bumpMap:Pe,normalMap:Le,displacementMap:d&&Oe,emissiveMap:Re,normalMapObjectSpace:Le&&T.normalMapType===ed,normalMapTangentSpace:Le&&T.normalMapType===Ao,metalnessMap:ct,roughnessMap:le,anisotropy:H,anisotropyMap:ie,clearcoat:I,clearcoatMap:z,clearcoatNormalMap:F,clearcoatRoughnessMap:ne,dispersion:A,iridescence:U,iridescenceMap:ae,iridescenceThicknessMap:X,sheen:te,sheenColorMap:he,sheenRoughnessMap:ve,specularMap:Se,specularColorMap:ye,specularIntensityMap:Ne,transmission:Q,transmissionMap:Y,thicknessMap:we,gradientMap:Me,opaque:T.transparent===!1&&T.blending===us&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:be,alphaHash:xe,combine:T.combine,mapUv:fe&&x(T.map.channel),aoMapUv:Ee&&x(T.aoMap.channel),lightMapUv:k&&x(T.lightMap.channel),bumpMapUv:Pe&&x(T.bumpMap.channel),normalMapUv:Le&&x(T.normalMap.channel),displacementMapUv:Oe&&x(T.displacementMap.channel),emissiveMapUv:Re&&x(T.emissiveMap.channel),metalnessMapUv:ct&&x(T.metalnessMap.channel),roughnessMapUv:le&&x(T.roughnessMap.channel),anisotropyMapUv:ie&&x(T.anisotropyMap.channel),clearcoatMapUv:z&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:F&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:he&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(T.sheenRoughnessMap.channel),specularMapUv:Se&&x(T.specularMap.channel),specularColorMapUv:ye&&x(T.specularColorMap.channel),specularIntensityMapUv:Ne&&x(T.specularIntensityMap.channel),transmissionMapUv:Y&&x(T.transmissionMap.channel),thicknessMapUv:we&&x(T.thicknessMap.channel),alphaMapUv:Ae&&x(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Le||H),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(fe||Ae),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:fe&&T.map.isVideoTexture===!0&&ht.getTransfer(T.map.colorSpace)===bt,decodeVideoTextureEmissive:Re&&T.emissiveMap.isVideoTexture===!0&&ht.getTransfer(T.emissiveMap.colorSpace)===bt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===St,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Be&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&T.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function p(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)M.push(R),M.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(_(M,T),v(M,T),M.push(s.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function _(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function v(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let M=m[T.type],R;if(M){let C=li[M];R=yr.clone(C.uniforms)}else R=T.uniforms;return R}function w(T,M){let R;for(let C=0,O=h.length;C<O;C++){let G=h[C];if(G.cacheKey===M){R=G,++R.usedTimes;break}}return R===void 0&&(R=new B1(s,M,T,r),h.push(R)),R}function b(T){if(--T.usedTimes===0){let M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function S(T){c.remove(T)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function V1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function G1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ld(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Dd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||G1),n.length>1&&n.sort(d||Ld),i.length>1&&i.sort(d||Ld)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function H1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Dd,s.set(n,[o])):i>=r.length?(o=new Dd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function W1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ce};break;case"SpotLight":t={position:new P,direction:new P,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function X1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var q1=0;function Y1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function j1(s){let e=new W1,t=X1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new Ue,o=new Ue;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,w=0,b=0,S=0;l.sort(Y1);for(let T=0,M=l.length;T<M;T++){let R=l[T],C=R.color,O=R.intensity,G=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=C.r*O,u+=C.g*O,d+=C.b*O;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],O);S++}else if(R.isDirectionalLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,D=t.get(R);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=L,f++}else if(R.isSpotLight){let L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(C).multiplyScalar(O),L.distance=G,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[x]=L;let q=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,q.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[x]=q.matrix,R.castShadow){let D=t.get(R);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=W,y++}x++}else if(R.isRectAreaLight){let L=e.get(R);L.color.copy(C).multiplyScalar(O),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=L,g++}else if(R.isPointLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let q=R.shadow,D=t.get(R);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,D.shadowCameraNear=q.camera.near,D.shadowCameraFar=q.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=R.shadow.matrix,v++}n.point[m]=L,m++}else if(R.isHemisphereLight){let L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(O),L.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=L,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==w||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,E.directionalLength=f,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=w,E.numLightProbes=S,n.version=q1++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Ud(s){let e=new j1(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Z1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ud(s),e.set(i,[a])):r>=o.length?(a=new Ud(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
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
}`;function J1(s,e,t){let n=new ni,i=new ze,r=new ze,o=new Ke,a=new Ta({depthPacking:Qf}),c=new Aa,l={},h=t.maxTextureSize,u={[qn]:ln,[ln]:qn,[St]:St},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:K1,fragmentShader:$1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(b,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let T=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Nn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=p!==ci&&this.type===ci,G=p===ci&&this.type!==ci;for(let W=0,L=b.length;W<L;W++){let q=b[W],D=q.shadow;if(D===void 0){qe("WebGLShadowMap:",q,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let B=D.getFrameExtents();if(i.multiply(B),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,D.mapSize.y=r.y)),D.map===null||O===!0||G===!0){let K=this.type!==ci?{minFilter:Bt,magFilter:Bt}:{};D.map!==null&&D.map.dispose(),D.map=new Xt(i.x,i.y,K),D.map.texture.name=q.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let V=D.getViewportCount();for(let K=0;K<V;K++){let ee=D.getViewport(K);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),C.viewport(o),D.updateMatrices(q,K),n=D.getFrustum(),y(S,E,D.camera,q,this.type)}D.isPointLightShadow!==!0&&this.type===ci&&_(D,E),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,M,R)};function _(b,S){let E=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xt(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,E,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,E,f,x,null)}function v(b,S,E,T){let M=null,R=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)M=R;else if(M=E.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=M.uuid,O=S.uuid,G=l[C];G===void 0&&(G={},l[C]=G);let W=G[O];W===void 0&&(W=M.clone(),G[O]=W,S.addEventListener("dispose",w)),M=W}if(M.visible=S.visible,M.wireframe=S.wireframe,T===ci?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=s.properties.get(M);C.light=E}return M}function y(b,S,E,T,M){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let O=e.update(b),G=b.material;if(Array.isArray(G)){let W=O.groups;for(let L=0,q=W.length;L<q;L++){let D=W[L],B=G[D.materialIndex];if(B&&B.visible){let V=v(b,B,T,M);b.onBeforeShadow(s,b,S,E,O,V,D),s.renderBufferDirect(E,null,O,V,b,D),b.onAfterShadow(s,b,S,E,O,V,D)}}}else if(G.visible){let W=v(b,G,T,M);b.onBeforeShadow(s,b,S,E,O,W,null),s.renderBufferDirect(E,null,O,W,b,null),b.onAfterShadow(s,b,S,E,O,W,null)}}let C=b.children;for(let O=0,G=C.length;O<G;O++)y(C[O],S,E,T,M)}function w(b){b.target.removeEventListener("dispose",w);for(let E in l){let T=l[E],M=b.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var Q1={[Fa]:Oa,[Ba]:Va,[za]:Ga,[hs]:ka,[Oa]:Fa,[Va]:Ba,[Ga]:za,[ka]:hs};function ey(s,e){function t(){let Y=!1,we=new Ke,Me=null,Ae=new Ke(0,0,0,0);return{setMask:function(be){Me!==be&&!Y&&(s.colorMask(be,be,be,be),Me=be)},setLocked:function(be){Y=be},setClear:function(be,xe,Be,Te,tt){tt===!0&&(be*=Te,xe*=Te,Be*=Te),we.set(be,xe,Be,Te),Ae.equals(we)===!1&&(s.clearColor(be,xe,Be,Te),Ae.copy(we))},reset:function(){Y=!1,Me=null,Ae.set(-1,0,0,0)}}}function n(){let Y=!1,we=!1,Me=null,Ae=null,be=null;return{setReversed:function(xe){if(we!==xe){let Be=e.get("EXT_clip_control");xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),we=xe;let Te=be;be=null,this.setClear(Te)}},getReversed:function(){return we},setTest:function(xe){xe?J(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(xe){Me!==xe&&!Y&&(s.depthMask(xe),Me=xe)},setFunc:function(xe){if(we&&(xe=Q1[xe]),Ae!==xe){switch(xe){case Fa:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case Ba:s.depthFunc(s.LESS);break;case hs:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=xe}},setLocked:function(xe){Y=xe},setClear:function(xe){be!==xe&&(we&&(xe=1-xe),s.clearDepth(xe),be=xe)},reset:function(){Y=!1,Me=null,Ae=null,be=null,we=!1}}}function i(){let Y=!1,we=null,Me=null,Ae=null,be=null,xe=null,Be=null,Te=null,tt=null;return{setTest:function(dt){Y||(dt?J(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(dt){we!==dt&&!Y&&(s.stencilMask(dt),we=dt)},setFunc:function(dt,nn,mn){(Me!==dt||Ae!==nn||be!==mn)&&(s.stencilFunc(dt,nn,mn),Me=dt,Ae=nn,be=mn)},setOp:function(dt,nn,mn){(xe!==dt||Be!==nn||Te!==mn)&&(s.stencilOp(dt,nn,mn),xe=dt,Be=nn,Te=mn)},setLocked:function(dt){Y=dt},setClear:function(dt){tt!==dt&&(s.clearStencil(dt),tt=dt)},reset:function(){Y=!1,we=null,Me=null,Ae=null,be=null,xe=null,Be=null,Te=null,tt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,w=null,b=null,S=new Ce(0,0,0),E=0,T=!1,M=null,R=null,C=null,O=null,G=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=q>=1):D.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=q>=2);let B=null,V={},K=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),j=new Ke().fromArray(K),Z=new Ke().fromArray(ee);function ce(Y,we,Me,Ae){let be=new Uint8Array(4),xe=s.createTexture();s.bindTexture(Y,xe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<Me;Be++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(we+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return xe}let $={};$[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(hs),Pe(!1),Le(Xl),J(s.CULL_FACE),Ee(Nn);function J(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function se(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function ue(Y,we){return u[Y]!==we?(s.bindFramebuffer(Y,we),u[Y]=we,Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=we),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=we),!0):!1}function ge(Y,we){let Me=f,Ae=!1;if(Y){Me=d.get(we),Me===void 0&&(Me=[],d.set(we,Me));let be=Y.textures;if(Me.length!==be.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Be=be.length;xe<Be;xe++)Me[xe]=s.COLOR_ATTACHMENT0+xe;Me.length=be.length,Ae=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(Me)}function fe(Y){return m!==Y?(s.useProgram(Y),m=Y,!0):!1}let pe={[qi]:s.FUNC_ADD,[Af]:s.FUNC_SUBTRACT,[Ef]:s.FUNC_REVERSE_SUBTRACT};pe[Cf]=s.MIN,pe[Na]=s.MAX;let _e={[Rf]:s.ZERO,[vo]:s.ONE,[If]:s.SRC_COLOR,[xa]:s.SRC_ALPHA,[Ff]:s.SRC_ALPHA_SATURATE,[Uf]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[va]:s.ONE_MINUS_SRC_ALPHA,[Nf]:s.ONE_MINUS_DST_COLOR,[Df]:s.ONE_MINUS_DST_ALPHA,[Of]:s.CONSTANT_COLOR,[Bf]:s.ONE_MINUS_CONSTANT_COLOR,[zf]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(Y,we,Me,Ae,be,xe,Be,Te,tt,dt){if(Y===Nn){x===!0&&(se(s.BLEND),x=!1);return}if(x===!1&&(J(s.BLEND),x=!0),Y!==Ua){if(Y!==g||dt!==T){if((p!==qi||y!==qi)&&(s.blendEquation(s.FUNC_ADD),p=qi,y=qi),dt)switch(Y){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFunc(s.ONE,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:at("WebGLState: Invalid blending: ",Y);break}else switch(Y){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yl:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",Y);break}_=null,v=null,w=null,b=null,S.set(0,0,0),E=0,g=Y,T=dt}return}be=be||we,xe=xe||Me,Be=Be||Ae,(we!==p||be!==y)&&(s.blendEquationSeparate(pe[we],pe[be]),p=we,y=be),(Me!==_||Ae!==v||xe!==w||Be!==b)&&(s.blendFuncSeparate(_e[Me],_e[Ae],_e[xe],_e[Be]),_=Me,v=Ae,w=xe,b=Be),(Te.equals(S)===!1||tt!==E)&&(s.blendColor(Te.r,Te.g,Te.b,tt),S.copy(Te),E=tt),g=Y,T=!1}function k(Y,we){Y.side===St?se(s.CULL_FACE):J(s.CULL_FACE);let Me=Y.side===ln;we&&(Me=!Me),Pe(Me),Y.blending===us&&Y.transparent===!1?Ee(Nn):Ee(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ae=Y.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Re(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(Y){M!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),M=Y)}function Le(Y){Y!==wf?(J(s.CULL_FACE),Y!==R&&(Y===Xl?s.cullFace(s.BACK):Y===Sf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),R=Y}function Oe(Y){Y!==C&&(L&&s.lineWidth(Y),C=Y)}function Re(Y,we,Me){Y?(J(s.POLYGON_OFFSET_FILL),(O!==we||G!==Me)&&(s.polygonOffset(we,Me),O=we,G=Me)):se(s.POLYGON_OFFSET_FILL)}function ct(Y){Y?J(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function le(Y){Y===void 0&&(Y=s.TEXTURE0+W-1),B!==Y&&(s.activeTexture(Y),B=Y)}function H(Y,we,Me){Me===void 0&&(B===null?Me=s.TEXTURE0+W-1:Me=B);let Ae=V[Me];Ae===void 0&&(Ae={type:void 0,texture:void 0},V[Me]=Ae),(Ae.type!==Y||Ae.texture!==we)&&(B!==Me&&(s.activeTexture(Me),B=Me),s.bindTexture(Y,we||$[Y]),Ae.type=Y,Ae.texture=we)}function I(){let Y=V[B];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function te(){try{s.texSubImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Q(){try{s.texSubImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ie(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function z(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function F(){try{s.texStorage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ne(){try{s.texStorage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ae(){try{s.texImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function X(){try{s.texImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function he(Y){j.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function ve(Y){Z.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function Se(Y,we){let Me=l.get(we);Me===void 0&&(Me=new WeakMap,l.set(we,Me));let Ae=Me.get(Y);Ae===void 0&&(Ae=s.getUniformBlockIndex(we,Y.name),Me.set(Y,Ae))}function ye(Y,we){let Ae=l.get(we).get(Y);c.get(we)!==Ae&&(s.uniformBlockBinding(we,Ae,Y.__bindingPointIndex),c.set(we,Ae))}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},B=null,V={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,w=null,b=null,S=new Ce(0,0,0),E=0,T=!1,M=null,R=null,C=null,O=null,G=null,j.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:se,bindFramebuffer:ue,drawBuffers:ge,useProgram:fe,setBlending:Ee,setMaterial:k,setFlipSided:Pe,setCullFace:Le,setLineWidth:Oe,setPolygonOffset:Re,setScissorTest:ct,activeTexture:le,bindTexture:H,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:U,texImage2D:ae,texImage3D:X,updateUBOMapping:Se,uniformBlockBinding:ye,texStorage2D:F,texStorage3D:ne,texSubImage2D:te,texSubImage3D:Q,compressedTexSubImage2D:ie,compressedTexSubImage3D:z,scissor:he,viewport:ve,reset:Ne}}function ty(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):nr("canvas")}function x(I,A,U){let te=1,Q=H(I);if((Q.width>U||Q.height>U)&&(te=U/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ie=Math.floor(te*Q.width),z=Math.floor(te*Q.height);u===void 0&&(u=m(ie,z));let F=A?m(ie,z):u;return F.width=ie,F.height=z,F.getContext("2d").drawImage(I,0,0,ie,z),qe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ie+"x"+z+")."),F}else return"data"in I&&qe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(I,A,U,te,Q=!1){if(I!==null){if(s[I]!==void 0)return s[I];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ie=A;if(A===s.RED&&(U===s.FLOAT&&(ie=s.R32F),U===s.HALF_FLOAT&&(ie=s.R16F),U===s.UNSIGNED_BYTE&&(ie=s.R8)),A===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(ie=s.R8UI),U===s.UNSIGNED_SHORT&&(ie=s.R16UI),U===s.UNSIGNED_INT&&(ie=s.R32UI),U===s.BYTE&&(ie=s.R8I),U===s.SHORT&&(ie=s.R16I),U===s.INT&&(ie=s.R32I)),A===s.RG&&(U===s.FLOAT&&(ie=s.RG32F),U===s.HALF_FLOAT&&(ie=s.RG16F),U===s.UNSIGNED_BYTE&&(ie=s.RG8)),A===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(ie=s.RG8UI),U===s.UNSIGNED_SHORT&&(ie=s.RG16UI),U===s.UNSIGNED_INT&&(ie=s.RG32UI),U===s.BYTE&&(ie=s.RG8I),U===s.SHORT&&(ie=s.RG16I),U===s.INT&&(ie=s.RG32I)),A===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),U===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),U===s.UNSIGNED_INT&&(ie=s.RGB32UI),U===s.BYTE&&(ie=s.RGB8I),U===s.SHORT&&(ie=s.RGB16I),U===s.INT&&(ie=s.RGB32I)),A===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),U===s.UNSIGNED_INT&&(ie=s.RGBA32UI),U===s.BYTE&&(ie=s.RGBA8I),U===s.SHORT&&(ie=s.RGBA16I),U===s.INT&&(ie=s.RGBA32I)),A===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),A===s.RGBA){let z=Q?Wr:ht.getTransfer(te);U===s.FLOAT&&(ie=s.RGBA32F),U===s.HALF_FLOAT&&(ie=s.RGBA16F),U===s.UNSIGNED_BYTE&&(ie=z===bt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(I,A){let U;return I?A===null||A===$i||A===mr?U=s.DEPTH24_STENCIL8:A===Mn?U=s.DEPTH32F_STENCIL8:A===pr&&(U=s.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$i||A===mr?U=s.DEPTH_COMPONENT24:A===Mn?U=s.DEPTH_COMPONENT32F:A===pr&&(U=s.DEPTH_COMPONENT16),U}function w(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bt&&I.minFilter!==Ct?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function b(I){let A=I.target;A.removeEventListener("dispose",b),E(A),A.isVideoTexture&&h.delete(A)}function S(I){let A=I.target;A.removeEventListener("dispose",S),M(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let U=I.source,te=d.get(U);if(te){let Q=te[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(I),Object.keys(te).length===0&&d.delete(U)}n.remove(I)}function T(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let U=I.source,te=d.get(U);delete te[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let Q=0;Q<A.__webglFramebuffer[te].length;Q++)s.deleteFramebuffer(A.__webglFramebuffer[te][Q]);else s.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)s.deleteFramebuffer(A.__webglFramebuffer[te]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let U=I.textures;for(let te=0,Q=U.length;te<Q;te++){let ie=n.get(U[te]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(U[te])}n.remove(I)}let R=0;function C(){R=0}function O(){let I=R;return I>=i.maxTextures&&qe("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function G(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function W(I,A){let U=n.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&U.__version!==I.version){let te=I.image;if(te===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(U,I,A);return}}else I.isExternalTexture&&(U.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+A)}function L(I,A){let U=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&U.__version!==I.version){$(U,I,A);return}else I.isExternalTexture&&(U.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+A)}function q(I,A){let U=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&U.__version!==I.version){$(U,I,A);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+A)}function D(I,A){let U=n.get(I);if(I.version>0&&U.__version!==I.version){J(U,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+A)}let B={[Jn]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[er]:s.MIRRORED_REPEAT},V={[Bt]:s.NEAREST,[Xa]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[dr]:s.LINEAR_MIPMAP_NEAREST,[un]:s.LINEAR_MIPMAP_LINEAR},K={[td]:s.NEVER,[ad]:s.ALWAYS,[nd]:s.LESS,[iu]:s.LEQUAL,[id]:s.EQUAL,[od]:s.GEQUAL,[sd]:s.GREATER,[rd]:s.NOTEQUAL};function ee(I,A){if(A.type===Mn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ct||A.magFilter===dr||A.magFilter===bs||A.magFilter===un||A.minFilter===Ct||A.minFilter===dr||A.minFilter===bs||A.minFilter===un)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,B[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,B[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,B[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,V[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bt||A.minFilter!==bs&&A.minFilter!==un||A.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function j(I,A){let U=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",b));let te=A.source,Q=d.get(te);Q===void 0&&(Q={},d.set(te,Q));let ie=G(A);if(ie!==I.__cacheKey){Q[ie]===void 0&&(Q[ie]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Q[ie].usedTimes++;let z=Q[I.__cacheKey];z!==void 0&&(Q[I.__cacheKey].usedTimes--,z.usedTimes===0&&T(A)),I.__cacheKey=ie,I.__webglTexture=Q[ie].texture}return U}function Z(I,A,U){return Math.floor(Math.floor(I/U)/A)}function ce(I,A,U,te){let ie=I.updateRanges;if(ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,U,te,A.data);else{ie.sort((X,he)=>X.start-he.start);let z=0;for(let X=1;X<ie.length;X++){let he=ie[z],ve=ie[X],Se=he.start+he.count,ye=Z(ve.start,A.width,4),Ne=Z(he.start,A.width,4);ve.start<=Se+1&&ye===Ne&&Z(ve.start+ve.count-1,A.width,4)===ye?he.count=Math.max(he.count,ve.start+ve.count-he.start):(++z,ie[z]=ve)}ie.length=z+1;let F=s.getParameter(s.UNPACK_ROW_LENGTH),ne=s.getParameter(s.UNPACK_SKIP_PIXELS),ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let X=0,he=ie.length;X<he;X++){let ve=ie[X],Se=Math.floor(ve.start/4),ye=Math.ceil(ve.count/4),Ne=Se%A.width,Y=Math.floor(Se/A.width),we=ye,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(s.TEXTURE_2D,0,Ne,Y,we,Me,U,te,A.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,F),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,ae)}}function $(I,A,U){let te=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=s.TEXTURE_3D);let Q=j(I,A),ie=A.source;t.bindTexture(te,I.__webglTexture,s.TEXTURE0+U);let z=n.get(ie);if(ie.version!==z.__version||Q===!0){t.activeTexture(s.TEXTURE0+U);let F=ht.getPrimaries(ht.workingColorSpace),ne=A.colorSpace===Di?null:ht.getPrimaries(A.colorSpace),ae=A.colorSpace===Di||F===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let X=x(A.image,!1,i.maxTextureSize);X=le(A,X);let he=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Se=v(A.internalFormat,he,ve,A.colorSpace,A.isVideoTexture);ee(te,A);let ye,Ne=A.mipmaps,Y=A.isVideoTexture!==!0,we=z.__version===void 0||Q===!0,Me=ie.dataReady,Ae=w(A,X);if(A.isDepthTexture)Se=y(A.format===gr,A.type),we&&(Y?t.texStorage2D(s.TEXTURE_2D,1,Se,X.width,X.height):t.texImage2D(s.TEXTURE_2D,0,Se,X.width,X.height,0,he,ve,null));else if(A.isDataTexture)if(Ne.length>0){Y&&we&&t.texStorage2D(s.TEXTURE_2D,Ae,Se,Ne[0].width,Ne[0].height);for(let be=0,xe=Ne.length;be<xe;be++)ye=Ne[be],Y?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,ye.width,ye.height,he,ve,ye.data):t.texImage2D(s.TEXTURE_2D,be,Se,ye.width,ye.height,0,he,ve,ye.data);A.generateMipmaps=!1}else Y?(we&&t.texStorage2D(s.TEXTURE_2D,Ae,Se,X.width,X.height),Me&&ce(A,X,he,ve)):t.texImage2D(s.TEXTURE_2D,0,Se,X.width,X.height,0,he,ve,X.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Se,Ne[0].width,Ne[0].height,X.depth);for(let be=0,xe=Ne.length;be<xe;be++)if(ye=Ne[be],A.format!==hn)if(he!==null)if(Y){if(Me)if(A.layerUpdates.size>0){let Be=hu(ye.width,ye.height,A.format,A.type);for(let Te of A.layerUpdates){let tt=ye.data.subarray(Te*Be/ye.data.BYTES_PER_ELEMENT,(Te+1)*Be/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Te,ye.width,ye.height,1,he,tt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,X.depth,he,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,Se,ye.width,ye.height,X.depth,0,ye.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,X.depth,he,ve,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,Se,ye.width,ye.height,X.depth,0,he,ve,ye.data)}else{Y&&we&&t.texStorage2D(s.TEXTURE_2D,Ae,Se,Ne[0].width,Ne[0].height);for(let be=0,xe=Ne.length;be<xe;be++)ye=Ne[be],A.format!==hn?he!==null?Y?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,ye.width,ye.height,he,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,be,Se,ye.width,ye.height,0,ye.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,ye.width,ye.height,he,ve,ye.data):t.texImage2D(s.TEXTURE_2D,be,Se,ye.width,ye.height,0,he,ve,ye.data)}else if(A.isDataArrayTexture)if(Y){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Se,X.width,X.height,X.depth),Me)if(A.layerUpdates.size>0){let be=hu(X.width,X.height,A.format,A.type);for(let xe of A.layerUpdates){let Be=X.data.subarray(xe*be/X.data.BYTES_PER_ELEMENT,(xe+1)*be/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,X.width,X.height,1,he,ve,Be)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,he,ve,X.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,X.width,X.height,X.depth,0,he,ve,X.data);else if(A.isData3DTexture)Y?(we&&t.texStorage3D(s.TEXTURE_3D,Ae,Se,X.width,X.height,X.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,he,ve,X.data)):t.texImage3D(s.TEXTURE_3D,0,Se,X.width,X.height,X.depth,0,he,ve,X.data);else if(A.isFramebufferTexture){if(we)if(Y)t.texStorage2D(s.TEXTURE_2D,Ae,Se,X.width,X.height);else{let be=X.width,xe=X.height;for(let Be=0;Be<Ae;Be++)t.texImage2D(s.TEXTURE_2D,Be,Se,be,xe,0,he,ve,null),be>>=1,xe>>=1}}else if(Ne.length>0){if(Y&&we){let be=H(Ne[0]);t.texStorage2D(s.TEXTURE_2D,Ae,Se,be.width,be.height)}for(let be=0,xe=Ne.length;be<xe;be++)ye=Ne[be],Y?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,he,ve,ye):t.texImage2D(s.TEXTURE_2D,be,Se,he,ve,ye);A.generateMipmaps=!1}else if(Y){if(we){let be=H(X);t.texStorage2D(s.TEXTURE_2D,Ae,Se,be.width,be.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,ve,X)}else t.texImage2D(s.TEXTURE_2D,0,Se,he,ve,X);g(A)&&p(te),z.__version=ie.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function J(I,A,U){if(A.image.length!==6)return;let te=j(I,A),Q=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+U);let ie=n.get(Q);if(Q.version!==ie.__version||te===!0){t.activeTexture(s.TEXTURE0+U);let z=ht.getPrimaries(ht.workingColorSpace),F=A.colorSpace===Di?null:ht.getPrimaries(A.colorSpace),ne=A.colorSpace===Di||z===F?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ae=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,he=[];for(let xe=0;xe<6;xe++)!ae&&!X?he[xe]=x(A.image[xe],!0,i.maxCubemapSize):he[xe]=X?A.image[xe].image:A.image[xe],he[xe]=le(A,he[xe]);let ve=he[0],Se=r.convert(A.format,A.colorSpace),ye=r.convert(A.type),Ne=v(A.internalFormat,Se,ye,A.colorSpace),Y=A.isVideoTexture!==!0,we=ie.__version===void 0||te===!0,Me=Q.dataReady,Ae=w(A,ve);ee(s.TEXTURE_CUBE_MAP,A);let be;if(ae){Y&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ne,ve.width,ve.height);for(let xe=0;xe<6;xe++){be=he[xe].mipmaps;for(let Be=0;Be<be.length;Be++){let Te=be[Be];A.format!==hn?Se!==null?Y?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,Ne,Te.width,Te.height,0,Te.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,Te.width,Te.height,Se,ye,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,Ne,Te.width,Te.height,0,Se,ye,Te.data)}}}else{if(be=A.mipmaps,Y&&we){be.length>0&&Ae++;let xe=H(he[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ne,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(X){Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he[xe].width,he[xe].height,Se,ye,he[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ne,he[xe].width,he[xe].height,0,Se,ye,he[xe].data);for(let Be=0;Be<be.length;Be++){let tt=be[Be].image[xe].image;Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,tt.width,tt.height,Se,ye,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,Ne,tt.width,tt.height,0,Se,ye,tt.data)}}else{Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Se,ye,he[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ne,Se,ye,he[xe]);for(let Be=0;Be<be.length;Be++){let Te=be[Be];Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,Se,ye,Te.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,Ne,Se,ye,Te.image[xe])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),ie.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function se(I,A,U,te,Q,ie){let z=r.convert(U.format,U.colorSpace),F=r.convert(U.type),ne=v(U.internalFormat,z,F,U.colorSpace),ae=n.get(A),X=n.get(U);if(X.__renderTarget=A,!ae.__hasExternalTextures){let he=Math.max(1,A.width>>ie),ve=Math.max(1,A.height>>ie);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ie,ne,he,ve,A.depth,0,z,F,null):t.texImage2D(Q,ie,ne,he,ve,0,z,F,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Re(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,Q,X.__webglTexture,0,Oe(A)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,Q,X.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(I,A,U){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let te=A.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ie=y(A.stencilBuffer,Q),z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=Oe(A);Re(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,F,ie,A.width,A.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,F,ie,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ie,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,I)}else{let te=A.textures;for(let Q=0;Q<te.length;Q++){let ie=te[Q],z=r.convert(ie.format,ie.colorSpace),F=r.convert(ie.type),ne=v(ie.internalFormat,z,F,ie.colorSpace),ae=Oe(A);U&&Re(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,ne,A.width,A.height):Re(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,ne,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ne,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let Q=te.__webglTexture,ie=Oe(A);if(A.depthTexture.format===tr)Re(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(A.depthTexture.format===gr)Re(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function fe(I){let A=n.get(I),U=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=te}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let te=I.texture.mipmaps;te&&te.length>0?ge(A.__webglFramebuffer[0],I):ge(A.__webglFramebuffer,I)}else if(U){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=s.createRenderbuffer(),ue(A.__webglDepthbuffer[te],I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ie)}}else{let te=I.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ue(A.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ie)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(I,A,U){let te=n.get(I);A!==void 0&&se(te.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&fe(I)}function _e(I){let A=I.texture,U=n.get(I),te=n.get(A);I.addEventListener("dispose",S);let Q=I.textures,ie=I.isWebGLCubeRenderTarget===!0,z=Q.length>1;if(z||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=A.version,o.memory.textures++),ie){U.__webglFramebuffer=[];for(let F=0;F<6;F++)if(A.mipmaps&&A.mipmaps.length>0){U.__webglFramebuffer[F]=[];for(let ne=0;ne<A.mipmaps.length;ne++)U.__webglFramebuffer[F][ne]=s.createFramebuffer()}else U.__webglFramebuffer[F]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){U.__webglFramebuffer=[];for(let F=0;F<A.mipmaps.length;F++)U.__webglFramebuffer[F]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(z)for(let F=0,ne=Q.length;F<ne;F++){let ae=n.get(Q[F]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Re(I)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let F=0;F<Q.length;F++){let ne=Q[F];U.__webglColorRenderbuffer[F]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[F]);let ae=r.convert(ne.format,ne.colorSpace),X=r.convert(ne.type),he=v(ne.internalFormat,ae,X,ne.colorSpace,I.isXRRenderTarget===!0),ve=Oe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,he,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+F,s.RENDERBUFFER,U.__webglColorRenderbuffer[F])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(U.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),ee(s.TEXTURE_CUBE_MAP,A);for(let F=0;F<6;F++)if(A.mipmaps&&A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)se(U.__webglFramebuffer[F][ne],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ne);else se(U.__webglFramebuffer[F],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);g(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(z){for(let F=0,ne=Q.length;F<ne;F++){let ae=Q[F],X=n.get(ae),he=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,X.__webglTexture),ee(he,ae),se(U.__webglFramebuffer,I,ae,s.COLOR_ATTACHMENT0+F,he,0),g(ae)&&p(he)}t.unbindTexture()}else{let F=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(F,te.__webglTexture),ee(F,A),A.mipmaps&&A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)se(U.__webglFramebuffer[ne],I,A,s.COLOR_ATTACHMENT0,F,ne);else se(U.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,F,0);g(A)&&p(F),t.unbindTexture()}I.depthBuffer&&fe(I)}function Ee(I){let A=I.textures;for(let U=0,te=A.length;U<te;U++){let Q=A[U];if(g(Q)){let ie=_(I),z=n.get(Q).__webglTexture;t.bindTexture(ie,z),p(ie),t.unbindTexture()}}}let k=[],Pe=[];function Le(I){if(I.samples>0){if(Re(I)===!1){let A=I.textures,U=I.width,te=I.height,Q=s.COLOR_BUFFER_BIT,ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=n.get(I),F=A.length>1;if(F)for(let ae=0;ae<A.length;ae++)t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer);let ne=I.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ae=0;ae<A.length;ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),F){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);let X=n.get(A[ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,X,0)}s.blitFramebuffer(0,0,U,te,0,0,U,te,Q,s.NEAREST),c===!0&&(k.length=0,Pe.length=0,k.push(s.COLOR_ATTACHMENT0+ae),I.depthBuffer&&I.resolveDepthBuffer===!1&&(k.push(ie),Pe.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Pe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),F)for(let ae=0;ae<A.length;ae++){t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);let X=n.get(A[ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,X,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Oe(I){return Math.min(i.maxSamples,I.samples)}function Re(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function le(I,A){let U=I.colorSpace,te=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||U!==zt&&U!==Di&&(ht.getTransfer(U)===bt?(te!==hn||Q!==Yn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",U)),A}function H(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=C,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=D,this.rebindTextures=pe,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Re}function ny(s,e){function t(n,i=Di){let r,o=ht.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===Ya)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return s.BYTE;if(n===$l)return s.SHORT;if(n===pr)return s.UNSIGNED_SHORT;if(n===qa)return s.INT;if(n===$i)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===jn)return s.HALF_FLOAT;if(n===eu)return s.ALPHA;if(n===tu)return s.RGB;if(n===hn)return s.RGBA;if(n===tr)return s.DEPTH_COMPONENT;if(n===gr)return s.DEPTH_STENCIL;if(n===xr)return s.RED;if(n===Za)return s.RED_INTEGER;if(n===Ka)return s.RG;if(n===$a)return s.RG_INTEGER;if(n===Ja)return s.RGBA_INTEGER;if(n===bo||n===Mo||n===wo||n===So)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===bc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Sc||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qe({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Mi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new wu,p={},_=t.getContextAttributes(),v=null,y=null,w=[],b=[],S=new ze,E=null,T=new wt;T.viewport=new Ke;let M=new wt;M.viewport=new Ke;let R=[T,M],C=new Da,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=w[$];return J===void 0&&(J=new ur,w[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=w[$];return J===void 0&&(J=new ur,w[$]=J),J.getGripSpace()},this.getHand=function($){let J=w[$];return J===void 0&&(J=new ur,w[$]=J),J.getHandSpace()};function W($){let J=b.indexOf($.inputSource);if(J===-1)return;let se=w[J];se!==void 0&&(se.update($.inputSource,$.frame,l||o),se.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",q);for(let $=0;$<w.length;$++){let J=b[$];J!==null&&(b[$]=null,w[$].disconnect(J))}O=null,G=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(v),f=null,d=null,u=null,i=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",L),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ue=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?gr:tr,ue=_.stencil?mr:$i);let fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Xt(d.textureWidth,d.textureHeight,{format:hn,type:Yn,depthTexture:new so(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Xt(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q($){for(let J=0;J<$.removed.length;J++){let se=$.removed[J],ue=b.indexOf(se);ue>=0&&(b[ue]=null,w[ue].disconnect(se))}for(let J=0;J<$.added.length;J++){let se=$.added[J],ue=b.indexOf(se);if(ue===-1){for(let fe=0;fe<w.length;fe++)if(fe>=b.length){b.push(se),ue=fe;break}else if(b[fe]===null){b[fe]=se,ue=fe;break}if(ue===-1)break}let ge=w[ue];ge&&ge.connect(se)}}let D=new P,B=new P;function V($,J,se){D.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(se.matrixWorld);let ue=D.distanceTo(B),ge=J.projectionMatrix.elements,fe=se.projectionMatrix.elements,pe=ge[14]/(ge[10]-1),_e=ge[14]/(ge[10]+1),Ee=(ge[9]+1)/ge[5],k=(ge[9]-1)/ge[5],Pe=(ge[8]-1)/ge[0],Le=(fe[8]+1)/fe[0],Oe=pe*Pe,Re=pe*Le,ct=ue/(-Pe+Le),le=ct*-Pe;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(le),$.translateZ(ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ge[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let H=pe+ct,I=_e+ct,A=Oe-le,U=Re+(ue-le),te=Ee*_e/I*H,Q=k*_e/I*H;$.projectionMatrix.makePerspective(A,U,te,Q,H,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let J=$.near,se=$.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(se=g.depthFar)),C.near=M.near=T.near=J,C.far=M.far=T.far=se,(O!==C.near||G!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,G=C.far),C.layers.mask=$.layers.mask|6,T.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let ue=$.parent,ge=C.cameras;K(C,ue);for(let fe=0;fe<ge.length;fe++)K(ge[fe],ue);ge.length===2?V(C,T,M):C.projectionMatrix.copy(T.projectionMatrix),ee($,C,ue)};function ee($,J,se){se===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ps*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function($){return p[$]};let j=null;function Z($,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;se.length!==C.cameras.length&&(C.cameras.length=0,ue=!0);for(let _e=0;_e<se.length;_e++){let Ee=se[_e],k=null;if(f!==null)k=f.getViewport(Ee);else{let Le=u.getViewSubImage(d,Ee);k=Le.viewport,_e===0&&(e.setRenderTargetTextures(y,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(y))}let Pe=R[_e];Pe===void 0&&(Pe=new wt,Pe.layers.enable(_e),Pe.viewport=new Ke,R[_e]=Pe),Pe.matrix.fromArray(Ee.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ee.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(k.x,k.y,k.width,k.height),_e===0&&(C.matrix.copy(Pe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ue===!0&&C.cameras.push(Pe)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let _e=u.getDepthInformation(se[0]);_e&&_e.isValid&&_e.texture&&g.init(_e,i.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let _e=0;_e<se.length;_e++){let Ee=se[_e].camera;if(Ee){let k=p[Ee];k||(k=new ro,p[Ee]=k);let Pe=u.getCameraImage(Ee);k.sourceTexture=Pe}}}}for(let se=0;se<w.length;se++){let ue=b[se],ge=w[se];ue!==null&&ge!==void 0&&ge.update(ue,J,l||o)}j&&j($,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let ce=new Nd;ce.setAnimationLoop(Z),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},Ss=new Yt,ry=new Ue;function oy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,au(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Ss)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ay(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(m(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(_,w);let b=e.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){let v=u();_.__bindingPointIndex=v;let y=s.createBuffer(),w=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,S=y.length;b<S;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,M=E.length;T<M;T++){let R=E[T];if(f(R,b,T,w)===!0){let C=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],G=0;for(let W=0;W<O.length;W++){let L=O[W],q=x(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,C+G,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,G),G+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,w){let b=_.value,S=v+"_"+y;if(w[S]===void 0)return typeof b=="number"||typeof b=="boolean"?w[S]=b:w[S]=b.clone(),!0;{let E=w[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return w[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function m(_){let v=_.uniforms,y=0,w=16;for(let S=0,E=v.length;S<E;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,R=T.length;M<R;M++){let C=T[M],O=Array.isArray(C.value)?C.value:[C.value];for(let G=0,W=O.length;G<W;G++){let L=O[G],q=x(L),D=y%w,B=D%q.boundary,V=D+B;y+=B,V!==0&&w-V<q.storage&&(y+=w-V),C.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=q.storage}}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qe("WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var cy=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ui=null;function ly(){return Ui===null&&(Ui=new Yi(cy,32,32,Ka,jn),Ui.minFilter=Ct,Ui.magFilter=Ct,Ui.wrapS=Dn,Ui.wrapT=Dn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Ic=class{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Set([Ja,$a,Za]),x=new Set([Yn,$i,pr,mr,Ya,ja]),g=new Uint32Array(4),p=new Int32Array(4),_=null,v=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,S=!1;this._outputColorSpace=xt;let E=0,T=0,M=null,R=-1,C=null,O=new Ke,G=new Ke,W=null,L=new Ce(0),q=0,D=t.width,B=t.height,V=1,K=null,ee=null,j=new Ke(0,0,D,B),Z=new Ke(0,0,D,B),ce=!1,$=new ni,J=!1,se=!1,ue=new Ue,ge=new P,fe=new Ke,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ee(){return M===null?V:1}let k=n;function Pe(N,re){return t.getContext(N,re)}try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),k===null){let re="webgl2";if(k=Pe(re,N),k===null)throw Pe(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw N("WebGLRenderer: "+N.message),N}let Le,Oe,Re,ct,le,H,I,A,U,te,Q,ie,z,F,ne,ae,X,he,ve,Se,ye,Ne,Y,we;function Me(){Le=new Tv(k),Le.init(),Ne=new ny(k,Le),Oe=new gv(k,Le,e,Ne),Re=new ey(k,Le),Oe.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),ct=new Cv(k),le=new V1,H=new ty(k,Le,Re,le,Oe,Ne,ct),I=new vv(b),A=new Sv(b),U=new L0(k),Y=new pv(k,U),te=new Av(k,U,ct,Y),Q=new Iv(k,te,U,ct),ve=new Rv(k,Oe,H),ae=new xv(le),ie=new k1(b,I,A,Le,Oe,Y,ae),z=new oy(b,le),F=new H1,ne=new Z1(Le),he=new dv(b,I,A,Re,Q,f,c),X=new J1(b,Q,Oe),we=new ay(k,ct,Oe,Re),Se=new mv(k,Le,ct),ye=new Ev(k,Le,ct),ct.programs=ie.programs,b.capabilities=Oe,b.extensions=Le,b.properties=le,b.renderLists=F,b.shadowMap=X,b.state=Re,b.info=ct}Me();let Ae=new Su(b,k);this.xr=Ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=Le.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Le.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(D,B,!1))},this.getSize=function(N){return N.set(D,B)},this.setSize=function(N,re,de=!0){if(Ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,B=re,t.width=Math.floor(N*V),t.height=Math.floor(re*V),de===!0&&(t.style.width=N+"px",t.style.height=re+"px"),this.setViewport(0,0,N,re)},this.getDrawingBufferSize=function(N){return N.set(D*V,B*V).floor()},this.setDrawingBufferSize=function(N,re,de){D=N,B=re,V=de,t.width=Math.floor(N*de),t.height=Math.floor(re*de),this.setViewport(0,0,N,re)},this.getCurrentViewport=function(N){return N.copy(O)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,re,de,me){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,re,de,me),Re.viewport(O.copy(j).multiplyScalar(V).round())},this.getScissor=function(N){return N.copy(Z)},this.setScissor=function(N,re,de,me){N.isVector4?Z.set(N.x,N.y,N.z,N.w):Z.set(N,re,de,me),Re.scissor(G.copy(Z).multiplyScalar(V).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(N){Re.setScissorTest(ce=N)},this.setOpaqueSort=function(N){K=N},this.setTransparentSort=function(N){ee=N},this.getClearColor=function(N){return N.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(N=!0,re=!0,de=!0){let me=0;if(N){let oe=!1;if(M!==null){let Ie=M.texture.format;oe=m.has(Ie)}if(oe){let Ie=M.texture.type,Fe=x.has(Ie),Ge=he.getClearColor(),ke=he.getClearAlpha(),Ze=Ge.r,$e=Ge.g,Ye=Ge.b;Fe?(g[0]=Ze,g[1]=$e,g[2]=Ye,g[3]=ke,k.clearBufferuiv(k.COLOR,0,g)):(p[0]=Ze,p[1]=$e,p[2]=Ye,p[3]=ke,k.clearBufferiv(k.COLOR,0,p))}else me|=k.COLOR_BUFFER_BIT}re&&(me|=k.DEPTH_BUFFER_BIT),de&&(me|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),he.dispose(),F.dispose(),ne.dispose(),le.dispose(),I.dispose(),A.dispose(),Q.dispose(),Y.dispose(),we.dispose(),ie.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ph),Ae.removeEventListener("sessionend",Lh),is.stop()};function be(N){N.preventDefault(),qr("WebGLRenderer: Context Lost."),S=!0}function xe(){qr("WebGLRenderer: Context Restored."),S=!1;let N=ct.autoReset,re=X.enabled,de=X.autoUpdate,me=X.needsUpdate,oe=X.type;Me(),ct.autoReset=N,X.enabled=re,X.autoUpdate=de,X.needsUpdate=me,X.type=oe}function Be(N){at("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Te(N){let re=N.target;re.removeEventListener("dispose",Te),tt(re)}function tt(N){dt(N),le.remove(N)}function dt(N){let re=le.get(N).programs;re!==void 0&&(re.forEach(function(de){ie.releaseProgram(de)}),N.isShaderMaterial&&ie.releaseShaderCache(N))}this.renderBufferDirect=function(N,re,de,me,oe,Ie){re===null&&(re=pe);let Fe=oe.isMesh&&oe.matrixWorld.determinant()<0,Ge=Tm(N,re,de,me,oe);Re.setMaterial(me,Fe);let ke=de.index,Ze=1;if(me.wireframe===!0){if(ke=te.getWireframeAttribute(de),ke===void 0)return;Ze=2}let $e=de.drawRange,Ye=de.attributes.position,ut=$e.start*Ze,Mt=($e.start+$e.count)*Ze;Ie!==null&&(ut=Math.max(ut,Ie.start*Ze),Mt=Math.min(Mt,(Ie.start+Ie.count)*Ze)),ke!==null?(ut=Math.max(ut,0),Mt=Math.min(Mt,ke.count)):Ye!=null&&(ut=Math.max(ut,0),Mt=Math.min(Mt,Ye.count));let Nt=Mt-ut;if(Nt<0||Nt===1/0)return;Y.setup(oe,me,Ge,de,ke);let Ft,Tt=Se;if(ke!==null&&(Ft=U.get(ke),Tt=ye,Tt.setIndex(Ft)),oe.isMesh)me.wireframe===!0?(Re.setLineWidth(me.wireframeLinewidth*Ee()),Tt.setMode(k.LINES)):Tt.setMode(k.TRIANGLES);else if(oe.isLine){let je=me.linewidth;je===void 0&&(je=1),Re.setLineWidth(je*Ee()),oe.isLineSegments?Tt.setMode(k.LINES):oe.isLineLoop?Tt.setMode(k.LINE_LOOP):Tt.setMode(k.LINE_STRIP)}else oe.isPoints?Tt.setMode(k.POINTS):oe.isSprite&&Tt.setMode(k.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)sr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))Tt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let je=oe._multiDrawStarts,Pt=oe._multiDrawCounts,gt=oe._multiDrawCount,wn=ke?U.get(ke).bytesPerElement:1,Bs=le.get(me).currentProgram.getUniforms();for(let Sn=0;Sn<gt;Sn++)Bs.setValue(k,"_gl_DrawID",Sn),Tt.render(je[Sn]/wn,Pt[Sn])}else if(oe.isInstancedMesh)Tt.renderInstances(ut,Nt,oe.count);else if(de.isInstancedBufferGeometry){let je=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Pt=Math.min(de.instanceCount,je);Tt.renderInstances(ut,Nt,Pt)}else Tt.render(ut,Nt)};function nn(N,re,de){N.transparent===!0&&N.side===St&&N.forceSinglePass===!1?(N.side=ln,N.needsUpdate=!0,Ho(N,re,de),N.side=qn,N.needsUpdate=!0,Ho(N,re,de),N.side=St):Ho(N,re,de)}this.compile=function(N,re,de=null){de===null&&(de=N),v=ne.get(de),v.init(re),w.push(v),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(v.pushLight(oe),oe.castShadow&&v.pushShadow(oe))}),N!==de&&N.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(v.pushLight(oe),oe.castShadow&&v.pushShadow(oe))}),v.setupLights();let me=new Set;return N.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ie=oe.material;if(Ie)if(Array.isArray(Ie))for(let Fe=0;Fe<Ie.length;Fe++){let Ge=Ie[Fe];nn(Ge,de,oe),me.add(Ge)}else nn(Ie,de,oe),me.add(Ie)}),v=w.pop(),me},this.compileAsync=function(N,re,de=null){let me=this.compile(N,re,de);return new Promise(oe=>{function Ie(){if(me.forEach(function(Fe){le.get(Fe).currentProgram.isReady()&&me.delete(Fe)}),me.size===0){oe(N);return}setTimeout(Ie,10)}Le.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let mn=null;function Sm(N){mn&&mn(N)}function Ph(){is.stop()}function Lh(){is.start()}let is=new Nd;is.setAnimationLoop(Sm),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(N){mn=N,Ae.setAnimationLoop(N),N===null?is.stop():is.start()},Ae.addEventListener("sessionstart",Ph),Ae.addEventListener("sessionend",Lh),this.render=function(N,re){if(re!==void 0&&re.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(re),re=Ae.getCamera()),N.isScene===!0&&N.onBeforeRender(b,N,re,M),v=ne.get(N,w.length),v.init(re),w.push(v),ue.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),$.setFromProjectionMatrix(ue,Wn,re.reversedDepth),se=this.localClippingEnabled,J=ae.init(this.clippingPlanes,se),_=F.get(N,y.length),_.init(),y.push(_),Ae.enabled===!0&&Ae.isPresenting===!0){let Ie=b.xr.getDepthSensingMesh();Ie!==null&&tl(Ie,re,-1/0,b.sortObjects)}tl(N,re,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(K,ee),_e=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,_e&&he.addToRenderList(_,N),this.info.render.frame++,J===!0&&ae.beginShadows();let de=v.state.shadowsArray;X.render(de,N,re),J===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=_.opaque,oe=_.transmissive;if(v.setupLights(),re.isArrayCamera){let Ie=re.cameras;if(oe.length>0)for(let Fe=0,Ge=Ie.length;Fe<Ge;Fe++){let ke=Ie[Fe];Uh(me,oe,N,ke)}_e&&he.render(N);for(let Fe=0,Ge=Ie.length;Fe<Ge;Fe++){let ke=Ie[Fe];Dh(_,N,ke,ke.viewport)}}else oe.length>0&&Uh(me,oe,N,re),_e&&he.render(N),Dh(_,N,re);M!==null&&T===0&&(H.updateMultisampleRenderTarget(M),H.updateRenderTargetMipmap(M)),N.isScene===!0&&N.onAfterRender(b,N,re),Y.resetDefaultState(),R=-1,C=null,w.pop(),w.length>0?(v=w[w.length-1],J===!0&&ae.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function tl(N,re,de,me){if(N.visible===!1)return;if(N.layers.test(re.layers)){if(N.isGroup)de=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(re);else if(N.isLight)v.pushLight(N),N.castShadow&&v.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||$.intersectsSprite(N)){me&&fe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ue);let Fe=Q.update(N),Ge=N.material;Ge.visible&&_.push(N,Fe,Ge,de,fe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||$.intersectsObject(N))){let Fe=Q.update(N),Ge=N.material;if(me&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),fe.copy(N.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),fe.copy(Fe.boundingSphere.center)),fe.applyMatrix4(N.matrixWorld).applyMatrix4(ue)),Array.isArray(Ge)){let ke=Fe.groups;for(let Ze=0,$e=ke.length;Ze<$e;Ze++){let Ye=ke[Ze],ut=Ge[Ye.materialIndex];ut&&ut.visible&&_.push(N,Fe,ut,de,fe.z,Ye)}}else Ge.visible&&_.push(N,Fe,Ge,de,fe.z,null)}}let Ie=N.children;for(let Fe=0,Ge=Ie.length;Fe<Ge;Fe++)tl(Ie[Fe],re,de,me)}function Dh(N,re,de,me){let{opaque:oe,transmissive:Ie,transparent:Fe}=N;v.setupLightsView(de),J===!0&&ae.setGlobalState(b.clippingPlanes,de),me&&Re.viewport(O.copy(me)),oe.length>0&&Go(oe,re,de),Ie.length>0&&Go(Ie,re,de),Fe.length>0&&Go(Fe,re,de),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Uh(N,re,de,me){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[me.id]===void 0&&(v.state.transmissionRenderTarget[me.id]=new Xt(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?jn:Yn,minFilter:un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Ie=v.state.transmissionRenderTarget[me.id],Fe=me.viewport||O;Ie.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);let Ge=b.getRenderTarget(),ke=b.getActiveCubeFace(),Ze=b.getActiveMipmapLevel();b.setRenderTarget(Ie),b.getClearColor(L),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),_e&&he.render(de);let $e=b.toneMapping;b.toneMapping=Li;let Ye=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),v.setupLightsView(me),J===!0&&ae.setGlobalState(b.clippingPlanes,me),Go(N,de,me),H.updateMultisampleRenderTarget(Ie),H.updateRenderTargetMipmap(Ie),Le.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Mt=0,Nt=re.length;Mt<Nt;Mt++){let Ft=re[Mt],{object:Tt,geometry:je,material:Pt,group:gt}=Ft;if(Pt.side===St&&Tt.layers.test(me.layers)){let wn=Pt.side;Pt.side=ln,Pt.needsUpdate=!0,Nh(Tt,de,me,je,Pt,gt),Pt.side=wn,Pt.needsUpdate=!0,ut=!0}}ut===!0&&(H.updateMultisampleRenderTarget(Ie),H.updateRenderTargetMipmap(Ie))}b.setRenderTarget(Ge,ke,Ze),b.setClearColor(L,q),Ye!==void 0&&(me.viewport=Ye),b.toneMapping=$e}function Go(N,re,de){let me=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Ie=N.length;oe<Ie;oe++){let Fe=N[oe],{object:Ge,geometry:ke,group:Ze}=Fe,$e=Fe.material;$e.allowOverride===!0&&me!==null&&($e=me),Ge.layers.test(de.layers)&&Nh(Ge,re,de,ke,$e,Ze)}}function Nh(N,re,de,me,oe,Ie){N.onBeforeRender(b,re,de,me,oe,Ie),N.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),oe.onBeforeRender(b,re,de,me,N,Ie),oe.transparent===!0&&oe.side===St&&oe.forceSinglePass===!1?(oe.side=ln,oe.needsUpdate=!0,b.renderBufferDirect(de,re,me,oe,N,Ie),oe.side=qn,oe.needsUpdate=!0,b.renderBufferDirect(de,re,me,oe,N,Ie),oe.side=St):b.renderBufferDirect(de,re,me,oe,N,Ie),N.onAfterRender(b,re,de,me,oe,Ie)}function Ho(N,re,de){re.isScene!==!0&&(re=pe);let me=le.get(N),oe=v.state.lights,Ie=v.state.shadowsArray,Fe=oe.state.version,Ge=ie.getParameters(N,oe.state,Ie,re,de),ke=ie.getProgramCacheKey(Ge),Ze=me.programs;me.environment=N.isMeshStandardMaterial?re.environment:null,me.fog=re.fog,me.envMap=(N.isMeshStandardMaterial?A:I).get(N.envMap||me.environment),me.envMapRotation=me.environment!==null&&N.envMap===null?re.environmentRotation:N.envMapRotation,Ze===void 0&&(N.addEventListener("dispose",Te),Ze=new Map,me.programs=Ze);let $e=Ze.get(ke);if($e!==void 0){if(me.currentProgram===$e&&me.lightsStateVersion===Fe)return Oh(N,Ge),$e}else Ge.uniforms=ie.getUniforms(N),N.onBeforeCompile(Ge,b),$e=ie.acquireProgram(Ge,ke),Ze.set(ke,$e),me.uniforms=Ge.uniforms;let Ye=me.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ye.clippingPlanes=ae.uniform),Oh(N,Ge),me.needsLights=Em(N),me.lightsStateVersion=Fe,me.needsLights&&(Ye.ambientLightColor.value=oe.state.ambient,Ye.lightProbe.value=oe.state.probe,Ye.directionalLights.value=oe.state.directional,Ye.directionalLightShadows.value=oe.state.directionalShadow,Ye.spotLights.value=oe.state.spot,Ye.spotLightShadows.value=oe.state.spotShadow,Ye.rectAreaLights.value=oe.state.rectArea,Ye.ltc_1.value=oe.state.rectAreaLTC1,Ye.ltc_2.value=oe.state.rectAreaLTC2,Ye.pointLights.value=oe.state.point,Ye.pointLightShadows.value=oe.state.pointShadow,Ye.hemisphereLights.value=oe.state.hemi,Ye.directionalShadowMap.value=oe.state.directionalShadowMap,Ye.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ye.spotShadowMap.value=oe.state.spotShadowMap,Ye.spotLightMatrix.value=oe.state.spotLightMatrix,Ye.spotLightMap.value=oe.state.spotLightMap,Ye.pointShadowMap.value=oe.state.pointShadowMap,Ye.pointShadowMatrix.value=oe.state.pointShadowMatrix),me.currentProgram=$e,me.uniformsList=null,$e}function Fh(N){if(N.uniformsList===null){let re=N.currentProgram.getUniforms();N.uniformsList=br.seqWithValue(re.seq,N.uniforms)}return N.uniformsList}function Oh(N,re){let de=le.get(N);de.outputColorSpace=re.outputColorSpace,de.batching=re.batching,de.batchingColor=re.batchingColor,de.instancing=re.instancing,de.instancingColor=re.instancingColor,de.instancingMorph=re.instancingMorph,de.skinning=re.skinning,de.morphTargets=re.morphTargets,de.morphNormals=re.morphNormals,de.morphColors=re.morphColors,de.morphTargetsCount=re.morphTargetsCount,de.numClippingPlanes=re.numClippingPlanes,de.numIntersection=re.numClipIntersection,de.vertexAlphas=re.vertexAlphas,de.vertexTangents=re.vertexTangents,de.toneMapping=re.toneMapping}function Tm(N,re,de,me,oe){re.isScene!==!0&&(re=pe),H.resetTextureUnits();let Ie=re.fog,Fe=me.isMeshStandardMaterial?re.environment:null,Ge=M===null?b.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:zt,ke=(me.isMeshStandardMaterial?A:I).get(me.envMap||Fe),Ze=me.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,$e=!!de.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Ye=!!de.morphAttributes.position,ut=!!de.morphAttributes.normal,Mt=!!de.morphAttributes.color,Nt=Li;me.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Nt=b.toneMapping);let Ft=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Tt=Ft!==void 0?Ft.length:0,je=le.get(me),Pt=v.state.lights;if(J===!0&&(se===!0||N!==C)){let sn=N===C&&me.id===R;ae.setState(me,N,sn)}let gt=!1;me.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Pt.state.version||je.outputColorSpace!==Ge||oe.isBatchedMesh&&je.batching===!1||!oe.isBatchedMesh&&je.batching===!0||oe.isBatchedMesh&&je.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&je.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&je.instancing===!1||!oe.isInstancedMesh&&je.instancing===!0||oe.isSkinnedMesh&&je.skinning===!1||!oe.isSkinnedMesh&&je.skinning===!0||oe.isInstancedMesh&&je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&je.instancingMorph===!1&&oe.morphTexture!==null||je.envMap!==ke||me.fog===!0&&je.fog!==Ie||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ae.numPlanes||je.numIntersection!==ae.numIntersection)||je.vertexAlphas!==Ze||je.vertexTangents!==$e||je.morphTargets!==Ye||je.morphNormals!==ut||je.morphColors!==Mt||je.toneMapping!==Nt||je.morphTargetsCount!==Tt)&&(gt=!0):(gt=!0,je.__version=me.version);let wn=je.currentProgram;gt===!0&&(wn=Ho(me,re,oe));let Bs=!1,Sn=!1,Dr=!1,Lt=wn.getUniforms(),gn=je.uniforms;if(Re.useProgram(wn.program)&&(Bs=!0,Sn=!0,Dr=!0),me.id!==R&&(R=me.id,Sn=!0),Bs||C!==N){Re.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Lt.setValue(k,"projectionMatrix",N.projectionMatrix),Lt.setValue(k,"viewMatrix",N.matrixWorldInverse);let xn=Lt.map.cameraPosition;xn!==void 0&&xn.setValue(k,ge.setFromMatrixPosition(N.matrixWorld)),Oe.logarithmicDepthBuffer&&Lt.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Lt.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),C!==N&&(C=N,Sn=!0,Dr=!0)}if(oe.isSkinnedMesh){Lt.setOptional(k,oe,"bindMatrix"),Lt.setOptional(k,oe,"bindMatrixInverse");let sn=oe.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Lt.setValue(k,"boneTexture",sn.boneTexture,H))}oe.isBatchedMesh&&(Lt.setOptional(k,oe,"batchingTexture"),Lt.setValue(k,"batchingTexture",oe._matricesTexture,H),Lt.setOptional(k,oe,"batchingIdTexture"),Lt.setValue(k,"batchingIdTexture",oe._indirectTexture,H),Lt.setOptional(k,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Lt.setValue(k,"batchingColorTexture",oe._colorsTexture,H));let Pn=de.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ve.update(oe,de,wn),(Sn||je.receiveShadow!==oe.receiveShadow)&&(je.receiveShadow=oe.receiveShadow,Lt.setValue(k,"receiveShadow",oe.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(gn.envMap.value=ke,gn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&re.environment!==null&&(gn.envMapIntensity.value=re.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=ly()),Sn&&(Lt.setValue(k,"toneMappingExposure",b.toneMappingExposure),je.needsLights&&Am(gn,Dr),Ie&&me.fog===!0&&z.refreshFogUniforms(gn,Ie),z.refreshMaterialUniforms(gn,me,V,B,v.state.transmissionRenderTarget[N.id]),br.upload(k,Fh(je),gn,H)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(br.upload(k,Fh(je),gn,H),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Lt.setValue(k,"center",oe.center),Lt.setValue(k,"modelViewMatrix",oe.modelViewMatrix),Lt.setValue(k,"normalMatrix",oe.normalMatrix),Lt.setValue(k,"modelMatrix",oe.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let sn=me.uniformsGroups;for(let xn=0,nl=sn.length;xn<nl;xn++){let ss=sn[xn];we.update(ss,wn),we.bind(ss,wn)}}return wn}function Am(N,re){N.ambientLightColor.needsUpdate=re,N.lightProbe.needsUpdate=re,N.directionalLights.needsUpdate=re,N.directionalLightShadows.needsUpdate=re,N.pointLights.needsUpdate=re,N.pointLightShadows.needsUpdate=re,N.spotLights.needsUpdate=re,N.spotLightShadows.needsUpdate=re,N.rectAreaLights.needsUpdate=re,N.hemisphereLights.needsUpdate=re}function Em(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(N,re,de){let me=le.get(N);me.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),le.get(N.texture).__webglTexture=re,le.get(N.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:de,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,re){let de=le.get(N);de.__webglFramebuffer=re,de.__useDefaultFramebuffer=re===void 0};let Cm=k.createFramebuffer();this.setRenderTarget=function(N,re=0,de=0){M=N,E=re,T=de;let me=!0,oe=null,Ie=!1,Fe=!1;if(N){let ke=le.get(N);if(ke.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(k.FRAMEBUFFER,null),me=!1;else if(ke.__webglFramebuffer===void 0)H.setupRenderTarget(N);else if(ke.__hasExternalTextures)H.rebindTextures(N,le.get(N.texture).__webglTexture,le.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ye=N.depthTexture;if(ke.__boundDepthTexture!==Ye){if(Ye!==null&&le.has(Ye)&&(N.width!==Ye.image.width||N.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(N)}}let Ze=N.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Fe=!0);let $e=le.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray($e[re])?oe=$e[re][de]:oe=$e[re],Ie=!0):N.samples>0&&H.useMultisampledRTT(N)===!1?oe=le.get(N).__webglMultisampledFramebuffer:Array.isArray($e)?oe=$e[de]:oe=$e,O.copy(N.viewport),G.copy(N.scissor),W=N.scissorTest}else O.copy(j).multiplyScalar(V).floor(),G.copy(Z).multiplyScalar(V).floor(),W=ce;if(de!==0&&(oe=Cm),Re.bindFramebuffer(k.FRAMEBUFFER,oe)&&me&&Re.drawBuffers(N,oe),Re.viewport(O),Re.scissor(G),Re.setScissorTest(W),Ie){let ke=le.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke.__webglTexture,de)}else if(Fe){let ke=re;for(let Ze=0;Ze<N.textures.length;Ze++){let $e=le.get(N.textures[Ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,de,ke)}}else if(N!==null&&de!==0){let ke=le.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ke.__webglTexture,de)}R=-1},this.readRenderTargetPixels=function(N,re,de,me,oe,Ie,Fe,Ge=0){if(!(N&&N.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=le.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke){Re.bindFramebuffer(k.FRAMEBUFFER,ke);try{let Ze=N.textures[Ge],$e=Ze.format,Ye=Ze.type;if(!Oe.textureFormatReadable($e)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ye)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=N.width-me&&de>=0&&de<=N.height-oe&&(N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ge),k.readPixels(re,de,me,oe,Ne.convert($e),Ne.convert(Ye),Ie))}finally{let Ze=M!==null?le.get(M).__webglFramebuffer:null;Re.bindFramebuffer(k.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(N,re,de,me,oe,Ie,Fe,Ge=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=le.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke)if(re>=0&&re<=N.width-me&&de>=0&&de<=N.height-oe){Re.bindFramebuffer(k.FRAMEBUFFER,ke);let Ze=N.textures[Ge],$e=Ze.format,Ye=Ze.type;if(!Oe.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ut),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ge),k.readPixels(re,de,me,oe,Ne.convert($e),Ne.convert(Ye),0);let Mt=M!==null?le.get(M).__webglFramebuffer:null;Re.bindFramebuffer(k.FRAMEBUFFER,Mt);let Nt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ld(k,Nt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.deleteBuffer(ut),k.deleteSync(Nt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,re=null,de=0){let me=Math.pow(2,-de),oe=Math.floor(N.image.width*me),Ie=Math.floor(N.image.height*me),Fe=re!==null?re.x:0,Ge=re!==null?re.y:0;H.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,de,0,0,Fe,Ge,oe,Ie),Re.unbindTexture()};let Rm=k.createFramebuffer(),Im=k.createFramebuffer();this.copyTextureToTexture=function(N,re,de=null,me=null,oe=0,Ie=null){Ie===null&&(oe!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=oe,oe=0):Ie=0);let Fe,Ge,ke,Ze,$e,Ye,ut,Mt,Nt,Ft=N.isCompressedTexture?N.mipmaps[Ie]:N.image;if(de!==null)Fe=de.max.x-de.min.x,Ge=de.max.y-de.min.y,ke=de.isBox3?de.max.z-de.min.z:1,Ze=de.min.x,$e=de.min.y,Ye=de.isBox3?de.min.z:0;else{let Pn=Math.pow(2,-oe);Fe=Math.floor(Ft.width*Pn),Ge=Math.floor(Ft.height*Pn),N.isDataArrayTexture?ke=Ft.depth:N.isData3DTexture?ke=Math.floor(Ft.depth*Pn):ke=1,Ze=0,$e=0,Ye=0}me!==null?(ut=me.x,Mt=me.y,Nt=me.z):(ut=0,Mt=0,Nt=0);let Tt=Ne.convert(re.format),je=Ne.convert(re.type),Pt;re.isData3DTexture?(H.setTexture3D(re,0),Pt=k.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(H.setTexture2DArray(re,0),Pt=k.TEXTURE_2D_ARRAY):(H.setTexture2D(re,0),Pt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,re.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,re.unpackAlignment);let gt=k.getParameter(k.UNPACK_ROW_LENGTH),wn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Bs=k.getParameter(k.UNPACK_SKIP_PIXELS),Sn=k.getParameter(k.UNPACK_SKIP_ROWS),Dr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ft.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ze),k.pixelStorei(k.UNPACK_SKIP_ROWS,$e),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ye);let Lt=N.isDataArrayTexture||N.isData3DTexture,gn=re.isDataArrayTexture||re.isData3DTexture;if(N.isDepthTexture){let Pn=le.get(N),sn=le.get(re),xn=le.get(Pn.__renderTarget),nl=le.get(sn.__renderTarget);Re.bindFramebuffer(k.READ_FRAMEBUFFER,xn.__webglFramebuffer),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let ss=0;ss<ke;ss++)Lt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.get(N).__webglTexture,oe,Ye+ss),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.get(re).__webglTexture,Ie,Nt+ss)),k.blitFramebuffer(Ze,$e,Fe,Ge,ut,Mt,Fe,Ge,k.DEPTH_BUFFER_BIT,k.NEAREST);Re.bindFramebuffer(k.READ_FRAMEBUFFER,null),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(oe!==0||N.isRenderTargetTexture||le.has(N)){let Pn=le.get(N),sn=le.get(re);Re.bindFramebuffer(k.READ_FRAMEBUFFER,Rm),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,Im);for(let xn=0;xn<ke;xn++)Lt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pn.__webglTexture,oe,Ye+xn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pn.__webglTexture,oe),gn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,Ie,Nt+xn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,Ie),oe!==0?k.blitFramebuffer(Ze,$e,Fe,Ge,ut,Mt,Fe,Ge,k.COLOR_BUFFER_BIT,k.NEAREST):gn?k.copyTexSubImage3D(Pt,Ie,ut,Mt,Nt+xn,Ze,$e,Fe,Ge):k.copyTexSubImage2D(Pt,Ie,ut,Mt,Ze,$e,Fe,Ge);Re.bindFramebuffer(k.READ_FRAMEBUFFER,null),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gn?N.isDataTexture||N.isData3DTexture?k.texSubImage3D(Pt,Ie,ut,Mt,Nt,Fe,Ge,ke,Tt,je,Ft.data):re.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,Ie,ut,Mt,Nt,Fe,Ge,ke,Tt,Ft.data):k.texSubImage3D(Pt,Ie,ut,Mt,Nt,Fe,Ge,ke,Tt,je,Ft):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ie,ut,Mt,Fe,Ge,Tt,je,Ft.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ie,ut,Mt,Ft.width,Ft.height,Tt,Ft.data):k.texSubImage2D(k.TEXTURE_2D,Ie,ut,Mt,Fe,Ge,Tt,je,Ft);k.pixelStorei(k.UNPACK_ROW_LENGTH,gt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Bs),k.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Dr),Ie===0&&re.generateMipmaps&&k.generateMipmap(Pt),Re.unbindTexture()},this.initRenderTarget=function(N){le.get(N).__webglFramebuffer===void 0&&H.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?H.setTextureCube(N,0):N.isData3DTexture?H.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?H.setTexture2DArray(N,0):H.setTexture2D(N,0),Re.unbindTexture()},this.resetState=function(){E=0,T=0,M=null,Re.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var kd=`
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
`;function Vd(s,e,t){let n=t?1024:2048,i=new Xt(n,n/4,{depthBuffer:!1,generateMipmaps:!0,minFilter:un});e.u.movingMap.value=i.texture;let r=new vn;r.background=new Ce(0);let o=new Ri(-8,8,2,-2,0,3);o.position.set(.84,3,.16),o.rotation.x=-Math.PI/2;let a=new Qe({side:St,depthWrite:!1,depthTest:!1,blending:Ua,blendEquation:Na,blendSrc:vo,blendDst:vo,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`void main(){
      gl_FragColor=vec4(1.-gl_FragCoord.z,gl_FragCoord.z,1.,1.);
    }`}),c=[];for(let[u,d]of e.groups)if(/^(fridge|freezer|drawer:.+|lift|pillow:.+|kettlebell:.+|loose:(broom|extinguisher|plush)|ball|chair|bathDoor|closet[LR]|shower)$/.test(u))for(let f of d.children){if(!f.isMesh||f.userData.flag!=="opaque")continue;let m=new He(f.geometry,a);m.matrixAutoUpdate=!1,r.add(m),c.push({group:d,source:f,proxy:m,version:-1})}let l=-1,h=new Ue;return u=>{if(t&&u-l<1/35)return;let d=!1;for(let m of c){let{group:x,source:g,proxy:p}=m;x.updateMatrix(),g.updateMatrix(),h.multiplyMatrices(x.matrix,g.matrix);let _=g.geometry.attributes.position.version;m.version===_&&h.elements.every((v,y)=>Math.abs(v-p.matrix.elements[y])<5e-4)||(m.version=_,p.matrix.copy(h),p.matrixWorldNeedsUpdate=!0,d=!0)}if(!d)return;let f=s.getRenderTarget();s.setRenderTarget(i),s.render(r,o),s.setRenderTarget(f),l=u}}var Gd=`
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
`;function Hd(s,e,t){let n=new Je,i=new Float32Array((t?1300:2800)*3),r=7;function o(){return r=r*16807%2147483647,r/2147483647}for(let l=0;l<i.length;l+=3)i[l]=(l%2?-6.21:4.03)+3.78*o(),i[l+1]=2.55*o(),i[l+2]=2.82*o()-1.21;n.setAttribute("position",new Ve(i,3));let a=new Qe({transparent:!0,depthWrite:!1,blending:Pi,uniforms:{time:e.time,day:e.day,dusk:e.dusk,solar:e.solar,blinds:e.blinds,projector:e.projector,air:e.air},vertexShader:`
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
      }`}),c=new cn(n,a);return s.add(c),l=>{c.visible=(l<-1.9||l>3.1)&&e.day.value+e.dusk.value+e.projector.value>.05}}var uy=`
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
}`,hy=`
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
${kd}
${Gd}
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
}`;function Wd(s){let e=r=>({value:r}),t={floodMap:null,floodGrid:new Ke,submerged:0,roomImage:null,capture:0,bounds:new Ke,origin:new P,ceilingMap:s.get("overhead"),lampMap:s.get("task"),coreMap:s.get("interior"),tintMap:s.get("bleed"),skyMap:s.get("sky"),solar:new ze(1,.5),tvLight:new Ce(0),movingMap:null,film:null,projector:0,breeze:new P,time:0,day:1,dusk:0,air:1,fire:0,fridge:0,monitors:1,hue:new ze(1,1),candles:[new Ke,new Ke],switches:new Ke(1,1,1,0),lamps:new Ke(1,1,1,1),extra:new P(1,1,1),blinds:new Ke(.46,1,.18,.21),cloud:new ze(.92,1),sunlight:s.get("sun.jpg"),shadows:s.get("shade.jpg")},n=Object.fromEntries(Object.entries(t).map(([r,o])=>[r,e(o)]));function i(r,o,a){let c=a==="glass",l={"burgundy.webp":.0013,"corduroy.webp":.0021,"oak.webp":.0015,"walnut.webp":.0013,"duvet.webp":.0023,"olive.webp":.0018,"rattan.webp":.0015,"brick.webp":.002,"tile.webp":8e-4,"art-kilim_rug.webp":.0013}[o]||0,h=o?{TEXTURED:1}:{};o==="sticker_linen.webp"&&(h.SHADE=1),(["duvet.webp","corduroy.webp","burgundy.webp","olive.webp","heather.webp"].includes(o)||o.endsWith("_flannel.webp"))&&(h.TEXTILE=1);let u=new Qe({vertexShader:uy,fragmentShader:hy,side:St,transparent:c,depthWrite:!c,defines:h,uniforms:{...n,relief:e(l),surface:e(s.get(o)),alpha:e(c?.21:1),outside:e(+(r==="outside")),glow:e(0)}});return c&&(u.forceSinglePass=!0),u}return{u:n,paint:i}}var qd=s=>"./assets/"+s+"?v=18";async function Yd(s){let e=await fetch(qd(s));if(!e.ok)throw new Error(s+" "+e.status);return e}async function Xd(s){let e=await Yd(s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function jd(s,e){let t=new Map,n=new Map,i=new Map,r=new gs,o=Xd("flat.bin"),a=Xd("bounce.bin"),[c,l]=await Promise.all(["flat.json","survey.json"].map(async v=>(await Yd(v)).json())),h=new Set(["sun.jpg","shade.jpg",...c.batches.map(v=>v[2]).filter(Boolean)]),u=Promise.all([...h].map(async v=>{let y=await r.loadAsync(qd(v));v.endsWith(".jpg")?y.flipY=!1:(y.colorSpace=xt,y.wrapS=y.wrapT=Jn,y.anisotropy=4),t.set(v,y),e(.12+.52*t.size/h.size)})),[d,f]=await Promise.all([o,a,u]),m=4260*32*4;if(f.byteLength!==5*m)throw new Error("Bad light volume");for(let[v,y]of["overhead","task","interior","sky","bleed"].entries()){let w=new or(new Uint8Array(f,v*m,m),142,30,32);w.format=hn,w.minFilter=w.magFilter=Ct,w.needsUpdate=!0,t.set(y,w)}e(.7);let{u:x,paint:g}=Wd(t),p=0;function _(v,y,w=1){let b=new v(y*w),S=new Uint8Array(b.buffer),E=w*v.BYTES_PER_ELEMENT,T=new Uint8Array(d,p,S.length);p+=S.length;let M=0;for(let R=0;R<E;R++)for(let C=R;C<S.length;C+=E)S[C]=T[M++];for(let R=w;R<b.length;R++)b[R]+=b[R-w];return b}for(let[v,y,w,b,S,E,T,M]of c.batches){let R=new Je,C=_(Uint16Array,S,3),O=new Float32Array(3*S);for(let B=0;B<O.length;B++)O[B]=T[B%3]+M[B%3]*C[B]/65535;R.setAttribute("position",new Ve(O,3)),R.setAttribute("normal",new Ve(_(Int8Array,S,3),3,!0));let G=_(Uint16Array,S,2);R.setAttribute("uv",new Kr(G,2)),R.setAttribute("island",new Ve(_(Uint16Array,S,2),2,!0));let W=new ei(_(Uint8Array,S,12),12);["paint","finish","transport","visibility"].forEach((B,V)=>{R.setAttribute(B,new ti(W,3,V*3,!0))}),R.setIndex(new Ve(_(S<65536?Uint16Array:Uint32Array,E),1)),R.computeBoundingSphere();let L=new He(R,g(v,w,b));L.name=y,L.userData={file:w,flag:b,zone:v};let q=y?n:i,D=y||v;if(!q.has(D)){let B=new Dt;B.name=D,q.set(D,B),s.add(B)}q.get(D).add(L)}if(p!==d.byteLength)throw new Error("Mismatched geometry index");for(let[v,y]of n){c.pivots[v]?y.position.fromArray(c.pivots[v]):new Xe().setFromObject(y).getCenter(y.position);for(let w of y.children)w.position.copy(y.position).negate();y.userData.origin=y.position.clone()}return s.updateMatrixWorld(),{groups:n,rooms:i,u:x,survey:l}}function Zd(s,e,t,n,i){let r=()=>new lr(i?96:192,{generateMipmaps:!0,minFilter:un,magFilter:Ct}),o=r(),a=r(),c=new cr(.055,44,a);c.coordinateSystem=s.coordinateSystem,c.updateCoordinateSystem();for(let g of c.children)g.userData.reflection=!0;let l=[[-6.16,-3.5,-1.34,1.6,-4.8,1.38,.2],[-3.5,-.8,-1.33,1.52,-2.11,1.38,.06],[-.72,1.41,-1.2,.25,.14,1.36,-.26],[-.82,1.48,.28,1.26,.68,1.41,.87],[1.48,4,-1.35,1.26,2.55,1.48,.27],[4,7.8,-.93,1.63,6.25,1.46,.05]],h=0,u="",d="",f=null,m=!1,x=-1;return(g,p)=>{let{x:_,z:v}=t.position,y=_<-3.5?0:_<-.79?1:_<1.48?v<.28?2:3:_<4?4:5,w=l[y],b=[y,Math.round(8*n.day.value),Math.round(8*n.dusk.value),...Object.values(p.lights),...Object.values(p.lamps),p.monitors,p.hues.L,p.hues.R,...p.candles.list.map(E=>E.on),p.screens.getMode(),p.projector,...p.drawers,p.lift,p.fridge,p.freezer,p.shower,p.bathDoor,p.closetL,p.closetR,...Object.values(p.blinds)].join("/");if(d!==b&&(h=0,d=b,x=g,(!p.anyLight()||f!==w)&&(n.capture.value=0)),!h){if(u===b){n.capture.value=1;return}if(g-x<(m?.29:.09))return;f=w,c.position.set(...f.slice(4)),c.updateMatrixWorld(!0)}let S=n.capture.value;n.capture.value=0,a.texture.generateMipmaps=h===5,s.setRenderTarget(a,h),s.render(e,c.children[h]),s.setRenderTarget(null),n.capture.value=S,++h===6&&([o,a]=[a,o],n.roomImage.value=o.texture,n.capture.value=1,n.origin.value.copy(c.position),n.bounds.value.set(...f.slice(0,4)),h=0,m=!0,u=d)}}var fy=[["x",-.8,-1.41,.29],["x",1.51,-1.32,.29],["z",.28,-.73,-.6],["z",.28,.04,1.46],["x",4,-1.42,.42],["x",4,1.22,1.7],["x",4.6,-1,.42],["z",.4,4.06,4.53]],dy=[[-6.16,-.96,-.32,1.12],[-6.16,.53,1.23,.85],[7.81,-1.04,-.34,.85],[7.81,.44,1.14,.85]].map(([s,e,t,n])=>new Xe(new P(s-.12,n-.05,e-.05),new P(s+.12,2.53,t+.05)));function py(s,e,t){let{min:n,max:i}=s;for(let[r,o,a,c]of fy){let l=o-e[r];if(Math.abs(l)<t||(l>0?n[r]<=o:i[r]>=o))continue;let h=l/(n[r]-e[r]),u=l/(i[r]-e[r]),d=r==="x"?"z":"x",f=e[d],m=n[d]-f,x=i[d]-f;if(f+Math.min(m*h,m*u)<=a||f+Math.max(x*h,x*u)>=c)continue;let g=n.y-e.y,p=i.y-e.y;if(e.y+Math.min(g*h,g*u)>.01&&e.y+Math.max(p*h,p*u)<2.805)return!0}return!1}function my(s){let{index:e,attributes:{position:t}}=s,n=e.count>9e4?3750:e.count,i=[],r=e.array,o=t.array;for(let a=0;a<e.count;a+=n){let c=Math.min(n,e.count-a),l=new Xe,{min:h,max:u}=l;for(let d=a;d<a+c;d++){let f=r[d]*3,m=o[f],x=o[f+1],g=o[f+2];h.x=Math.min(m,h.x),h.y=Math.min(x,h.y),h.z=Math.min(g,h.z),u.x=Math.max(m,u.x),u.y=Math.max(x,u.y),u.z=Math.max(g,u.z)}i.push({start:a,count:c,box:l.expandByScalar(.05)})}return i}function Kd(s,e,t){let n=new ni,i=new Ue,r=[];for(let[d,f]of t.rooms)if(d!=="shell")for(let m of f.children){let x=m.geometry;if(!x?.index||x.groups.length||m.material.transparent||Array.isArray(m.material)||x.attributes.position.isInterleavedBufferAttribute||x.attributes.position.itemSize!==3)continue;let g=my(x),p=()=>({ranges:g.map(()=>({start:0,count:0,materialIndex:0})),groups:[]});r.push({mesh:m,zone:d,parts:g,main:p(),nested:p(),all:x.groups,material:[m.material]})}let o=[];for(let[d,f]of t.groups)d.startsWith("mirror:")&&o.push({mesh:f,box:new Xe().setFromObject(f).expandByScalar(.04)});let a=[],c=[];function l(){for(let d of a)d.visible=!0;for(let d of c)d.mesh.material=d.material[0],d.mesh.geometry.groups=d.all;a.length=c.length=0}let h=s.onBeforeRender,u=s.onAfterRender;s.onBeforeRender=function(d,f,m,x){l(),h.call(this,d,f,m,x);let g=m===e,p=m.userData.reflection===!0;if(!g&&!p||f.overrideMaterial)return;let _=m.position,v=m.projectionMatrix;n.setFromProjectionMatrix(i.multiplyMatrices(v,m.matrixWorldInverse),d.coordinateSystem);let y=g?.035+e.near*Math.hypot(1,1/v.elements[0],1/v.elements[5]):0,w=g?S=>n.intersectsBox(S)&&!py(S,_,y):S=>n.intersectsBox(S),b=!g||_.x<-6.15+y||_.x>7.8-y||_.y<y||_.y>2.81-y||_.z<-1.35||_.z>1.63||dy.some(w);if(g)for(let S of o)S.mesh.visible&&!w(S.box)&&(S.mesh.visible=!1,a.push(S.mesh));for(let S of r){let{mesh:E,zone:T,parts:M}=S;if(!E.visible)continue;let{ranges:R,groups:C}=g?S.main:S.nested;if(C.length=0,T!=="outside"||b){let O=null;for(let G of M)w(G.box)&&((!O||G.start-O.start-O.count>3750)&&(O=R[C.length],O.start=G.start,O.count=0,C.push(O)),O.count=G.start+G.count-O.start)}C.length?(C.length>1||C[0].count!==E.geometry.index.count)&&(E.geometry.groups=C,E.material=S.material,c.push(S)):(E.visible=!1,a.push(E))}},s.onAfterRender=function(d,f,m){l(),u.call(this,d,f,m)}}var $d=.0025000000000000005,As=1/60,{max:fn,min:dn,abs:Tu,round:Ni,floor:Au,sqrt:gy}=Math;function xy(s,e){if(s<-6.155||s>7.804)return 3;if(s<-.85){let t=dn(1,fn(0,(s+2.22)/.84)),n=s<-4.69?-1.343:s<-3.5?-.92:-1.333;return e<n||e>1.604-.342*t*t*(3-2*t)?3:s<-5.81&&e>-.28&&e<.6?.685:s>=-3.5&&e<-.68?s<-2.86?1.84:s>=-2.55&&s<-1.8?.965:.94:s>-1.47&&e<.34?.94:0}return s<1.54?e>1.262?3:e>.31?0:e>.24?s>-.58&&s<.01?.0165:3:e<-1.2||s<-.71||s>1.41?3:s>=.677?.4805:s>-.074&&s<.61&&e<-.68?.843:s>-.51&&s<-.09&&e<-.46?e<-.94?.84:.44:.004:s<3.96?e>1.262||e<-1.349?3:s<1.93&&e>-.71&&e<.32?.99:0:s<4.04?e>.44&&e<1.2?.008:3:e>1.628||e<(s<4.65?.44:s<7.56?-.918:-1.12)?3:s<4.61&&e>1.24?.54:s>4.66&&s<5.1&&e>1.36?.465:s>5.17&&s<5.67&&e>1.18?.58:0}function Jd(){let s=()=>new Float32Array(19596),e=s(),t=s(),n=s(),i=s(),r=s(),o=s(),a=s(),c=[],l=[],h=[],u=[],d=Ni((.25- -1.45)/.05);for(let O=0,G=0;O<69;O++)for(let W=0;W<284;W++,G++)if(e[G]=xy(-6.25+W*.05,-1.45+O*.05),e[G]!==3&&(c.push(G),e[G-1]<3&&l.push(G-1),e[G-284]<3)){let L=-6.25+W*.05;(O===d+1&&L>-.58&&L<.01?u:h).push(G-284)}let f=Uint16Array.from(c),m=Uint16Array.from(l),x=Uint16Array.from(h),g=Uint16Array.from(u),p=s(),_=0,v=!1,y=!1;function w(){_=0,v=y=!1,t.set(e);for(let O of[n,i,o,a,r,p])O.fill(0)}w();function b(O,G,W){if(!(W>0))return;let L=Ni((O- -6.25)/.05),q=Ni((G- -1.45)/.05);if(L<0||q<0||L>=284||q>=69)return;let D=q*284+L;if(e[D]===3)return;let B=0;for(let V=0;V<2;V++)for(let K=-4;K<=4;K++)for(let ee=-4;ee<=4;ee++){let j=17-ee*ee-K*K,Z=D+K*284+ee;j<=0||!(e[Z]<=e[D]+.002)||(V?p[Z]+=W*j/($d*B):B+=j)}v=y=!0}function S(O,G,W){let L=Ni((O- -6.25)/.05),q=Ni((G- -1.45)/.05);if(!v||!(W>0)||L<0||q<0||L>=284||q>=69)return 0;let D=e[q*284+L],B=0;for(let V=0;V<2;V++)for(let K=-3;K<=3;K++)for(let ee=-3;ee<=3;ee++){let j=(q+K)*284+L+ee;if(ee*ee+K*K>9||!(e[j]<3))continue;let Z=t[j]-fn(D,e[j]);Z<=0||(V?t[j]-=Z*dn(1,W/B):B+=Z*$d)}return dn(B,W)}function E(O,G,W){for(let L=0;L<O.length;L++){let q=O[L],D=q+G,B=t[q],V=t[D],K=fn(e[q],e[D]),ee=fn(B,V)-K;if(ee<=0){W[q]=0;continue}let j=B-V,Z=W[q]*.993+9.81*As/.05*dn(.25,ee)*j;Z=dn(fn(0,B-K)*.74,fn(-fn(0,V-K)*.74,Z)),W[q]=Z;let ce=As/.05*Z;r[q]-=ce,r[D]+=ce}}function T(O){let G=dn(1,Tu(O)/1.52);for(let W=0;W<g.length;W++){let L=g[W],q=L+284,D=t[L]-t[q],B=fn(t[L],t[q])-e[L],V=dn(B,.022+.018*B+.12*fn(0,B-1.6)),K=Math.sign(D)*dn(Tu(D)*.74,.74*V*gy(19.62*Tu(D))),ee=a[L]*.993+9.81*As/.05*dn(.25,B)*D,j=K+(ee-K)*G,Z=dn(.74*(t[L]-e[L]),fn(-.74*(t[q]-e[q]),j));a[L]=Z,r[L]-=Z*As/.05,r[q]+=Z*As/.05}}function M(O,G=0){if(!v)return;_+=3*dn(O,.25);let W=Au(_/As);if(W){_-=W*As;for(let L=0;L<W;L++){E(m,1,o),E(x,284,a),T(G);for(let q=0;q<f.length;q++){let D=f[q],B=y?p[D]/W:0;t[D]=dn(2.65,fn(e[D],t[D]+r[D]+B)),r[D]=0}}y&&(p.fill(0),y=!1);for(let L=0;L<f.length;L++){let q=f[L],D=t[q]-e[q],B=D>0?.5/fn(.005,D):0;n[q]=(o[q]+o[q-1])*B,i[q]=(a[q]+a[q-284])*B}}}function R(O,G,W){let L=(O- -6.25)/.05,q=(G- -1.45)/.05,D=Au(L),B=Au(q),V=0,K=0,ee=0,j=0,Z=0;if(v&&D>=0&&B>=0&&D<283&&B<68)for(let ce=0;ce<2;ce++)for(let $=0;$<2;$++){let J=(B+ce)*284+D+$;if(t[J]<=e[J])continue;let se=($?L-D:1-L+D)*(ce?q-B:1-q+B);V+=se,K+=t[J]*se,Z+=(t[J]-e[J])*se,ee+=n[J]*se,j+=i[J]*se}return W.level=V?K/V:0,W.depth=V?Z/V:0,W.vx=V?ee/V:0,W.vz=V?j/V:0,W}function C(O,G,W){if(!v)return;let L=(O- -6.25)/.05,q=(G- -1.45)/.05;for(let D=fn(0,Ni(q)-3);D<=dn(67,Ni(q)+3);D++)for(let B=fn(0,Ni(L)-3);B<=dn(282,Ni(L)+3);B++){let V=D*284+B,K=dn(.25,t[V]-e[V]);if(K<=0)continue;let ee=B-L,j=D-q,Z=K*W*fn(0,1-(ee*ee+j*j)/9);e[V+1]<3&&(o[V]+=Z*(ee+.5)),e[V+284]<3&&(a[V]+=Z*(j+.5))}}return{nx:284,nz:69,step:.05,x0:-6.25,z0:-1.45,bed:e,level:t,vx:n,vz:i,add:b,remove:S,update:M,reset:w,sample:R,disturb:C,get wet(){return v}}}var Fi=class s extends He{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new wt;let n=this,i=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Jt,u=new P,d=new P,f=new P,m=new Ue,x=new P(0,0,-1),g=new Ke,p=new P,_=new P,v=new Ke,y=new Ue,w=this.camera,b=new Xt(r,o,{samples:l,type:jn}),S=new Qe({name:c.name!==void 0?c.name:"unspecified",uniforms:yr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=b.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(E,T,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),_.subVectors(d,x),_.reflect(u).negate(),_.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(u),w.lookAt(_),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=w.projectionMatrix;v.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],v.z=-1,v.w=(1+C.elements[10])/C.elements[14],g.multiplyScalar(2/g.dot(v)),C.elements[2]=g.x,C.elements[6]=g.y,C.elements[10]=g.z+1-a,C.elements[14]=g.w,n.visible=!1;let O=E.getRenderTarget(),G=E.xr.enabled,W=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(b),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(T,w),E.xr.enabled=G,E.shadowMap.autoUpdate=W,E.setRenderTarget(O);let L=M.viewport;L!==void 0&&E.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};Fi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var vy=`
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
`,yy=`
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
`;function Qd(s,e,t,n,i,r){let{nx:o,nz:a,step:c,x0:l,z0:h,bed:u,level:d,vx:f,vz:m}=t,x=new Vt(c*(o-1),c*(a-1),o-1,a-1);x.rotateX(-Math.PI/2).translate(l+c*(o-1)/2,0,h+c*(a-1)/2),x.setAttribute("depth",new Ve(new Float32Array(o*a),1)),x.setAttribute("current",new Ve(new Float32Array(o*a*2),2));let{position:g,normal:p,depth:_,current:v}=x.attributes,y=Math.round((.25-h)/c)*o;for(let B=0;B<o;B++){let V=g.getX(B);V<-.62||V>.04||(g.setZ(y+B,.261),g.setZ(y+o+B,.281))}for(let B of[g,p,_,v])B.setUsage(_t);x.computeBoundingSphere(),x.boundingSphere.radius+=2.75;let w=new Yi(new Float32Array(o*a),o,a,xr,Mn);n.floodMap.value=w,n.floodGrid.value.set(l,h,1/c,0);let b=new Fi(new Vt(1,1),{textureWidth:r?336:688,textureHeight:r?452:432,multisample:0,clipBias:2e-4});b.rotation.x=-Math.PI/2,b.camera.userData.reflection=!0;let S={clock:n.time,light:{value:1},hasScene:{value:0},backgroundImage:{value:null},planar:{value:0},projection:{value:new Ue},reflectionMap:{value:b.getRenderTarget().texture}},E=new Qe({uniforms:S,vertexShader:vy,fragmentShader:yy,side:St,transparent:!0,depthWrite:!1});E.forceSinglePass=!0;let T=new He(x,E);T.renderOrder=-3,T.visible=!1,s.add(T);let M=-100,R=0,C=!1,O=0,G=[-1,1,-o,o],W=new Ue,L={};T.onBeforeRender=(B,V,K)=>{if(S.planar.value=S.hasScene.value=0,!(K!==e||B.getRenderTarget())){if(R>.003&&Math.abs(R-K.position.y)>.035){let ee=R>K.position.y?Math.PI/2:-Math.PI/2,j=n.time.value;(b.rotation.x!==ee||j-M>(r?.091:.041)||Math.abs(R-b.position.y)>.055)&&(M=j,T.visible=!1,b.rotation.x=ee,b.position.y=R,b.updateMatrixWorld(),b.onBeforeRender(B,V,K),T.visible=!0,W.copy(b.matrixWorld).invert(),S.projection.value.multiplyMatrices(b.material.uniforms.textureMatrix.value,W)),S.planar.value=1}i(B,K,S)}};let q=_y(s);function D(B,V,K){if(S.light.value=K,T.visible=t.wet,n.floodGrid.value.w=+t.wet,!t.wet)return M=-100,n.submerged.value=0,R=0,C=!1,O=0,q.reset(),0;let ee=e.position;t.sample(ee.x,ee.z,L),R=L.level,(C?ee.y>R+.012:ee.y<R-.012)&&(C=!C),O=et.damp(O,+C,14,B),Math.abs(O-+C)<.002&&(O=+C),n.submerged.value=O,q.update(B,V,ee,R,O,K);let j=w.image.data;for(let Z=0;Z<d.length;Z++){let ce=d[Z],$=ce-u[Z];if($<1e-5&&(ce=0,u[Z]>.005))for(let J=0;J<4;J++){let se=Z+G[J];if(d[se]>u[se]+1e-5){ce=d[se],$=ce-u[se];break}}j[Z]=ce,g.array[Z*3+1]=ce+.0019,_.array[Z]=$,v.array[2*Z]=f[Z],v.array[2*Z+1]=m[Z]}for(let Z=0;Z<j.length;Z++){let ce=j[Z];p.array[3*Z]=((j[Z-1]||ce)-(j[Z+1]||ce))/(2*c),p.array[3*Z+2]=((j[Z-o]||ce)-(j[Z+o]||ce))/(2*c)}return w.needsUpdate=g.needsUpdate=p.needsUpdate=_.needsUpdate=v.needsUpdate=!0,O}return D}function _y(s){let t=new Float32Array(1680),n=new Je,i=new Ve(t,3);n.setAttribute("position",i);let r=new Qe({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
      }`}),o=new cn(n,r);return o.frustumCulled=!1,o.visible=!1,s.add(o),{reset(){o.visible=!1},update(a,c,l,h,u,d){if(o.visible=u>0,!!o.visible){r.uniforms.strength.value=u*Math.sqrt(d);for(let f=0;f<560;f++){let m=f*2.39996,x=3.1*Math.sqrt(f*.7864%1),g=l.x+x*Math.sin(m)+.026*Math.sin(f+2*c),p=l.z+x*Math.cos(m),_=h-((f*.763-c*(.18+.09*Math.sin(m)))%3+3)%3;i.setXYZ(f,g,_,p)}i.needsUpdate=!0}}}}function tp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Je,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=ep(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function ep(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ve(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Eu(s,e){if(e===nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vr||e===To){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===vr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var{sin:Fn,cos:Es,atan2:np,hypot:ip,exp:by,max:Ru,PI:Ro}=Math,{damp:sp,clamp:rp}=et,Cu=P;function My(){let i=[];function r(f,m,x,g,p,_,v,y=0,w=0,b=0,S=null,E=12){let T=new Ti(1,E,E/2),M=T.attributes.position,R=new Ce(f),C=new Ve(new Float32Array(M.count*3),3);for(let O=0;O<M.count;O++){let G=M.getX(O),W=M.getY(O),L=M.getZ(O),q=.86+.14*W;C.setXYZ(O,R.r*q,R.g*q,R.b*q),S&&M.setXYZ(O,...S(G,W,L))}S&&T.computeVertexNormals(),T.setAttribute("color",C),T.scale(p,_,v).rotateX(y).rotateY(w).rotateZ(b).translate(m,x,g),i.push(T)}function o(){let f=tp(i);return i.length=0,f.scale(.001,.001,.001)}r(16766242,0,2,-8,49,41,69,0,0,0,(f,m,x)=>{let g=Ru(0,-x)**5;return[f*(1-.31*g),m*(1-.24*g)+g*.86,x-.09*g]},28);for(let f of[-1,1]){r(16756490,40*f,8,-15,11,19,35,.22,-.16*f),r(16768829,42*f,10,-14,11,18,34,.22,-.16*f,0,null,20);for(let m=0;m<3;m++)r(16767518,48*f,4+5*m,-19-m*4,5,5,19,.12+.1*m,-.11*f)}let a=o();r(16766242,0,26,1,40,39,39,0,0,0,(f,m,x)=>[f*(1-.07*m),m,x],28);for(let f of[-1,1])r(16753451,27*f,18,27,8,4,2,0,f*.76),r(2233895,21*f,32,33,5,6.4,3,0,f*.61,0,null,16),r(16775659,21*f-1,34,36,1.5,1.6,1.3);r(16736531,0,20,43,23,6.8,16,0,0,0,(f,m,x)=>[f,m+.42*f*f+.21*x*x,x],20);for(let f of[-1,1])r(11419153,f*6,26,46,1.4,.8,1.9);r(9384477,0,16.7,43,21,1.9,15);let c=o();r(16741396,0,13,43,20,4.3,14,-.04,0,0,null,18);let l=o();r(1848926,1,59,-1,31,6,32,.08,0,.17),r(16776435,0,65,-2,32,10,32,.08,0,.17),r(1451843,0,58,28,24,2.1,12,.09,0,.17),r(16756490,0,63,29,4.5,4.5,2);let h=o();for(let f of[-1,1])r(2233895,22*f,32,35,19,14,4,0,.53*f),r(2504009,23*f,32,38,15,11,3,0,.53*f),r(7577005,21*f,36,41,9,1.5,1,0,.52*f,.28),r(2233895,39*f,34,9,2.3,2.4,23,.12,-.04*f);r(2233895,0,34,42,10,2.1,2.3);let u=o();for(let f=0;f<6;f++)r(16776693,28+8*Es(f*Ro/3),51+8*Fn(f*Ro/3),16,6,6,4,0,.77);r(16736531,30,53,20,5,5,4);let d=o();return{body:a,head:c,bill:l,hat:h,shades:u,flower:d}}var wr=[1,.71,.64,.93,.8,1,.77],wy=[[-1.78,.14,.055,-.87],[.35,-.32,.055,-.43],[-2.21,.36,.105,.48],[-.29,.77,.125,-1.7],[-3.71,.19,.15,1.1],[2.15,.65,.17,-1.4],[5.1,.43,.19,-1.2]];function op(s,e,t,n=[]){let i=[],r=new Ut({vertexColors:!0,roughness:.29}),o=Object.values(My()).map(L=>{let q=new yn(L,r,wr.length);return q.count=0,q.frustumCulled=!1,q.visible=!1,q.instanceMatrix.setUsage(_t),s.add(q),q}),[a,c,l,h,u,d]=o,f=[h,null,d,u,null,h,u],m=new pt,x=new pt,g=new pt;m.add(x),x.add(g),x.position.set(0,.032,.023);let p={},_={},v=new Cu,y=new rt,w=new Set,b=s.getObjectByName("bathDoor"),S=0;function E(L,q,D,B){if(e.sample(L,D,_),_.depth<.025||Math.abs(_.level-q)>.14)return!1;for(let V of n)if(V.max.y>q-.02&&V.min.y<q+.11&&L>V.min.x-B&&L<V.max.x+B&&D>V.min.z-B&&D<V.max.z+B)return!1;return!0}function T(L){for(let q of wy){if(w.has(q))continue;let[D,B,V,K]=q;if(e.sample(D,B,p),!(p.depth<V||!E(D,p.level,B,.075))){w.add(q),i.push({p:new Cu(D,p.level-.073,B),v:new Cu(0,.9,0),yaw:K,heading:K,turn:L+1.1,splash:L,quack:0}),S=L+1.4,e.disturb(D,B,.13);break}}}function M(L,q,D,B){let{p:V,v:K}=L,ee=.083*wr[q];e.sample(V.x,V.z,p),D>=L.turn&&(L.heading+=1.72*Fn(D*2.3+q*7),L.turn=D+1.9+.8*Es(q+D)),L.answer&&D>=L.answer&&(L.answer=0,O(L,.84));let j=.081+.033*Fn(D*6+q)+.17*L.quack,Z=Fn(L.heading)*j+rp(p.vx,-.48,.48),ce=Es(L.heading)*j+rp(p.vz,-.48,.48);for(let se of i){if(L===se)continue;let ue=V.x-se.p.x,ge=V.z-se.p.z,fe=Ru(.001,ip(ue,ge));fe<.23&&(Z+=ue/fe*(.23-fe)*1.9,ce+=ge/fe*(.23-fe)*1.9)}K.x=sp(K.x,Z,3,B),K.z=sp(K.z,ce,3,B);let $=p.level,J=($-V.y)*135-13*K.y;if(K.y+=J*B,V.y+=K.y*B,E(V.x+K.x*B,$,V.z,ee)?V.x+=K.x*B:(K.x*=-.65,L.heading=-L.heading),E(V.x,$,V.z+K.z*B,ee)?V.z+=K.z*B:(K.z*=-.65,L.heading=Ro-L.heading),b&&$<2.1){let se=Es(b.rotation.y),ue=Fn(b.rotation.y),ge=V.x-b.position.x,fe=V.z-b.position.z,pe=se*ge-ue*fe,_e=ue*ge+se*fe-.019,Ee=ee+.029-Math.abs(_e);if(pe>-ee&&pe<.572+ee&&Ee>0){let k=_e<0?-1:1;V.x+=ue*Ee*k,V.z+=se*Ee*k,L.heading=b.rotation.y+(k>0?0:Ro)}}if(ip(K.x,K.z)>.016){let se=np(K.x,K.z)-L.yaw;L.yaw+=np(Fn(se),Es(se))*(1-by(-4*B))}D>L.splash&&(e.disturb(V.x-ee*.7*Fn(L.yaw),V.z-ee*.7*Es(L.yaw),.035),L.splash=D+.32),L.quack=Ru(0,L.quack-B*1.85)}function R(L,q){if(e.wet){i.length<wr.length&&L>=S&&T(L);for(let D of o)D.count=0;for(let[D,B]of i.entries()){M(B,D,L,q);let V=L*3.7+D*1.7,K=B.quack*Fn(B.quack*Ro*4);m.position.copy(B.p),m.position.y+=.004*Fn(V),m.scale.setScalar(wr[D]),m.rotation.set(-B.v.y*.25+.062*Fn(V*.9),B.yaw,.09*Fn(V)+.26*K,"YXZ"),x.rotation.set(-.24*K,.29*Fn(V*.62),.08*Es(V*.74)),g.position.y=-.012*Math.abs(K),m.updateMatrixWorld(),a.setMatrixAt(a.count++,m.matrixWorld),c.setMatrixAt(c.count++,x.matrixWorld),l.setMatrixAt(l.count++,g.matrixWorld);let ee=f[D];ee&&ee.setMatrixAt(ee.count++,x.matrixWorld)}for(let D of o)D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0)}}function C(L,q){let D=-1;for(let[B,V]of i.entries()){if(y.center.copy(V.p),y.center.y+=.034*wr[B],y.radius=.082*wr[B],!L.intersectSphere(y,v))continue;let K=v.distanceTo(L.origin);K<q&&(D=B,q=K)}return D}function O(L,q){L.quack=1,L.v.y=1.29*q,L.heading+=.74,e.disturb(L.p.x,L.p.z,.32*q),t("duck",L.p)}function G(L,q){let D=i[L];if(!D)return;O(D,1),D.answer=0;let B=.31;for(let V of i)V===D||V.p.distanceTo(D.p)>2.7||(V.answer=q+B,B+=.23)}function W(){i.length=0,w.clear(),S=0;for(let L of o)L.visible=!1,L.count=0}return{update:R,reset:W,pick:C,activate:G}}var Rn={kitchen:{x:-1.15,z:.07,drain:[-1.15,.754,.07],outlet:[-1.124,1.074,.063],sections:[[.743,.213,.203,0],[.918,.213,.203,0],[.94,.22,.21,0]],flow:27e-5,speed:8,radius:.016,spacing:.009},bath:{x:.267,z:-.9,drain:[.267,.71,-.9],outlet:[.267,.912,-.907],sections:[[.702,.022,.022,1],[.706,.076,.054,.86],[.717,.155,.098,.53],[.729,.19,.121,.53],[.75,.218,.135,.53],[.782,.234,.146,.53],[.83,.246,.157,.53],[.839,.25,.162,.53],[.843,.26,.169,.38]],flow:18e-5,speed:7,radius:.014,spacing:.0085},tub:{x:1.0435,z:-.476,drain:[1.05,.1595,-1.013],outlet:[1.05,.573,-1.003],sections:[[.1525,.2925,.6305,0],[.4805,.2925,.6305,0]],flow:45e-5,speed:22,radius:.022,spacing:.014}},{min:ui,max:Sr,sqrt:Sy,abs:ap,exp:cp,PI:lp}=Math,On=1/120,up=9.81;function Ty(s,e,t){let n=0,i=s[0][0];for(let[r,o,a,c]of s){let l=c?((e/o)**(2/c)+(t/a)**(2/c))**(c/2):Sr(e/o,t/a);if(l<=1)return n?i+(r-i)*(n-1)/(n-l||1):r;n=l,i=r}return i}function hp(s){let e=Rn[s],{x:t,z:n,sections:i,spacing:r}=e,[o,a,c]=i.at(-1),l=i[0][0],h=2*Math.ceil(a/r)+1,u=2*Math.ceil(c/r)+1,d=h*u,f=2*a/(h-1),m=2*c/(u-1),x=new Float32Array(d),g=new Float32Array(d),p=new Float32Array(d),_=t-a,v=n-c;for(let L=0;L<u;L++)for(let q=0;q<h;q++)x[q+L*h]=Ty(i,ap(q*f-a),ap(L*m-c));let y=[0],w=[l],b=0;for(let L=0;L<i.length;L++){let[q,D,B,V]=i[L],K=4;if(V){K=0;let j=D,Z=0;for(let ce=1;ce<=12;ce++){let $=ce*lp/24,J=D*Math.cos($)**V,se=B*Math.sin($)**V;K+=2*(j-J)*(Z+se)/(D*B),j=J,Z=se}}let ee=K*D*B;L&&(y.push(y[L-1]+(b+ee)*.5*(q-w[L-1])),w.push(q)),b=ee}let S=y.at(-1),E={kind:s,nx:h,nz:u,ground:x,h:g,dx:f,dz:m,left:_,back:v,rim:o,floor:l,full:S,reset:R,tick:W,impact:O,open:!1},T=0,M=0;function R(){T=M=0,p.fill(0),g.fill(0),Object.assign(E,{volume:0,level:l,open:!1,outflow:0,spill:0,active:!1})}R();function C(L,q){let D=E.volume+L*q,B=Sr(0,E.level-l),V=E.open?.62*lp*e.radius**2*Sy(2*up*B):0,K=ui(D,L*e.speed*V);E.outflow=K/L;let ee=D-K;E.spill=Sr(0,ee-S)/L,E.volume=ui(S,ee);let j=1;for(;y[j]<E.volume;)j++;E.level=w[j-1]+(w[j]-w[j-1])*(E.volume-y[j-1])/(y[j]-y[j-1])}function O(L,q,D,B){let V=(L-_)/f,K=(q-v)/m;if(E.volume===0)return;let ee=Math.ceil(2.6*B/ui(f,m)),j=Sr(0,Math.floor(V)-ee),Z=ui(h-1,Math.ceil(V)+ee),ce=Sr(0,Math.floor(K)-ee),$=ui(u-1,Math.ceil(K)+ee),J=0,se=0;for(let ue=ce;ue<=$;ue++)for(let ge=j;ge<=Z;ge++){let fe=ge+ue*h;if(x[fe]>=E.level)continue;let pe=(((ge-V)*f)**2+((ue-K)*m)**2)/(B*B),_e=(pe-1)*cp(-pe)*D;J+=_e,p[fe]+=_e,se++}if(se)for(let ue=ce;ue<=$;ue++)for(let ge=j;ge<=Z;ge++){let fe=ge+ue*h;x[fe]<E.level&&(p[fe]-=J/se)}M=0}function G(){let L=E.level,q=ui(up*(L-l),.44*(ui(f,m)/On)**2),D=q*On/(f*f),B=q*On/(m*m),V=cp(-On*(s==="tub"?2.3:3.8)),K=0,ee=0;for(let Z=0,ce=0;Z<u;Z++)for(let $=0;$<h;$++,ce++){if(x[ce]>=L){p[ce]=g[ce]=0;continue}let J=g[ce],se=$&&x[ce-1]<L?g[ce-1]:J,ue=$<h-1&&x[ce+1]<L?g[ce+1]:J,ge=Z&&x[ce-h]<L?g[ce-h]:J,fe=Z<u-1&&x[ce+h]<L?g[ce+h]:J;p[ce]=(p[ce]+D*(se+ue-2*J)+B*(ge+fe-2*J))*V,K+=J+p[ce]*On,ee++}let j=ee?K/ee:0;for(let Z=0;Z<d;Z++)if(x[Z]<L){let ce=ui(.014,.87*(L-x[Z]));g[Z]=ui(ce,Sr(-ce,g[Z]+p[Z]*On-j))}}function W(L,q){T+=ui(L,.25);let D=0,B=0;for(;T>=On;)C(On,q),D+=E.spill*On,E.volume>0&&M<4?(G(),M+=On):E.active&&(p.fill(0),g.fill(0)),E.active=E.volume>0&&M<4,T-=On,B+=On;B&&(E.spill=D/B)}return E}function fp(s){let e=new ze,t,n;return(i,r,o)=>{o.hasScene.value=0,!(r!==s||i.getRenderTarget()||o.center&&r.position.distanceToSquared(o.center.value)>8)&&(n!==o.clock.value&&(i.getDrawingBufferSize(e),(!t||t.image.width!==e.x||t.image.height!==e.y)&&(t?.dispose(),t=new io(e.x,e.y),t.minFilter=t.magFilter=Ct),i.state.activeTexture(i.getContext().TEXTURE0),i.copyFramebufferToTexture(t),n=o.clock.value),o.backgroundImage.value=t,o.hasScene.value=1)}}var Ay=`
  attribute float bed;
  varying vec3 world,up;
  varying float depth;
  void main(){
    world=position;
    depth=world.y-bed;
    up=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,Ey=`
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
`;function dp(s,e,t,n){let{nx:i,nz:r,dx:o,dz:a,left:c,back:l,ground:h,h:u,kind:d}=e,{x:f,z:m,sections:x,drain:g,outlet:p}=Rn[d],[,_,v]=x.at(-1),y=new Vt(_*2,v*2,i-1,r-1);y.rotateX(-Math.PI/2).translate(f,e.floor,m),y.setAttribute("bed",new Ve(h,1));let{position:w,normal:b}=y.attributes;w.setUsage(_t),b.setUsage(_t);let S=new P(f,(e.rim+e.floor)/2,m);y.boundingSphere=new rt(S,Math.hypot(_,v,S.y-e.floor)+.025);let E={center:{value:S},halfSize:{value:new ze(_,v)},bulb:{value:d==="kitchen"?new P(-1.18,1.44,.22):new P(.26,2.06,-1.05)},jet:{value:new ze(p[0],p[2])},drain:{value:new ze(g[0],g[2])},clock:t.time,roomImage:t.roomImage,capture:t.capture,bounds:t.bounds,origin:t.origin,backgroundImage:{value:null},hasScene:{value:0},light:{value:1},flow:{value:0},suction:{value:0},opacity:{value:0}},T=new Qe({uniforms:E,vertexShader:Ay,fragmentShader:Ey,transparent:!0,depthWrite:!1}),M=new He(y,T);M.visible=!1,M.renderOrder=-4,M.onBeforeRender=(O,G,W)=>n(O,W,E),s.add(M);let R=-1,C=!1;return(O,G,W)=>{let{level:L,volume:q,active:D,outflow:B}=e;if(M.visible=q>0&&!W,!q){R=-1;return}E.opacity.value=et.smoothstep(L-e.floor,0,.004),E.light.value=O,E.flow.value=G;let V=Math.min(1,B/(d==="tub"?.018:.004));if(E.suction.value=V,!D&&!C&&R===L&&V===0)return;C=D||V>0,R=L;for(let ee=0,j=0;ee<r;ee++)for(let Z=0;Z<i;Z++,j++){let ce=(c+o*Z-g[0])**2+(l+a*ee-g[2])**2,$=V*.018/(1+ce*1200);w.setY(j,L+u[j]-$)}let K=w.array;for(let ee=0,j=1;ee<r;ee++)for(let Z=0;Z<i;Z++,j+=3){let ce=(K[Z>0?j-3:j]-K[Z<i-1?j+3:j])/(2*o),$=(K[ee>0?j-3*i:j]-K[ee<r-1?j+3*i:j])/(2*a);b.setXYZ((j-1)/3,ce,1,$)}b.needsUpdate=w.needsUpdate=!0}}var{min:Tr,max:Ar,sin:Zn,cos:Er,sqrt:Iu}=Math,Cy={kitchen:[-1.48,.94,.07,.117,.353,.0022],bath:[.267,.843,-.677,.071,.314,.0011],tub:[.677,.4805,-.147,.081,.407,.01]},Ry=`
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
`;function Iy(s){return{light:{value:0},time:{value:0},capture:s?.capture||{value:0},roomImage:s?.roomImage||{value:null},origin:s?.origin||{value:new P},bounds:s?.bounds||{value:new Ke}}}function pp(s,e,t,n){let[i,r,o,a,c,l]=Cy[e],h=e==="bath",u={},d=e==="kitchen"?[-1.62,.07]:h?[.267,-.55]:[.53,-.147],f=e==="kitchen"?150:h?210:48,m=0,x=e==="kitchen"?.02:h?.006:.025,g=7,p=30,_=7,v=new Je,y=[],w=new Ve(new Float32Array(p*_*g*3),3);w.setUsage(_t);let b=new Ve(new Float32Array(p*_*g*2),2),S=a/.37,E=[];for(let K=0;K<g;K++){let ee=.15+.28*Zn(K*2.41)**2,j=(K-3)*c/g,Z=1.6*K,ce=.032*Math.abs(K-3);E.push({velocity:ee,center:j,offset:Z,delay:ce});for(let $=0;$<p;$++)for(let J=0;J<_;J++){let se=(K*p+$)*_+J;b.setXY(se,J/(_-1),$/(p-1)),J&&$&&y.push(se-_-1,se-_,se,se-_-1,se,se-1)}}v.setIndex(y),v.setAttribute("position",w),v.setAttribute("uv",b),v.boundingSphere=new rt(new P(i,r/2,o),.65);let T=new Qe({transparent:!0,depthWrite:!1,side:St,uniforms:Iy(t),vertexShader:`
      varying vec3 p;
      varying vec2 coord;
      void main(){
        p=position;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:Ry+`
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
      }`});T.forceSinglePass=!0;let M=new He(v,T);M.visible=!1,s.add(M);let R=new Je,C=new Ve(new Float32Array(g*64*6),3).setUsage(_t);R.setAttribute("position",C),R.boundingSphere=v.boundingSphere;let O=new wi(R,new ii({transparent:!0,opacity:.31,depthWrite:!1}));O.visible=!1,s.add(O);let G=new Float32Array(96),W=0,L=0,q=0;function D(K){let ee=Ar(0,K*60-L),j=Math.floor(ee),Z=(W+G.length-j)%G.length;return G[Z]+(G[(Z+G.length-1)%G.length]-G[Z])*(ee-j)}function B(K,ee,j,Z){ee=Tr(.1,Ar(0,ee));let[ce,$]=d,J=n.sample(ce,$,u).level,se=Ar(x,Tr(r,J+.002)),ue=Iu(2*(r-se)/9.81);m=j>0?Tr(6,m+ee):Ar(0,m-ee);let ge=1+(f-1)*et.smoothstep(m,1.25,5.4);if(J>=r){n.add(ce,$,j*ge*ee),M.visible=O.visible=!1,G.fill(0),q=0;return}if(j>1e-8)q=1.25;else if(q<=0)return;for(q-=ee,L+=ee*60;L>=1;)W=(W+1)%G.length,G[W]=j,L--;let fe=0,pe=0,_e=!1;for(let{center:Ee,offset:k,velocity:Pe,delay:Le}of E){let Oe=i+(h?Ee:-Pe*ue),Re=o+(h?Pe*ue:Ee);for(let U=0;U<p;U++){let te=Ar(0,(U-7)/(p-8)),Q=ue*te,ie=S*Tr(U/7,1)+Q+Le,z=D(ie);z>0&&(_e=!0);let F=(K-ie)*13+k,ne=Tr(1,Iu(z/l)),ae=.77+.29*Zn(k)+.19*Er(2.47*F)+.17*Zn(F),he=c/g*ne*(1+te*(ae-1)+.11*Zn(F))*(U<7?1.15:1/Iu(1+4.5*te)),ve=Tr(0,U/7-1)*a+Pe*Q,Se=te*(.023*Zn(k+K*2.6-te*1.7)+.013*Er(F*.42));for(let ye=0;ye<_;ye++){let Ne=z>1e-8?ye/(_-1)-.5:0,Y=.0018*Er(Ne*9+F)+.0014*Zn(Ne*16+2*F),we=Ee+he*Ne+Se,Me=ve+te*(Y+.009*Zn(F*.27))-.006*Ne*Ne,Ae=r+.0015+ne*(.003+Y)*(1-te)-4.905*Q*Q;w.setXYZ(fe++,i+(h?we:-Me),Ae,o+(h?Me:we))}}let ct=D(S+ue+Le),le=.023*Zn(k+K*2.6-1.7)+.013*Er(((K-S-ue-Le)*13+k)*.42),H=Oe+(h?le:0),I=Re+(h?0:le);if(ct>0){let U=1-ue/.44;n.add(H+(ce-H)*U,I+($-I)*U,ct*ee*ge/g)}for(let U=0;U<22;U++){let te=(K+.0763*U+k)%.24;if(D(S+ue+Le+te)<l*.008)continue;let Q=2.4*U+k,ie=.42+.68*Zn(Q*17)**2;if(!(te>2*ie/9.81))for(let z=0;z<2;z++){let F=te+z*.007;C.setXYZ(pe++,H+F*.39*Er(Q),se+Ar(0,F*(ie-4.905*F)),I+F*.39*Zn(Q))}}let A=(K+.817*k)%.33;if(A<.23&&D(S+ue+Le+A)>l*.06)for(let U=0;U<22;U++)for(let te=U;te<=U+1;te++){let Q=te*Math.PI/11,ie=.008+.19*A;C.setXYZ(pe++,Oe+ie*Er(Q),se+.002,Re+ie*Zn(Q))}}M.visible=_e,_e&&(w.needsUpdate=!0,T.uniforms.light.value=Z,T.uniforms.time.value=K),O.visible=pe>0,pe&&(C.needsUpdate=!0,R.setDrawRange(0,pe),O.material.color.setRGB(.85*Z,.94*Z,Z))}function V(){G.fill(0),q=L=W=0,M.visible=O.visible=!1,m=0}return{update:B,reset:V,destination:d}}var{sin:jt,cos:Bn,sqrt:Dc,min:Lu,max:mp,PI:gp}=Math,{smoothstep:Cs,clamp:Py,damp:xp}=et,Io=2*gp,vp=(s,e)=>(Dc(e*e+19.62*s)-e)/9.81;function Du(s,e,t){let n=new Je,i=new Ve(new Float32Array(e*6),3).setUsage(_t);n.setAttribute("position",i);let r=new wi(n,new ii({transparent:!0,opacity:t,depthWrite:!1}));r.visible=!1,r.frustumCulled=!1,s.add(r);let o=0;return{point(a,c,l){i.setXYZ(o++,a,c,l)},ripple(a,c,l,h){for(let u=0;u<12;u++){let d=u*Io/12,f=(u+1)*Io/12;i.setXYZ(o++,a+h*Bn(d),c,l+h*jt(d)),i.setXYZ(o++,a+h*Bn(f),c,l+h*jt(f))}},draw(a){r.visible=o>0,o&&(n.setDrawRange(0,o),i.needsUpdate=!0,r.material.color.setRGB(a*.86,a*.95,a),o=0)}}}function Ly(s,e){let t=Du(s,2e3,.38),n=Array.from({length:54},(l,h)=>{let u=h<18?1:.9*Dc((h-17)/36),d=h<18?h*Io/18:2.39996*h,f=u*Bn(d),m=u*jt(d),x=1.953+m*.027,g=1.69-.41*m;return{x:1.05+.038*f,y:x,z:-.958+.027*m,vx:.435*f,vy:g,vz:1.53+.41*m}}),i=0,r=-10,o=!1,a=0,c=0;return(l,h,u,d,f)=>{if(d&&(i=a=0,r=-10,o=!1),h!==o&&(h?i=l:r=l,o=h),!h&&l-r>.85)return t.draw(u),0;let m=mp(e.level,.154,f),x=0;for(let g=0;g<n.length;g++){let p=n[g];if(p.y<=m){x+=+h;continue}p.end=vp(p.y-m,p.vy),l>=i+p.end&&(h||l<r+p.end)&&(x++,l>=a&&g===c&&(e.impact(p.x+p.vx*p.end,p.z+p.vz*p.end,.24,.027),a=l+.012,c=(c+17)%n.length));for(let v=0;v<24;v++){let y=2.39996*v+g,w=(l+.618*g+(v+.21*jt(y))*.027)%.648;if(w>l-i||!h&&w<l-r||w>p.end+.115)continue;let b=.017*jt(89*(l-w)+y),S=w>p.end?.005:.008+.009*Bn(y)**2;for(let E=0;E<2;E++){let T=w+E*S,M=Lu(T,p.end),R=T-M;t.point(p.x+(p.vx+b)*M+R*.44*jt(y),p.y-M*(p.vy+4.905*M)+R*(.6-4.905*R),p.z+(p.vz+b)*M+R*.44*Bn(y))}}let _=(l+g*.107)%.28;m<.16&&g%2===0&&l-i>=p.end+_&&(h||l-r<=p.end+_)&&t.ripple(p.x+p.vx*p.end,m+.001,p.z+p.vz*p.end,.004+.15*_)}return t.draw(u),x/n.length}}function Pu(s,e,t,n,i,r){let{outlet:[o,a,c],drain:l}=Rn[e.kind],h=1.07,u=new Cn(1,1,1,12,32,!0),d=u.attributes.position.setUsage(_t),f=new Ve(new Float32Array(3*d.count),3).setUsage(_t);u.setAttribute("color",f);let m=new He(u,new kt({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}));m.position.set(o,a,c),m.visible=!1,u.boundingSphere=new rt(new P(0,(l[1]-a)/2,0),a-l[1]),s.add(m);let x=Du(s,100,.68),g=0,p=-10,_=!1,v=0;return(y,w,b,S,E,T)=>{E&&(g=v=0,p=-10,_=!1);let M=mp(l[1],e.level,T);if(t&&(t.rotation[n]=xp(t.rotation[n],b?i:0,20,w)),b!==_&&(b?g=y:p=y,_=b),a<=M)return m.visible=!1,x.draw(S),+b;let R=vp(a-M,h);if(!b&&y-p>R+.32)return m.visible=!1,x.draw(S),0;let C=b?0:y-p,O=Lu(R,y-g);if(m.visible=C<O,m.visible){for(let W=0;W<=32;W++){let L=C+(O-C)*W/32,q=(y-L)*79,D=L*(h+4.905*L),B=r*Dc(h/(h+9.81*L));for(let V=0;V<=12;V++){let K=V*Io/12,ee=W*13+V,j=jt(K*3+q)+.65*Bn(K*5-q*.79),Z=B*(1+.065*j);d.setXYZ(ee,Z*jt(K)+.003*L*jt(q),-D,Z*Bn(K));let ce=.44+.49*Bn(3*K+.28*j)**6+.084*j;f.setXYZ(ee,.69*ce,.89*ce,ce)}}d.needsUpdate=f.needsUpdate=!0,m.material.color.setScalar(S)}let G=y>=g+R&&(b||y<p+R);if(G&&y>=v){let W=Dc(h*h+19.62*(a-M));e.impact(o+.004*jt(43*y),c+.003*Bn(35*y),W*(.2+.086*jt(y*23)),r*1.45+.008),v=y+.035+.012*jt(y*41)}for(let W=0;W<48;W++){let L=2.39996*W,q=(y+.0957*W)%.241,D=.52+.58*jt(11*W)**2;if(!(q>y-g-R||!b&&q<y-p-R||q>2*D/9.81))for(let B=0;B<2;B++){let V=Lu(2*D/9.81,q+B*.007),K=r*.7+(.16+.34*Bn(W)**2)*V;x.point(o+K*jt(L),M+V*(D-4.905*V),c+K*Bn(L))}}if(e.level-e.floor<.004)for(let W=0;W<3;W++){let L=(y+.09*W)%.27;L<y-g-R&&(b||L>=y-p-R)&&x.ripple(o,M+.002,c,.009+.24*L)}return x.draw(S),+G}}function Dy(s,e){let t={spin:{value:0},age:{value:0},light:{value:1}},n=new He(new ao(0,1,64,25),new Qe({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));n.rotation.x=-gp/2,s.add(n);let i=Du(s,180,.75);return(r,o)=>{let a=Cs(r,0,.6)*(1-Cs(r,2.1,3.7)),c=.258+.048*Cs(r,0,.9)-.091*Cs(r,.9,2.45)+.043*Cs(r,2.45,5);e.rotation.x=.51*Cs(r,0,.11)*(1-Cs(r,.18,.48));let l=.084+.62*(c-.24)+.002+.007*a;if(n.position.set(-.301,c,-.695),n.scale.set(l,l*1.33,1),t.age.value=Py(r,0,5),t.spin.value=a,t.light.value=o,a>0)for(let h=0;h<156;h++){let u=(r*.89+.618*h)%1,d=.98-.8*u,f=Io*u+h*1.716+jt(h*9.45)*.32;for(let m=0;m<2;m++){let x=f+m*(.024+.065*jt(h)**2)*a,g=c+a*(.008*d*d-.035*Math.exp(-10*d*d))+.0025;i.point(-.301+l*d*Bn(x),g,-.695-l*1.33*d*jt(x))}}i.draw(o*a)}}function Uy(s,e){let{drain:[t,n,i]}=Rn[e.kind],r=e.kind==="bath"?.021:e.kind==="tub"?.033:.034,o=new He(new Cn(r*.88,r,.006,32),new Ut({color:12895944,metalness:.28,roughness:.22}));o.position.set(t,n+.003,i);let a=new He(new Cn(r*.97,r*.97,.002,32),new Ut({color:2697259}));a.position.y=-.003,o.add(a);let c=new He(new Cn(.004,.004,.025,10),o.material);return c.position.y=-.015,o.add(c),s.add(o),l=>{o.position.y=xp(o.position.y,n+(e.open?.024:.004),17,l)}}function yp(s,e,t,n,i){let r=fp(n),o={},a=Object.keys(Rn).map(l=>{let h=o[l]=hp(l),u=Rn[l],d=l==="kitchen",f=l==="tub",m=d?Pu(s,h,e.get("tapHandle"),"z",.57,.009):f?Pu(s,h,null,null,0,.0116):Pu(s,h,e.get("bathHandle"),"x",-.43,.0074),x=f?Ly(s,h):null,g=dp(s,h,t,r),p=pp(s,l,t,i),[_,v]=p.destination,y={},w=Uy(s,h),b=!1;return{reset(){b=!0,h.reset(),p.reset()},update(S,E,T,M,R){d&&(M=R);let C=i.sample(_,v,y).level,O=m(S,E,d?T.tap:f?T.tubTap:T.bathTap,M,b,C),G=x?x(S,T.valve,M,b,C):0;h.tick(E,(u.flow*O+22e-5*G)*u.speed),h.submerged=C>h.rim,h.submerged&&(h.volume=h.full,h.level=h.rim,h.open&&i.remove(_,v,Math.min(h.outflow*15*E,(C-h.rim)*.1))),g(M,O,h.submerged),p.update(S,E,h.spill,M),w(E),b=!1}}}),c=Dy(s,e.get("flush"));return{pools:o,copy:r,reset(){for(let l of a)l.reset()},update(l,h,u,d){let f=u.lamps.bath?.95:.019,m=u.lights.kitchen_uc||u.lights.kitchen_ceil?.98:.019+d*.48;for(let x of a)x.update(l,h,u,f,m);c(l-u.flushAt,f)}}}function _p(s){let e=new yn(new Ti(1,9,6),new lo,110);e.instanceMatrix.setUsage(_t),e.frustumCulled=!1,s.add(e);let t=new pt,n=new P(0,1,0),i=new P,r=new Ce,o,a,c,l;function h(f,m,x,g,p,_,v,y=null){t.position.set(a+f,m-.72,c+x*l),t.scale.set(g,p,_),y?t.quaternion.setFromUnitVectors(n,y):t.quaternion.identity(),t.updateMatrix(),e.setMatrixAt(o,t.matrix),e.setColorAt(o++,r.setHex(v))}function u(f,m,x,g){i.set(m[0]-f[0],m[1]-f[1],(m[2]-f[2])*l),h((f[0]+m[0])*.5,(f[1]+m[1])*.5,(f[2]+m[2])*.5,x,i.length()*.57,x,g,i.normalize())}function d(f,m,x,g,p){l=m,a=l===1?-8.41:-9.86,c=l*(f*1.15%32-16);let _=f*5.52,v=Math.sin(_),y=.03*Math.cos(_*2),w=.864+y,b=3418404,S=2568259;h(0,w+.285,0,.205,.393,.16,x),h(0,w+.701,.026,.116,.16,.118,g),h(0,w+.777,-.014,.124,.117,.126,b),h(0,w+.705,.135,.032,.027,.032,g);let E=[.245,w+.125,.302];for(let C of[-1,1]){let O=[C*.104,w-.395,C*v*.156+.09],G=[C*.107,.073+.135*Math.max(0,C*Math.cos(_)),C*v*.336];u([C*.104,w,0],O,.094,S),u(O,G,.07,S),h(G[0],G[1]-.012,G[2]+.033,.074,.057,.132,15459288);let W=[C*.213,w+.181,-C*v*.096],L=C===1?E:[C*.221,w-.08,.072+v*.225];u([C*.153,w+.48,0],W,.079,x),u(W,L,.066,x),h(...L,.045,.075,.045,g)}let T=1+.087*Math.sin(f*2),M=.32+.022*Math.sin(_*3);h(.39,M,T,.117,.137,.285,p),h(.39,M+.122,T+.211,.126,.134,.133,p),h(.39,M+.09,T+.331,.076,.067,.111,p),h(.39,M+.118,T+.421,.04,.034,.027,b),u([.39,M,T-.19],[.39+.105*Math.sin(_*2),M+.163,T-.425],.043,p);for(let C of[-1,1]){h(.39+.103*C,M+.14,T+.19,.044,.099,.078,b);for(let O of[-1,1]){let G=.39+C*.075,W=T+.172*O;u([G,M,W],[G,.025+.077*Math.max(0,C*O*Math.sin(_*1.74)),W+.12*O*C*Math.cos(_*1.74)],.038,p)}}let R=[.33,.533,.65];u(E,R,.009,10106661),u(R,[.39,M+.076,T+.164],.009,10106661)}return(f,m,x,g)=>{e.visible=g.x<-2,e.visible&&(o=0,d(f+11,1,10900532,12946026,11761731),d(f*.91+24,-1,2510932,8672825,14141364),e.count=o,e.material.color.setScalar(.06+.86*m+.28*x),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0)}}var We=(s,e)=>s+Math.random()*(e-s),Qi=s=>Math.min(1,Math.max(0,s)),Uu=([s,,e])=>s>-.75&&s<1.44&&e<.265,bp=[15500,2950,1150,470],Mp=[1,.66,.38,.14],Ny=["living","office","bedroom"];function Fy(s,e,t){let n=.001,i=.999;for(let r=0;r<3;r++){let o=e[r]-s[r]||1e-10,a=(t[r]-s[r])/o,c=(t[r+3]-s[r])/o;if(n=Math.max(n,Math.min(a,c)),i=Math.min(i,Math.max(a,c)),i<n)return!1}return!0}function Oy(s){let e=Math.ceil(s.sampleRate*5.73),t=s.createBuffer(1,e,s.sampleRate),n=s.createBuffer(1,e,s.sampleRate),i=t.getChannelData(0),r=n.getChannelData(0),o=0,a=0,c=0;for(let l=0;l<e;l++){let h=Math.random()*2-1;o=.997*o+.014*h,a=.964*a+.045*h,c=.61*c+.112*h,i[l]=h*.44,r[l]=o+a+c+.073*h}return{white:t,pink:n}}function By(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(.34*e),e);for(let i=0;i<2;i++){let r=t.getChannelData(i);for(let o=Math.round(.019*e);o<r.length;o++)r[o]=We(-1,1)*.03*Math.exp(-21*o/e);for(let o of[.006,.011,.017,.026,.041]){let a=Math.round(e*(o+We(-.001,.001)));r[a]+=We(.13,.22)*Math.exp(-25*o)}}let n=s.createConvolver();return n.normalize=!1,n.buffer=t,n}function wp(s,e){let t,n,i,r,o,a,c=!0,l,h,u=!0,d=-1,f=0,m=[0,0,0],x={},g={},p=[],_=new WeakMap;function v(le){let H=t.createGain();return H.gain.value=le,H}function y(le,H,I){let A=t.createBiquadFilter();return A.type=le,A.frequency.value=H,A.Q.value=I,A}function w(le,H,I=.065){Math.abs((_.get(le)??le.value)-H)<1e-4||(_.set(le,H),le.setTargetAtTime(H,t.currentTime,I))}function b(le){let H=0;for(let I of h||[])if(Fy(m,le,I)&&++H===2)break;return Uu(m)!==Uu(le)?u?H:Math.min(3,2+H):H?H+1:0}function S(le,H=!1){let I=t.createPanner();I.panningModel="equalpower",I.refDistance=.82,I.rolloffFactor=.94,I.setPosition(...le);let A=b(le),U=v(Mp[A]),te=y("lowpass",bp[A],-3);return te.connect(U).connect(I).connect(i),H&&p.push({point:le,level:U,eq:te,h:A}),te}function E(le,H,I,A,U="pink"){let te=v(0);te.connect(H);let Q,ie;U==="sine"?(Q=t.createOscillator(),Q.frequency.value=I,Q.connect(te),Q.start()):(Q=t.createBufferSource(),Q.buffer=a[U],Q.loop=!0,Q.playbackRate.value=We(.96,1.04),ie=y("lowpass",I,-3),Q.connect(ie).connect(te),Q.start(0,Math.random()*Q.buffer.duration)),x[le]=(z,F,ne)=>{w(te.gain,z*A*.61,ne),F&&w((ie||Q).frequency,F,ne)}}let T,M,R,C,O,G,W,L,q,D={};function B(){t=new AudioContext,i=v(1),n=v(0),r=v(.22),i.connect(By(t)).connect(r).connect(n),i.connect(n);let le=t.createDynamicsCompressor();le.threshold.value=-13,le.knee.value=8,le.ratio.value=6,o=y("lowpass",18e3,-3),n.connect(o).connect(y("highpass",38,-3)).connect(le).connect(t.destination),a=Oy(t);let H=S([-6.11,1.46,.87],!0),I=S([-6.11,1.26,-.64],!0);G=S([7.76,1.47,.43],!0),E("road",H,320,.36),E("compressor",I,118,.021,"sine"),E("blower",I,670,.48),E("tiresN",I,900,.37,"white"),E("tiresS",H,900,.37,"white"),E("leaves",G,1750,.16),L=y("lowpass",6e3,-3),L.connect(S([-6.11,1.5,.3],!0)),q=y("lowpass",6e3,-3),q.connect(S([7.76,1.5,.43],!0)),E("city",L,170,.55),E("cityEast",q,140,.24),E("din",L,1150,.06),E("rain",H,4200,.27,"white"),E("rainEast",G,2900,.18,"white"),E("purifier",S([4.88,.34,1.41],!0),790,.3),E("desk",S([2.17,.79,-.87],!0),750,.135),E("depth",i,246,.54),E("glide",i,325,.088);for(let[z,F,ne]of[["living",-4.75,.2],["office",2.76,-.1],["bedroom",6.2,.25]]){let ae=S([F,2.52,ne],!0);E(z,ae,430,.35),E(z+"Motor",ae,118,.011,"sine")}let A=S([-3.16,.42,-.51],!0);E("fridge",A,380,.158),E("hum",A,59.93,.017,"sine"),E("coil",A,120.09,.009,"sine"),R=S([-1.12,.92,.062],!0);let U=S([1.05,.67,-.37],!0);E("spray",U,4860,.53,"white"),E("tile",U,955,.36),E("water",R,5200,.46,"white"),E("drain",R,630,.255),C=S([.267,.83,-.907],!0),O=S([-.301,.41,-.695],!0),E("lavatory",C,4190,.39,"white"),E("porcelain",C,1060,.24),E("spout",U,2150,.55,"white");for(let[z,F]of[["kitchen",R],["bath",C],["tub",U]])D[z]=F,E(z+"Outlet",F,560,.65),E(z+"Spill",F,3270,.65,"white");E("swirl",O,940,.83),E("refill",O,3100,.33,"white"),E("gas",S([-2.17,.98,-.99],!0),2120,.195,"white");let te=S([-5.39,.73,-.755],!0);M=v(0),M.connect(te),T=v(0);let Q=v(0),ie=S([5.344,.76,1.36],!0);W=v(0),T.connect(Q).connect(te),T.connect(W).connect(ie),x.tvFire=z=>w(Q.gain,+z),E("projectorFan",ie,1080,.13),E("embers",T,255,.39),E("fire",T,2150,.18,"white"),document.addEventListener("visibilitychange",V)}function V(){clearTimeout(l);let le=c&&!document.hidden;le&&t.resume().catch(()=>{}),n.gain.setTargetAtTime(le?.85:0,t.currentTime,.023),le||(l=setTimeout(()=>t.suspend().catch(()=>{}),160)),d=-1}function K(){return t||B(),c=!c,V(),dispatchEvent(new CustomEvent("roomsound",{detail:c})),c}let ee=["pointerdown","keydown","touchend"];function j(){for(let le of ee)window.removeEventListener(le,j,!0);t||B(),V()}for(let le of ee)window.addEventListener(le,j,!0);let Z,ce=0;function $(le,H){t||B(),c||K(),!Z&&(le.crossOrigin="anonymous",Z=v(0),t.createMediaElementSource(le).connect(Z).connect(S(H.toArray(),!0)))}function J(le){ce=le,Z&&w(Z.gain,le*.8,.08)}function se(le,H,I,A,U,te){let Q=t.currentTime+U,ie=v(0);return ie.gain.setValueAtTime(0,Q),ie.gain.linearRampToValueAtTime(I,Q+te),ie.gain.exponentialRampToValueAtTime(1e-5,Q+A),ie.connect(le),H.stop(Q+A+.01),ie}function ue(le,H,I,A,U,te=0,Q=.004){let ie=t.createOscillator();ie.frequency.setValueAtTime(H,t.currentTime+te),ie.frequency.exponentialRampToValueAtTime(I,t.currentTime+te+U*.43),ie.start(t.currentTime+te),ie.connect(se(le,ie,A,U,te,Q))}function ge(le,H,I,A,U=0,te=.002){let Q=t.createBufferSource();Q.buffer=a.white,Q.start(t.currentTime+U,We(0,4)),Q.connect(y("bandpass",H,.74)).connect(se(le,Q,I,A,U,te))}function fe(le,H,I=2.8){if(!t||!c||document.hidden)return;let A=le==="alexa"?[7.575,.78,1.385]:le.startsWith("purifier")?[4.88,.46,1.41]:H?.toArray(),U=A?S(A):i,te=.42+.58*Qi(I/5);switch(le.split(":")[0]){case"kick":case"bounce":{let Q=le==="kick"?1:te*.72;ge(U,830,.76*Q,.14),ue(U,151,68,.23*Q,.19),ue(U,255,194,.052*Q,.255,.008);break}case"cloth":case"bump":ge(U,545,te*.68,.26,.006,.024),ge(U,2660,te*.095,.21),le==="bump"&&ue(U,104,48,te*.12,.18);break;case"thud":ue(U,96,41,te*.62,.34),ge(U,210,te*.9,.16,0,.003),ue(U,1310,1240,te*.035,.42,.004);break;case"clank":ue(U,880,850,.07,.3),ue(U,1530,1490,.035,.22,.003),ge(U,2900,.18,.05);break;case"clink":{let Q=We(1900,2600);ue(U,Q,Q*.985,te*.06,.32),ue(U,Q*2.71,Q*2.68,te*.03,.2,.002),ge(U,4200,te*.2,.03);break}case"spray":ge(U,2600,.32,.17,0,.02),ge(U,900,.22,.17,0,.02);break;case"ding":ue(U,2093,2080,.09,1.6,0,.002),ue(U,5240,5200,.03,.7,0,.002),ue(U,3170,3150,.025,1.1,.001,.002);break;case"tick":ge(U,3800,.07,.02),ue(U,1900,1700,.012,.025);break;case"clatter":for(let Q=0;Q<4;Q++)ue(U,We(180,260),We(110,150),te*(.2-Q*.04),.09,Q*We(.04,.07));ge(U,1500,te*.5,.18,.01,.01);break;case"roll":for(let Q=0;Q<6;Q++)ge(U,We(320,510),.5-Q*.052,.18,Q*Q*.012,.02);break;case"closetL":case"closetR":case"drawer":case"fridge":case"freezer":case"bathDoor":case"lift":ge(U,1160,.45,.083),ge(U,305,.67,.37,.015,.056),ue(U,132,73,.116,.18,.254),ge(U,712,.48,.14,.258);break;case"splash":ge(U,690,1.2,.42,0,.024),ge(U,2300,.48,.29,.06,.031);for(let Q=0;Q<6;Q++){let ie=We(130,640);ue(U,ie,ie*1.85,.063,.107,Q*.039)}break;case"candle":le==="candle:light"?(ge(U,2900,.5,.09,0,.004),ge(U,1300,.32,.16,.03,.01),ge(U,520,.24,.55,.14,.08)):(ge(U,480,.55,.32,0,.05),ge(U,1500,.16,.22,.02,.04));break;case"duck":{let Q=We(438,589);for(let ie=1;ie<=5;ie++)ue(U,Q*ie*1.14,Q*ie*.69,.135/ie,.26,0,.046);ge(U,1250,.32,.21,.01,.051);break}case"drain":ue(U,741,285,.076,.071),ge(U,680,.61,.125,.012);break;case"flush":ue(U,495,234,.09,.092),ge(U,1950,.4,.115,.03),ue(U,171,74,.08,.16,.24);break;case"shower":case"blind":ge(U,1320,.26,.57,0,.038);for(let Q=0;Q<7;Q++)ge(U,We(2600,4420),We(.09,.21),.066,.048*Q+We(0,.021));break;case"stove":for(let Q=0;Q<3;Q++)ge(U,3020,.44,.035,.071*Q);break;case"alexa":ue(U,659,659,.067,.42),ue(U,988,988,.062,.62,.108);break;case"purifier":ge(U,2580,.3,.035),le.endsWith("on")?(ue(U,1760,1760,.05,.08,.02),ue(U,2350,2350,.05,.1,.11)):(ue(U,2350,2350,.05,.08,.02),ue(U,1760,1760,.05,.12,.11));break;case"screen":ge(U,1610,.4,.072),ue(U,420,305,.06,.048);break;default:ge(U,2580,.43,.041),ge(U,1340,.58,.056,.027),ue(U,573,350,.064,.066,.025)}}function pe(le,H,I,A){return H<(g[le]||0)?!1:(g[le]=H+We(I,A),!0)}let _e=[[45,64,71,72],[41,60,64,69],[48,64,67,71],[43,62,69,71]];function Ee(){let le=f%8,H=_e[Math.floor(f/8)%_e.length];if(f++,le===3||le===7||le===5&&Math.random()<.6)return;let A=440*2**((H[[0,2,3,0,1,3,2,0][le]]-69)/12),U=le?We(.029,.046):.057;ue(M,A,A,U,le?2.7:4.5,0,.028),ue(M,A*2.004,A*2,U*.36,1.4,0,.009)}function k(){let le=Math.random()<.75?L:q,H=t.currentTime+.05,I=We(13,24),A=Math.random()<.3,U=We(610,730),te=U*We(2,2.25),Q=A?We(.28,.36):We(3.6,4.8),ie=t.createOscillator();ie.type="triangle";let z=ie.frequency;z.setValueAtTime(U,H);for(let ve=H;ve<H+I;ve+=Q)z.linearRampToValueAtTime(te,ve+Q*.55),z.linearRampToValueAtTime(U,ve+Q);let F=We(.4,.6);ie.detune.setValueAtTime(60,H),ie.detune.setValueAtTime(60,H+I*(F-.08)),ie.detune.linearRampToValueAtTime(-90,H+I*(F+.08));let ne=new Float32Array(64),ae=new Float32Array(64);for(let ve=0;ve<64;ve++){let Se=ve/63,ye=1/(1+((Se-F)/.22)**2),Ne=Math.min(1,Se*8,(1-Se)*8);ne[ve]=We(.065,.075)*ye*Ne,ae[ve]=700+1900*ye}let X=v(0),he=y("lowpass",1200,.4);X.gain.setValueCurveAtTime(ne,H,I),he.frequency.setValueCurveAtTime(ae,H,I),ie.connect(he).connect(X).connect(le),ie.start(H),ie.stop(H+I+.05)}function Pe(){let le=Math.random()<.85?L:q,H=We(380,470),I=Math.random()<.35?2:1,A=We(.45,1);for(let U=0;U<I;U++){let te=U*We(.22,.3),Q=I>1?We(.1,.16):We(.18,.7);for(let ie of[1,1.26]){let z=t.createOscillator();z.type="sawtooth",z.frequency.value=H*ie,z.start(t.currentTime+te),z.connect(y("bandpass",900,.9)).connect(y("lowpass",1500+900*A,0)).connect(se(le,z,.04*A,Q,te,.012))}}}let Le=0,Oe=1;function Re(le,H,I,A){pe("car",le,8,36-19*I)&&(Le=le+We(2.5,5),Oe=We(5,11)*(Math.random()<.5?-1:1));let U=(le-Le)*Oe,te=1/(1+((U+.64)/4.1)**2),Q=1/(1+((U-.87)/4.1)**2),ie=.35+.45*I+.55*A;x.road((.36+.46*I)*H+Q*.28,265+Q*232),x.tiresN(te*ie,610+1100*te),x.tiresS(Q*ie,610+1100*Q)}function ct(le,H,I=0,A=12){if(!t||!c||document.hidden||le-d<.032)return;let U=le-d;if(w(o.frequency,18e3*Math.pow(.032,H.immersion),.055),x.depth(H.immersion,215+64*Math.sin(le*1.57)),H.immersion>.2&&pe("bubble",le,.13,.62)){let Te=We(127,307);ue(i,Te,Te*1.85,.064,.18,.006,.027)}let te=s.position,Q=Math.hypot(te.x-m[0],te.y-m[1],te.z-m[2]);x.glide(U<.25?Qi(Q/U/5):0,330,.11),d=le;let ie=t.listener,z=s.matrixWorld.elements;s.position.toArray(m),ie.setPosition(...m),ie.setOrientation(-z[8],-z[9],-z[10],z[4],z[5],z[6]);let F=m[0];h||(h=H.boxes.filter(Te=>Te[1]<.1&&Te[4]>2.52)),u=H.bathDoor;for(let Te of p){let tt=b(Te.point);Te.h!==tt&&(Te.h=tt,w(Te.level.gain,Mp[tt],.093),w(Te.eq.frequency,bp[tt],.095))}w(r.gain,Uu(m)?.59:F>4||F<-3.5?.18:.32);let ne=H.mode==="live"?Qi(Math.min(A-5.5,22-A)/2):{day:1,dusk:.58,night:0}[H.mode],ae=I>=51&&!(I>=71&&I<=77)?1:0,X=.86+.1*Math.sin(le*.71)+.04*Math.sin(le*1.91);Re(le,X,ne,ae),x.rain(ae*X),x.rainEast(ae*X);let he=.55+.45*ne;x.city(X*he,150+40*X),x.cityEast(X*he,130),x.din(he*(.8+.2*Math.sin(le*.13)));let ve=(Te,tt)=>Qi(((H.blinds?.[Te]??0)+(H.blinds?.[tt]??0))/2);if(w(L.frequency,6500-4300*ve("westN","westS"),.3),w(q.frequency,6500-4300*ve("eastN","eastS"),.3),g.siren??=le+We(15,45),pe("siren",le,50,150)&&k(),pe("horn",le,6,30-16*ne)&&Math.random()<.35+.5*ne&&Pe(),x.leaves(X*(.47+.42*ne),780+760*X),g.birds??=le+We(5,19),ne>.2&&!ae&&pe("birds",le,19,58)){let Te=We(1850,2350);ue(G,Te,Te*1.28,.014,.19,.28,.031),ue(G,Te*1.43,Te*.97,.011,.29,.484,.026)}x.purifier(H.purifier?X:0),x.compressor(+H.ac,118+Math.sin(le)*2,.47),x.blower(+H.ac,710+Math.sin(le*.736)*110,.51),x.desk(+H.monitors,665+78*Math.sin(.41*le),.23);for(let Te of Ny){let tt=e?.get("fan:"+Te),dt=(tt?.userData.rpm??[0,1.05,3.5,8.7][H.fans[Te]])/8.7,nn=.92+.08*Math.sin(5*(tt?.rotation.y??le));x[Te](Math.sqrt(dt)*nn,235+700*dt),x[Te+"Motor"](dt*nn)}let Se=H.fridge||H.freezer?1.34:.82;x.fridge(Se),x.hum(Se),x.coil(Se);let{kitchen:ye,bath:Ne,tub:Y}=H.water,we=Te=>(Te.level-Te.floor)/(Te.rim-Te.floor);for(let Te of[ye,Ne,Y]){let tt=Te.kind,dt=Te.outflow/(tt==="tub"?.03:.006),nn=Te.submerged?0:Te.spill/(tt==="tub"?.01:.002);if(x[tt+"Outlet"](Math.sqrt(dt)*We(.83,1.14),280+270*we(Te)),x[tt+"Spill"](Math.sqrt(nn)*We(.9,1.13),We(2440,3610),.17),dt>.035&&pe(tt+"Bubble",le,.063,.27)){let mn=We(98,241)*(1.34-.57*we(Te));ue(D[tt],mn,mn*1.7,.042,.143)}}if(x.spout(+H.tubTap*We(.95,1.07),2320-980*we(Y)),x.spray(+H.valve*We(.96,1.04),We(4190,5400)-1110*we(Y)),x.tile(+H.valve*We(.92,1.08)),x.water(+H.tap*We(.92,1.08),We(3940,5860)),x.drain(+H.tap*We(.77,1.1),485+540*we(ye)),H.tap&&pe("splash",le,.075,.36)){let Te=We(370,1350);ue(R,Te,Te*1.7,.024,.059)}if(x.lavatory(+H.bathTap*We(.91,1.08),We(3900,4700)),x.porcelain(+H.bathTap*We(.78,1.1),740+830*we(Ne)),H.bathTap&&pe("porcelain",le,.064,.22)){let Te=We(650,1520);ue(C,Te,Te*1.53,.021,.073)}let Me=le-H.flushAt,Ae=Qi(Me*2.4)*Qi((2.63-Me)*2.6),be=Qi((Me-2.18)*3)*Qi((5-Me)*1.6);if(x.swirl(Ae*We(.9,1.1),530+890*Ae+130*Math.sin(Me*11)),x.refill(be+Ae*.74,be?3400:2220),Me>1.3&&Me<2.75&&pe("gulp",le,.035,.118)){let Te=We(85,189);ue(O,Te,Te*1.86,.093,.155,0,.014),ge(O,Te*2.7,.86,.23,0,.018)}x.gas(+H.stove*We(.95,1.05));let xe=H.screens.getMode();w(M.gain,(xe==="spotify")*(1-ce),.2),xe==="spotify"&&ce<.5&&pe("note",le,.46,.46)&&Ee();let Be=xe==="fireplace"||H.projector;w(T.gain,+Be),x.tvFire(xe==="fireplace"),w(W.gain,H.projector?.67:0),x.projectorFan(+H.projector,940,.42),Be&&(x.embers(We(.76,1.09)),x.fire(We(.4,.9)),pe("crackle",le,.13,1.43)&&(ge(T,We(980,3400),We(.16,.46),We(.04,.15)),Math.random()<.35&&ge(T,2450,.15,.054,.064)))}return{update:ct,foley:fe,toggle:K,vinyl:$,vinylLevel:J,get enabled(){return c}}}var zy=new Ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Cr=new Ke,Po=new ze,Rr=new P,Ir=new P,Nu=new P,Uc=new P,Nc=new P,Lo=new Ue,Do=new Jt,Oi=new Ke,Sp=new Ke,Tp=new Ue,Ap=new Ue,Ep=new Ue;function Cp(s,{color:e,clipBias:t=0,samples:n=0}){let i=new He(s);i.isReflector=!0;let r=new Qe({name:"PlanarMirror",uniforms:yr.clone(Fi.ReflectorShader.uniforms),vertexShader:Fi.ReflectorShader.vertexShader,fragmentShader:Fi.ReflectorShader.fragmentShader}),o=new Ue,a=new Xt(1,1,{samples:n,type:jn});r.uniforms.tDiffuse.value=a.texture,r.uniforms.color.value=new Ce(e),r.uniforms.textureMatrix.value=o,i.material=r;let c=new wt;c.userData.reflection=!0,i.camera=c;let l=[];{let{position:u}=s.attributes,d=new Xe().setFromBufferAttribute(u),f=(d.min.z+d.max.z)/2;for(let m of[d.min.x,d.max.x])for(let x of[d.min.y,d.max.y])l.push(new P(m,x,f))}let h=0;return i.lastDrawn=-1e9,i.draw=(u,d,f,m,x)=>{if(Ir.setFromMatrixPosition(i.matrixWorld),Nu.setFromMatrixPosition(f.matrixWorld),Lo.extractRotation(i.matrixWorld),Rr.set(0,0,1).applyMatrix4(Lo),Uc.subVectors(Ir,Nu),Uc.dot(Rr)>0)return!1;Uc.reflect(Rr).negate().add(Ir),Lo.extractRotation(f.matrixWorld),Nc.set(0,0,-1).applyMatrix4(Lo).add(Nu),Nc.subVectors(Ir,Nc).reflect(Rr).negate().add(Ir),c.position.copy(Uc),c.up.set(0,1,0).applyMatrix4(Lo).reflect(Rr),c.lookAt(Nc),c.far=f.far,c.updateMatrixWorld(),c.projectionMatrix.copy(f.projectionMatrix),Ep.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld);let g=1,p=-1,_=1,v=-1,y=!1;for(let D of l){if(Cr.set(D.x,D.y,D.z,1).applyMatrix4(Ep),Cr.w<=1e-4){y=!0;break}let B=Cr.x/Cr.w,V=Cr.y/Cr.w;g=Math.min(g,B),p=Math.max(p,B),_=Math.min(_,V),v=Math.max(v,V)}y&&(g=_=-1,p=v=1),u.getDrawingBufferSize(Po);let w=4/Po.x,b=4/Po.y;if(g=Math.max(-1,g-w),p=Math.min(1,p+w),_=Math.max(-1,_-b),v=Math.min(1,v+b),p-g<=w||v-_<=b)return!1;let S=(p-g)/2*Po.x*m,E=(v-_)/2*Po.y*m,T=Math.min(1,x/Math.max(S,E));S=Math.max(8,Math.ceil(S*T)),E=Math.max(8,Math.ceil(E*T));let M=D=>Math.min(Math.ceil(x/128)*128,Math.ceil(D/128)*128),R=a.width,C=a.height;h=S<R/2&&E<C/2?h+1:0,(S>R||E>C||h>90)&&(a.setSize(Math.max(M(S),h>90?0:R),Math.max(M(E),h>90?0:C)),h=0),a.viewport.set(0,0,S,E),a.scissor.set(0,0,S,E),a.scissorTest=!0;let O=2/(p-g),G=2/(v-_);Tp.set(O,0,0,-(p+g)/(p-g),0,G,0,-(v+_)/(v-_),0,0,1,0,0,0,0,1),c.projectionMatrix.premultiply(Tp),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),Ap.makeScale(S/a.width,E/a.height,1),o.copy(Ap).multiply(zy).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(i.matrixWorld),Do.setFromNormalAndCoplanarPoint(Rr,Ir).applyMatrix4(c.matrixWorldInverse),Oi.set(Do.normal.x,Do.normal.y,Do.normal.z,Do.constant);let W=c.projectionMatrix.elements;Sp.set((Math.sign(Oi.x)+W[8])/W[0],(Math.sign(Oi.y)+W[9])/W[5],-1,(1+W[10])/W[14]),Oi.multiplyScalar(2/Oi.dot(Sp)),W[2]=Oi.x,W[6]=Oi.y,W[10]=Oi.z+1-t,W[14]=Oi.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),i.visible=!1;let L=u.getRenderTarget(),q=u.xr.enabled;return u.xr.enabled=!1,u.setRenderTarget(a),u.state.buffers.depth.setMask(!0),u.autoClear===!1&&u.clear(),u.render(d,c),u.xr.enabled=q,u.setRenderTarget(L),f.viewport!==void 0&&u.state.viewport(f.viewport),i.visible=!0,i.lastDrawn=performance.now(),!0},i.release=()=>{a.width>1&&(a.setSize(1,1),a.dispose())},i.getRenderTarget=()=>a,i}var Fc=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ii.extractUrlBase(e);o=Ii.resolveURL(l,this.path)}else o=Ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new fr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dp){try{o[lt.KHR_BINARY_GLTF]=new ih(e)}catch(u){i&&i(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new uh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new ku;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new sh(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new rh;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new oh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ky(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zu=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],zt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Un(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mo(h),l.distance=u;break;case"spot":l=new po(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},ku=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Vu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],zt),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],zt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},eh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},th=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},nh=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new Ue,g=new P,p=new ft,_=new P(1,1,1),v=new yn(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(g,p,_));for(let y in c)if(y==="_COLOR_0"){let w=c[y];v.instanceColor=new ji(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);pt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Dp="glTF",Uo=12,Rp={JSON:1313821514,BIN:5130562},ih=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Uo,r=new DataView(e,Uo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Rp.JSON){let l=new Uint8Array(e,Uo+o,a);this.content=n.decode(l)}else if(c===Rp.BIN){let l=Uo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=ch[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ch[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Pr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,zt,d)})})}},rh=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},oh=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},Oc=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,_=1-g,v=p-d+u;for(let y=0;y!==a;y++){let w=o[x+y+a],b=o[x+y+c]*h,S=o[m+y+a],E=o[m+y]*h;r[y]=_*w+v*b+g*S+p*E}return r}},Vy=new ft,ah=class extends Oc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Vy.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ip={9728:Bt,9729:Ct,9984:Xa,9985:dr,9986:bs,9987:un},Pp={33071:Dn,33648:er,10497:Jn},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gy={CUBICSPLINE:void 0,LINEAR:ds,STEP:fs},Ou={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),s.DefaultMaterial}function Rs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Xy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qy(s){let e,t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=s.indices+":"+Bu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Bu(s.targets[n]);return e}function Bu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function lh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jy=new Ue,uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new gs(this.options.manager):this.textureLoader=new xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Rs(r,a,i),hi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ii.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Fu[i.type],a=Pr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ve(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Fu[i.type],l=Pr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(_);v||(x=new l(a,p*f,i.count*f/h),v=new ei(x,f/h),t.cache.add(_,v)),g=new ti(v,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new Ve(x,c,m);if(i.sparse!==void 0){let p=Fu.SCALAR,_=Pr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new _(o[1],v,i.sparse.count*p),b=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Ve(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,E=w.length;S<E;S++){let T=w[S];if(g.setX(T,b[S*c]),c>=2&&g.setY(T,b[S*c+1]),c>=3&&g.setZ(T,b[S*c+2]),c>=4&&g.setW(T,b[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ip[d.magFilter]||Ct,h.minFilter=Ip[d.minFilter]||un,h.wrapS=Pp[d.wrapS]||Jn,h.wrapT=Pp[d.wrapT]||Jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Rt(x);g.needsUpdate=!0,d(g)}),t.load(Ii.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),hi(u,o),u.userData.mimeType=o.mimeType||Yy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zi,Qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ii,Qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ut}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],zt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=St);let h=r.alphaMode||Ou.OPAQUE;if(h===Ou.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ou.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let u=r.emissiveFactor;a.emissive=new Ce().setRGB(u[0],u[1],u[2],zt)}return r.emissiveTexture!==void 0&&o!==kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rs(i,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Lp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=qy(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Lp(new Je,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Hy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,_=l[f];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Qr(x,_):new He(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?p.geometry=Eu(p.geometry,To):g.mode===zn.TRIANGLE_FAN&&(p.geometry=Eu(p.geometry,vr));else if(g.mode===zn.LINES)p=new wi(x,_);else if(g.mode===zn.LINE_STRIP)p=new ms(x,_);else if(g.mode===zn.LINE_LOOP)p=new to(x,_);else if(g.mode===zn.POINTS)p=new cn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),hi(p,r),g.extensions&&Rs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Rs(i,u[0],r),u[0];let d=new Dt;r.extensions&&Rs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(et.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ue;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new eo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let v=0,y=d.length;v<y;v++){let w=d[v],b=f[v],S=m[v],E=x[v],T=g[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let M=n._createAnimationTracks(w,b,S,E,T);if(M)for(let R=0;R<M.length;R++)p.push(M[R])}let _=new ho(r,void 0,p);return hi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,jy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new hr:l.length>1?h=new Dt:l.length===1?h=l[0]:h=new pt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),hi(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Dt;n.name&&(r.name=i.createUniqueName(n.name)),hi(r,n),n.extensions&&Rs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Qt||d instanceof Rt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];es[r.path]===es.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(es[r.path]){case es.weights:l=si;break;case es.rotation:l=ri;break;case es.translation:case es.scale:l=oi;break;default:n.itemSize===1?l=si:l=oi;break}let h=i.interpolation!==void 0?Gy[i.interpolation]:ds,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+es[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ri?ah:Oc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zy(s,e,t){let n=e.attributes,i=new Xe;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=lh(Pr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=lh(Pr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new rt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Lp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=ch[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ht.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),hi(s,e),Zy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Wy(s,e.targets,t):s})}function Up(s,e,t,n){let i=new Dt;i.visible=!1,s.add(i);let r=new xs(16774113,10192760,2.1),o=new Un(16773852,1.7);o.position.set(-2,4,-3),s.add(r,o);let a;new Fc().load("./assets/flying_benson.glb",u=>{i.add(u.scene),i.scale.setScalar(1.14);let d=u.scene.getObjectByName("benson_body");if(d?.isMesh){let f=d.geometry.attributes.position;a={pos:f,rest:f.array.slice()}}});let c=!1,l=[];for(let[u,d]of e){if(!u.startsWith("mirror:"))continue;let f=d.children[0],m=f.geometry.clone(),x=new P().fromBufferAttribute(m.attributes.normal,1).normalize();u==="mirror:knife"&&x.set(-.5,.078,-Math.sqrt(.75)).normalize(),u==="mirror:bed"&&x.set(1,0,0);let g=new ft().setFromUnitVectors(new P(0,0,1),x),p=new P().fromBufferAttribute(m.attributes.position,0).add(f.position).projectOnVector(x),_=f.position.clone().sub(p);m.translate(..._.toArray()).applyQuaternion(g.clone().invert());let v=Cp(m,{color:12303807,clipBias:2e-4,samples:n?0:4});v.material.side=St,v.position.copy(p),v.quaternion.copy(g),f.visible=!1,d.add(v),v.onBeforeRender=(y,w,b)=>{if(!(c||b!==t)){c=!0,i.position.copy(b.position),i.position.y+=.019*Math.sin(performance.now()*.0035)-.043,i.rotation.set(.25*b.rotation.x,b.rotation.y,b.rotation.z,"YXZ");for(let S of l)S.mirror.visible=!1;i.visible=!0,v.draw(y,w,b,(n?.75:1)*h.quality,n?1280:2048),i.visible=!1;for(let S of l)S.mirror.visible=!0;c=!1}},l.push({face:f,mirror:v})}let h={quality:1};return h.illuminate=(u,d)=>{r.intensity=.055+1.05*u+Number(d),o.intensity=.027+.9*u+.81*Number(d)},h.tick=()=>{let u=performance.now();if(a&&l.some(d=>u-d.mirror.lastDrawn<500)){let{pos:d,rest:f}=a;for(let m=0;m<d.count;m++){let x=m*3,g=Math.max(0,Math.abs(f[x])-.04);g>0&&d.setY(m,f[x+1]+g*.35*Math.sin(u*.008))}d.needsUpdate=!0}for(let{mirror:d}of l)u-d.lastDrawn>4e3&&d.release()},h}var Np=new P,Ky=new ft,Fp=new P,Bc=class extends pt{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var fi=new Ue,$y=new Ue,zc=class{constructor(e={}){let t=this,n,i,r,o,a={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:n,height:i}},this.render=function(g,p){let _=p.projectionMatrix.elements[5]*o;p.view&&p.view.enabled?(l.style.transform=`translate( ${-p.view.offsetX*(n/p.view.width)}px, ${-p.view.offsetY*(i/p.view.height)}px )`,l.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):l.style.transform="",g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let v,y;p.isOrthographicCamera&&(v=-(p.right+p.left)/2,y=(p.top+p.bottom)/2);let w=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,b=p.isOrthographicCamera?`scale( ${w} )scale(`+_+")translate("+u(v)+"px,"+u(y)+"px)"+d(p.matrixWorldInverse):`scale( ${w} )translateZ(`+_+"px)"+d(p.matrixWorldInverse),E=(p.isPerspectiveCamera?"perspective("+_+"px) ":"")+b+"translate("+r+"px,"+o+"px)";a.camera.style!==E&&(h.style.transform=E,a.camera.style=E),x(g,g,p,b)},this.setSize=function(g,p){n=g,i=p,r=n/2,o=i/2,c.style.width=g+"px",c.style.height=p+"px",l.style.width=g+"px",l.style.height=p+"px",h.style.width=g+"px",h.style.height=p+"px"};function u(g){return Math.abs(g)<1e-10?0:g}function d(g){let p=g.elements;return"matrix3d("+u(p[0])+","+u(-p[1])+","+u(p[2])+","+u(p[3])+","+u(p[4])+","+u(-p[5])+","+u(p[6])+","+u(p[7])+","+u(p[8])+","+u(-p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(-p[13])+","+u(p[14])+","+u(p[15])+")"}function f(g){let p=g.elements;return"translate(-50%,-50%)"+("matrix3d("+u(p[0])+","+u(p[1])+","+u(p[2])+","+u(p[3])+","+u(-p[4])+","+u(-p[5])+","+u(-p[6])+","+u(-p[7])+","+u(p[8])+","+u(p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(p[13])+","+u(p[14])+","+u(p[15])+")")}function m(g){g.isCSS3DObject&&(g.element.style.display="none");for(let p=0,_=g.children.length;p<_;p++)m(g.children[p])}function x(g,p,_,v){if(g.visible===!1){m(g);return}if(g.isCSS3DObject){let y=g.layers.test(_.layers)===!0,w=g.element;if(w.style.display=y===!0?"":"none",y===!0){g.onBeforeRender(t,p,_);let b;g.isCSS3DSprite?(fi.copy(_.matrixWorldInverse),fi.transpose(),g.rotation2D!==0&&fi.multiply($y.makeRotationZ(g.rotation2D)),g.matrixWorld.decompose(Np,Ky,Fp),fi.setPosition(Np),fi.scale(Fp),fi.elements[3]=0,fi.elements[7]=0,fi.elements[11]=0,fi.elements[15]=1,b=f(fi)):b=f(g.matrixWorld);let S=a.objects.get(g);if(S===void 0||S.style!==b){w.style.transform=b;let E={style:b};a.objects.set(g,E)}w.parentNode!==h&&h.appendChild(w),g.onAfterRender(t,p,_)}}for(let y=0,w=g.children.length;y<w;y++)x(g.children[y],p,_,v)}}};var Vc=new P(.011,.175,.216),Jy=s=>.064+s.day.value*.58+s.dusk.value*.17+.3;function Lr(s,e){let t=s.onBeforeCompile;s.onBeforeCompile=(i,r)=>{t?.call(s,i,r);for(let o of["floodMap","floodGrid","submerged","day","dusk","time"])i.uniforms[o]=e[o];i.vertexShader=i.vertexShader.replace("void main() {",`varying vec3 vWater;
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
  vec3 tint=vec3(${Vc.toArray().join(",")})*(.064+day*.58+dusk*.17+.3);
  outgoingLight=mix(outgoingLight*mix(vec3(1.),vec3(.48,.84,.96),submerged),tint,scatter);
}
#include <opaque_fragment>`)};let n=String(t||"");s.customProgramCacheKey=()=>"underwater"+n,s.needsUpdate=!0}var Op=new Ce,kc=new P,Bp=s=>`rgb(${Math.round(s.r*255)},${Math.round(s.g*255)},${Math.round(s.b*255)})`;function zp(s,e,t,n,i={}){let r=!!e?.wet,o=0;if(r){let l=e.sample(t.x,t.z,{});l?.level!==void 0&&(o=et.smoothstep(l.level-t.y,0,.031))}let a=r?s.submerged.value:0;kc.set(1,1,1).lerp(new P(.64,.91,.97),o).multiply(new P(1,1,1).lerp(new P(.48,.84,.96),a)),i.multiply=Bp(Op.setRGB(kc.x,kc.y,kc.z,zt).convertLinearToSRGB());let c=Jy(s);return i.haze=Bp(Op.setRGB(Vc.x*c,Vc.y*c,Vc.z*c).convertLinearToSRGB()),i.opacity=a*(1-Math.exp(-n.distanceTo(t)*.42)),i.active=o>0||a>0,i}var Qy=/(^|\.)bensonperry\.com$|^127\.0\.0\.1$/.test(location.hostname)?new URL("/",location.href).href:"https://bensonperry.com/",e_=6,No=2,Vp=s=>`${s}.xyz*=max(.5,1.-.1/length(${s}.xyz));`;function hh(s){s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Vp("mvPosition")+"gl_Position=projectionMatrix*mvPosition;")},s.needsUpdate=!0}var t_=new Qe({vertexShader:"void main(){vec4 p=modelViewMatrix*vec4(position,1.);"+Vp("p")+"gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",blending:Nn});function n_(s){s.updateWorldMatrix(!0,!1);let e=s.geometry.attributes.position,t=s.geometry.attributes.uv,n=[[0,0],[1,0],[0,1]].map(()=>new P),i=[1e9,1e9,1e9],r=new P;for(let g=0;g<e.count;g++){r.fromBufferAttribute(e,g).applyMatrix4(s.matrixWorld);let p=t.getX(g),_=t.getY(g);[[0,0],[1,0],[0,1]].forEach(([v,y],w)=>{let b=Math.hypot(p-v,_-y);b<i[w]&&(i[w]=b,n[w].copy(r))})}let[o,a,c]=n,l=a.clone().sub(o),h=c.clone().sub(o),u=l.length(),d=h.length();l.normalize(),h.normalize();let f=new P().crossVectors(l,h).normalize(),m=o.clone().addScaledVector(l,u/2).addScaledVector(h,d/2),x=new Ue().makeBasis(l,h,f);return{center:m,normal:f,width:u,height:d,quaternion:new ft().setFromRotationMatrix(x),sphere:s.geometry.boundingSphere.clone().applyMatrix4(s.matrixWorld)}}var i_="(min-width: 0px)",s_="(max-width: 1px)";function kp(s){let e=s?.mediaText;!e||!/prefers-color-scheme/.test(e)||(s.mediaText=e.replace(/\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g,i_).replace(/\(\s*prefers-color-scheme\s*:\s*light\s*\)/g,s_))}function r_(s){if(!s)return;let e=s.documentElement,t=new Set,n=new Set;e.style.colorScheme="dark";let i=r=>{for(let o of r){o.media&&kp(o.media);let a=o.selectorText||"";for(let[,c]of a.matchAll(/\.(dark(?:-mode|-theme)?|theme-dark)\b/g))t.add(c);for(let[,c]of a.matchAll(/\[(data-(?:theme|mode|color-scheme|bs-theme))\s*=\s*["']?dark["']?\]/g))n.add(c);o.cssRules&&i(o.cssRules)}};for(let r of s.styleSheets){kp(r.media);try{i(r.cssRules)}catch{}}for(let r of[e,s.body])if(r){for(let o of t)r.classList.add(o);for(let o of n)r.setAttribute(o,"dark")}}function Gp(s,e,t,n){let i=new zc,r=i.domElement;r.id="sites",r.setAttribute("aria-hidden","true"),document.body.prepend(r);let o=new vn,a=new ni,c=new Ue,l=new P,h=[];window.top!==window&&(e=[]);for(let[v,y]of e){let w=s.get(v)?.children.find(G=>G.isMesh);if(!w)continue;hh(w.material),t&&Lr(w.material,t);let b=n_(w),S=y,E=Math.round(y*b.height/b.width),T=Math.round(S*No*.06),M=document.createElement("div");M.className="site",M.style.cssText=`width:${S*No+2*T}px;height:${E*No+2*T}px;padding:${T}px`;let R=document.createElement("i"),C=document.createElement("i");R.className="tint",C.className="haze",M.append(R,C);let O=new Bc(M);O.position.copy(b.center),O.quaternion.copy(b.quaternion),O.scale.setScalar(b.width/(S*No)),O.visible=!1,o.add(O),h.push({name:v,mesh:w,f:b,w:S,h:E,box:M,object:O,tint:R,haze:C,look:"",iframe:null,ready:!1,shown:!1,material:null})}function u(v){let y=document.createElement("iframe");y.title="bensonperry.com",y.tabIndex=-1,y.width=v.w,y.height=v.h,y.style.zoom=No,y.onload=()=>{try{r_(y.contentDocument)}catch{}v.ready=!0},y.src=Qy,v.box.append(y),v.iframe=y,v.box.style.display="none",r.querySelector("[style*=preserve-3d]").append(v.box)}function d(v){let y=h.find(w=>w.name===v);if(!y?.ready)return null;try{return{s:y,doc:y.iframe.contentDocument}}catch{return null}}function f(v,y){let w=d(v);if(!w?.doc||!y)return null;let{s:b,doc:S}=w,E=S.elementFromPoint(y.x*b.w,(1-y.y)*b.h);return E&&{el:E,doc:S,s:b}}let m=!1,x=0,g=0,p={};function _(v,y){zp(t,n?.(),v.f.center,y,p);let w=p.active?p.multiply+p.haze+p.opacity.toFixed(3):"";w!==v.look&&(v.look=w,v.tint.style.background=p.active?p.multiply:"",v.haze.style.background=p.active?p.haze:"",v.haze.style.opacity=p.active?p.opacity:0)}return{link(v,y){let w=f(v,y);return w?!!w.el.closest("a[href],button,[onclick],[role=button],summary,label"):null},click(v,y){let w=f(v,y);if(!w)return!1;let b=w.el.closest("a[href]"),S=b&&b.hash&&b.pathname===w.doc.location.pathname&&b.origin===w.doc.location.origin;return b&&!S&&/^(https?:|mailto:)/.test(b.href)?window.open(b.href,"_blank","noopener,noreferrer"):w.el.click(),!0},scroll(v,y,w,b){let S=f(v,y);if(!S)return!1;let E=S.el;for(;E&&E!==S.doc.documentElement;){let T=S.doc.defaultView.getComputedStyle(E);if(/(auto|scroll)/.test(T.overflowY+T.overflowX)&&(E.scrollHeight>E.clientHeight+1||E.scrollWidth>E.clientWidth+1))break;E=E.parentElement}return(E&&E!==S.doc.documentElement?E:S.doc.scrollingElement)?.scrollBy(w,b),!0},render(v,y,w){c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),a.setFromProjectionMatrix(c);let b=!1;for(let S of h){l.subVectors(v.position,S.f.center);let E=y&&l.length()<e_&&l.dot(S.f.normal)>.04;E&&!S.iframe&&u(S);let T=S.mesh.visible;for(let M=S.mesh.parent;M&&T;M=M.parent)T=M.visible;S.shown=E&&S.ready&&T&&a.intersectsSphere(S.f.sphere),S.object.visible!==S.shown&&(S.object.visible=S.shown),S.shown&&(S.material=S.mesh.material,S.mesh.material=t_,b=!0,t&&_(S,v.position))}(b||m)&&(r.style.visibility=b?"visible":"hidden",(x!==innerWidth||g!==innerHeight)&&i.setSize(x=innerWidth,g=innerHeight),i.render(o,v)),m=b,w();for(let S of h)S.shown&&(S.mesh.material=S.material)}}}var Is=[24,10,10],Gc=760,o_=560,a_=11,fh=(s,e,t)=>s+Is[0]*(e+Is[1]*t),Hp=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Wp=["#d8342c","#2f7de1","#2fb65a","#e8c22e","#e7e9ee","#18b8c4","#c844c9","#ef7a24"];function Xp(s,e){let t=new Xt(1024,454,{samples:4});t.texture.colorSpace=xt,t.texture.anisotropy=4;let n=new kt({map:t.texture,toneMapped:!1});hh(n),Lr(n,e);let i=s.get("monitor");i?.traverse(ee=>{ee.isMesh&&(ee.material=n)});let r=i?new Xe().setFromObject(i).getCenter(new P):new P,o=new vn;o.background=new Ce(0);let a=new wt(38,1024/454,.5,80);a.position.set(0,.8,21),a.lookAt(0,0,0),o.add(new go(16777215,.5));let c=new Un(16777215,2.6);c.position.set(4,7,9);let l=new Un(12110079,.7);l.position.set(-6,-3,4),o.add(c,l);let h=new co({color:16777215,specular:10132122,shininess:70}),u=new yn(new Cn(.24,.24,1,16,1,!0),h,Gc),d=new yn(new Ti(.34,18,12),h,Gc);for(let ee of[u,d])ee.count=0,ee.frustumCulled=!1,o.add(ee);u.setColorAt(0,new Ce),d.setColorAt(0,new Ce);let f=new Set,m=new Ue,x=new ft,g=new P(0,1,0),p=new P,_=new P,v=new P,y=new P,w=new P,b=new Ce,S=null,E=0,T=-1,M=0,R=!1,C=(ee,j)=>j.set(ee[0]-(Is[0]-1)/2,ee[1]-(Is[1]-1)/2,ee[2]-(Is[2]-1)/2),O=ee=>ee.every((j,Z)=>j>=0&&j<Is[Z]),G=ee=>O(ee)&&!f.has(fh(...ee)),W=(ee,j)=>[ee[0]+j[0],ee[1]+j[1],ee[2]+j[2]];function L(ee){d.count>=Gc||(C(ee,p),d.setMatrixAt(d.count,m.compose(p,x.identity(),w.set(1,1,1))),d.setColorAt(d.count,b),d.count++,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}function q(ee,j,Z,ce){C(j,p),C(Z,_),y.subVectors(_,p),v.copy(p).addScaledVector(y,ce/2),x.setFromUnitVectors(g,y.normalize()),u.setMatrixAt(ee,m.compose(v,x,w.set(1,ce,1))),u.instanceMatrix.needsUpdate=!0}function D(){for(let ee=0;ee<60;ee++){let j=Is.map(ce=>Math.floor(Math.random()*ce));if(!G(j))continue;let Z=Hp.filter(ce=>G(W(j,ce)));if(Z.length)return b.set(Wp[Math.floor(Math.random()*Wp.length)]),f.add(fh(...j)),L(j),S={cell:j,dir:Z[Math.floor(Math.random()*Z.length)],run:0,life:25+Math.floor(Math.random()*45)},!0}return!1}function B(){f.clear(),u.count=d.count=0,S=null,E=0,M=0,R=!1}function V(){let ee=W(S.cell,S.dir);if(f.add(fh(...ee)),S.cell=ee,S.run++,--S.life<=0){L(ee),S=null;return}let j=G(W(ee,S.dir)),Z=Hp.filter(ce=>ce[0]*S.dir[0]+ce[1]*S.dir[1]+ce[2]*S.dir[2]===0&&G(W(ee,ce)));if(!(j&&(S.run<2||Math.random()>.28||!Z.length))){if(!Z.length){L(ee),S=null;return}L(ee),S.dir=Z[Math.floor(Math.random()*Z.length)],S.run=0}}function K(ee){if(M>0){M-=ee,M<=0&&B();return}if(!S&&(u.count>=o_||!D())){M=1.6;return}for(E+=ee*a_;E>=1&&S;)if(E-=1,q(u.count,S.cell,W(S.cell,S.dir),1),u.setColorAt(u.count,b),u.instanceColor.needsUpdate=!0,u.count++,V(),!S||u.count>=Gc-1){E=0;break}R=!!S,S&&(q(u.count,S.cell,W(S.cell,S.dir),Math.max(E,.001)),u.setColorAt(u.count,b),u.instanceColor.needsUpdate=!0,u.count++)}return{power(ee){n.color.set(ee?16777215:0)},restart:B,render(ee,j,Z,ce){if(!i||!ce||j.distanceTo(r)>7||j.z<r.z||(T<0&&(T=Z),Z-T<1/31))return;let $=Math.min(.1,Z-T);T=Z,R&&(u.count--,R=!1),K($);let J=ee.getRenderTarget();ee.setRenderTarget(t),ee.render(o,a),ee.setRenderTarget(J)}}}var ph="https://bensonperry.com/",qp=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",hour12:!0});function Yp(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function tn(s,e,t,n,i,r,o){s.font=i,s.fillStyle=r;let a=String(e||"");if(o&&s.measureText(a).width>o){for(;a&&s.measureText(a+"\u2026").width>o;)a=a.slice(0,-1);a+="\u2026"}return s.fillText(a,t,n),s.measureText(a).width}function Xc(s,e,t,n){let i=Yp(t,n),r=new Si(i.canvas);r.colorSpace=xt,r.anisotropy=4;let o=new kt({map:r,toneMapped:!1});return s.get(e)?.traverse(a=>{a.isMesh&&(a.material=o)}),{ctx:i,material:o,refresh(){r.needsUpdate=!0},power(a){o.color.set(a?16777215:0)}}}async function Wc(s,e=!1){let t=await fetch(new URL(s,ph),{cache:"no-cache",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw new Error(String(t.status));return e?t.text():t.json()}async function dh(s){if(!/^data:image\/(jpeg|png|webp);base64,/.test(s))return null;let e=new Image;e.src=s;try{return await e.decode(),e}catch{return null}}async function c_(s){let e=new Image;e.crossOrigin="anonymous",e.src=s;try{return await e.decode(),e}catch{return null}}var Hc=new Map;function l_(s){if(!/^https:\/\/open\.spotify\.com\//.test(s||""))return Promise.resolve(null);if(!Hc.has(s)){let e="https://open.spotify.com/oembed?url="+encodeURIComponent(s);Hc.set(s,fetch(e,{signal:AbortSignal.timeout(12e3)}).then(t=>t.ok?t.json():null).then(t=>t?.thumbnail_url?c_(t.thumbnail_url.replace("ab67616d00001e02","ab67616d0000b273")):null).catch(()=>null).then(t=>(t||Hc.delete(s),t)))}return Hc.get(s)}async function u_(){let s=document.createElement("template");s.innerHTML=await Wc("/",!0);let e=r=>Array.from(s.content.querySelectorAll(r)),t=r=>e(r).map(o=>{let a=o.textContent.trim(),c=o.getAttribute("href"),l=new URL(c,ph);return l.pathname.startsWith("/cdn-cgi/l/email-protection")&&(l.href="mailto:benson.perry@gmail.com"),{label:a,href:l.href}}).filter(o=>/^(https:|mailto:)/.test(o.href)),n=r=>Promise.all(e(r+" .album-wrap").slice(0,5).map(async o=>({href:o.getAttribute("href"),title:o.querySelector("img")?.alt,artist:o.querySelector(".album-tip span:last-child")?.textContent,cover:await dh(o.querySelector("img")?.getAttribute("src"))}))),i=new Map;return await Promise.all(e("#league-recent img").map(async r=>{i.set(r.alt,await dh(r.getAttribute("src")))})),{nav:t("header nav a"),projects:t(".project-name a"),thoughts:t(".thoughts-section li a"),recent:await n("#spotify-recent"),repeat:await n("#spotify-top"),champions:i}}function h_(s,e,t){let n=s.createLinearGradient(0,0,110,675);n.addColorStop(0,"#19372e"),n.addColorStop(.55,"#111815"),n.addColorStop(1,"#080a0a"),s.fillStyle=n,s.fillRect(0,0,1200,675),s.fillStyle="#47da83",s.beginPath(),s.arc(65,49,21,0,Math.PI*2),s.fill(),s.strokeStyle="#122d22",s.lineWidth=3;for(let i=0;i<3;i++){let r=43+i*7;s.beginPath(),s.moveTo(51+i*2,r),s.quadraticCurveTo(67,r-5,79-i*2,r+3),s.stroke()}tn(s,t?.app==="spotify"?"listening \xB7 spotify":"recent listens \xB7 spotify",100,60,"bold 34px Arial","#f7f9f7"),tn(s,"on repeat",45,383,"bold 32px Arial","#f7f9f7");for(let[i,r]of[[88,e.recent],[408,e.repeat]])r.forEach((o,a)=>{let c=45+a*230;o.cover&&s.drawImage(o.cover,c,i,183,183),tn(s,o.title,c,i+209,"bold 21px Arial","#ffffff",212),tn(s,o.artist,c,i+233,"18px Arial","#bac4c0",217)})}function f_(s,e,t){s.fillStyle="#091322",s.fillRect(0,0,1200,675),tn(s,"recent games",45,62,"bold 37px Georgia","#efc877"),tn(s,"league of legends",836,61,"bold 34px Georgia","#f5ede4");let n=Math.max(1,...e.map(i=>i.damage||0));e.forEach((i,r)=>{let o=91+r*112,a=i.win?"#77ddcf":"#ed9388";s.fillStyle=i.win?"#102c34":"#30212b",s.fillRect(42,o,1116,102);let c=t.get(i.champion);c&&s.drawImage(c,55,o+10,82,82),tn(s,i.champion,160,o+44,"bold 29px Georgia","#f8ede2",275),tn(s,i.queue,160,o+77,"22px Arial","#a7bac9",275),tn(s,i.win?"win":"loss",450,o+44,"bold 27px Arial",a),tn(s,i.minutes+" min",450,o+77,"20px Arial","#a7bac9"),tn(s,[i.kills,i.deaths,i.assists].join(" / "),626,o+62,"bold 29px monospace","#f8ede2"),tn(s,Number(i.damage).toLocaleString("en-US")+" damage",901,o+46,"22px Arial","#e8e7e2"),s.fillStyle=a,s.fillRect(901,o+64,216*i.damage/n,7)})}function d_(s){let e=Xc(s,"tv",1200,675),t=["spotify","league","fireplace","off"],n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.preload="none",n.src="./assets/fireplace.mp4";let i=new no(n);i.colorSpace=xt;let r=e.material.map,o=0,a=!1;function c(){a||t[o]==="fireplace"?n.play().catch(()=>{}):n.pause()}return{fire:i,project(l){a=l,c()},mode:()=>t[o],next(){o=(o+1)%t.length;let l=t[o]==="fireplace";e.material.map=l?i:r,e.material.needsUpdate=!0,c()},draw(l,h,u){t[o]!=="fireplace"&&(t[o]==="spotify"&&h_(e.ctx,l,u),t[o]==="league"&&f_(e.ctx,h,l.champions),t[o]==="off"&&(e.ctx.fillStyle="#060809",e.ctx.fillRect(0,0,1200,675)),e.refresh())}}}function p_(s){let e=Xc(s,"tidbyt",320,160),t=Yp(64,32),n=e.ctx,i={ocean:"#17579b",ember:"#af3918",aurora:"#0b925f",lavender:"#9262db",forest:"#36732a",mono:"#6a707b",sunset:"#c53553"},r=Object.keys(i),o,a=0,c=.9;return{async poll(){let l=await Wc("https://apt-tidbyt-live.bensonperry.workers.dev/latest");if(!l.ok)return;let h=await dh("data:image/png;base64,"+l.fgPngBase64);h&&(o=h);let u=l.styles?.filter(d=>Object.hasOwn(i,d));return u?.length&&(r=u),c=Math.max(.35,Math.min(1,(l.brightness||90)/100)),l.presence},next(){a++},draw(l){let h=r[(Math.floor(Date.now()/15e3)+a)%r.length],u=31+18*Math.sin(.65*l),d=16+12*Math.cos(.41*l),f=t.createRadialGradient(u,d,0,u,d,39);f.addColorStop(0,i[h]),f.addColorStop(1,"#030815"),t.fillStyle=f,t.fillRect(0,0,64,32),o?(t.globalCompositeOperation="screen",t.drawImage(o,0,0,64,32),t.globalCompositeOperation="source-over"):tn(t,qp.format(new Date),2,20,"bold 11px monospace","white",61),n.fillStyle="#030406",n.fillRect(0,0,320,160),n.imageSmoothingEnabled=!1,n.globalAlpha=c,n.drawImage(t.canvas,0,0,320,160),n.globalAlpha=1;for(let m=0;m<320;m+=5)n.fillRect(m,0,1,160);for(let m=0;m<160;m+=5)n.fillRect(0,m,320,1);e.refresh()}}}function m_(s,e){let t=qp.format(e).split(" ")[0].padStart(5),n=s.ctx;n.fillStyle="#06090c",n.fillRect(0,0,256,106);let i=[63,6,91,79,102,109,125,7,127,111],r="#b5e9ff";n.fillStyle=r,n.shadowBlur=8,n.shadowColor="#55adff";for(let o=0;o<t.length;o++){let a=[17,67,124,148,198][o],c=t[o];c===":"?e.getSeconds()%2===0&&(n.fillRect(a,35,8,8),n.fillRect(a,62,8,8)):[[4,0,33,6],[36,5,6,32],[36,42,6,32],[4,73,33,6],[0,42,6,32],[0,5,6,32],[4,36,33,6]].forEach(([h,u,d,f],m)=>{i[c]&1<<m&&n.fillRect(a+h,13+u,d,f)})}s.refresh()}function g_(s){let e=Xc(s,"portraitMonitor",480,832),t=e.ctx,n=`import * as THREE from 'three'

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

requestAnimationFrame(frame)`;return t.fillStyle="#171a24",t.fillRect(0,0,480,832),tn(t,"apartment.js",24,31,"bold 16px monospace","#d5e5fb"),n.split(`
`).forEach((i,r)=>{let o=68+r*22;tn(t,String(r+1),19,o,"15px monospace","#636f82");let a=56;for(let c of i.split(/(\b\w+\b)/)){let l="#becbda";/^(import|from|const|function|for|if|of|new)$/.test(c)?l="#dda1f3":/^[A-Z]/.test(c)?l="#66d6d4":/^\d+$/.test(c)?l="#fac68f":i.includes(c+"(")&&(l="#84b8f6"),a+=tn(t,c,a,o,"16px monospace",l)}}),e.refresh(),e}function jp(s,e,t){let n=d_(s),i=Xp(s,e),r=g_(s),o=p_(s),a=Xc(s,"ovenClock",256,106),c=Gp(s,[["portraitMonitor",460]],e,t);if(e){let v=new Set;for(let y of["tv","tidbyt","ovenClock"])s.get(y)?.traverse(w=>{w.isMesh&&!v.has(w.material)&&(v.add(w.material),Lr(w.material,e))})}let l={recent:[],repeat:[],nav:[],projects:[],thoughts:[],champions:new Map},h=[],u,d=!0,f=0,m=0,x=0,g=-1,p=()=>n.draw(l,h,u);function _(){u_().then(v=>{if(!v.projects.length&&!v.recent.length)return;l=v,p();let y=[...v.recent,...v.repeat];Promise.all(y.map(async w=>{let b=await l_(w.href);b&&(w.cover=b)})).then(()=>{l===v&&p()})}).catch(()=>{}),Promise.allSettled([Wc("/league-history.json"),Wc("/league-client-history.json")]).then(([v,y])=>{let w=[...v.value?.recent||[],...y.value?.games||[]];if(!w.length)return;let b=new Map(w.map(S=>[String(S.gameId),S]));h=Array.from(b.values()).sort((S,E)=>E.startedAt-S.startedAt).slice(0,5),p()})}return p(),{getMode:n.mode,fire:n.fire,project:n.project,sites:c,getPresence:()=>u,draw(v,y,w){i.render(v,y.position,w,d)},setMonitors(v){d=v,i.power(v),r.power(v)},activate(v,y){switch(v){case"tv":case"remote":return n.next(),p(),!0;case"tidbyt":return o.next(),x=0,!0;case"monitor":return!d||!y?!1:(i.restart(),!0);case"portraitMonitor":return!d||!y?!1:(c.click(v,y)||window.open(ph,"_blank","noopener,noreferrer"),!0);default:return!1}},update(v,y=0){v>=f&&(f=v+60,_()),v>=m&&(m=v+30,o.poll().then(w=>{w&&w.app!==u?.app&&n.draw(l,h,w),w&&(u=w)}).catch(()=>{})),y<1.5&&v>=x&&(x=v+.14,o.draw(v)),g!==Math.floor(v)&&(g=Math.floor(v),m_(a,new Date))}}}var Ps=s=>"https://is1-ssl.mzstatic.com/image/thumb/"+s+"/600x600bb.jpg",qc=[["Linkin Park","Hybrid Theory","Cure for the Itch","linkin-park-cure-for-the-itch",Ps("Music115/v4/53/a7/7f/53a77fab-c54c-a57b-8130-248fc12d0c80/093624948995.jpg")],["Despised Icon","The Ills of Modern Man","A Fractured Hand","despised-icon-a-fractured-hand",Ps("Music114/v4/c7/dd/79/c7dd799e-5286-992b-5e93-4d5df07655a1/886443596917.jpg")],["As Blood Runs Black","Allegiance","Legends Never Die","as-blood-runs-black-legends-never-die",Ps("Music124/v4/34/ba/87/34ba87f5-8698-4f10-4dae-7533426a83c0/661278232120_cover.jpg")],["Neutral Milk Hotel","In the Aeroplane Over the Sea","In the Aeroplane Over the Sea","neutral-milk-hotel-in-the-aeroplane-over-the-sea",Ps("Music221/v4/12/e3/5c/12e35c39-de5c-b501-3ef0-00f19fb3d513/56627.jpg")],["Catch the Sun","Aspiration","Confession","catch-the-sun-confession",Ps("Music221/v4/05/73/0f/05730f80-fbe8-b1a3-18b2-5bd09c3c96ad/0.jpg")],["Horse the Band","The Mechanical Hand","A Million Exploding Suns","horse-the-band-a-million-exploding-suns","./assets/records/horse-the-band-the-mechanical-hand.jpg"],["Protest the Hero","Kezia","Turn Soonest to the Sea","protest-the-hero-turn-soonest-to-the-sea",Ps("Music128/v4/06/86/3c/06863c0d-aec4-785e-5301-7e54da27ad5c/4050538155617.jpg")],["The Acacia Strain","The Dead Walk","Whoa! Shut It Down","the-acacia-strain-whoa-shut-it-down",Ps("Music1/v4/91/f9/4d/91f94d56-32df-5b53-b286-f569a84e6eea/656191003339.jpg")],["Have Heart","The Things We Carry","The Unbreakable","have-heart-the-unbreakable","./assets/records/have-heart-the-things-we-carry.jpg"]].map(([s,e,t,n,i])=>({artist:s,album:e,song:t,art:i,clip:"./assets/records/"+n+".m4a?v=1"})),x_="https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/9b/e6/bf/9be6bf95-f257-4d59-51ff-b26e22c393e2/MOSH143FDR-PACKSHOT.jpg/1024x1024bb.jpg",Yc=new Map;function mh(s){if(!Yc.has(s)){let e=new Image;e.crossOrigin="anonymous",e.src=s,Yc.set(s,e.decode().then(()=>e,()=>(Yc.delete(s),null)))}return Yc.get(s)}function gh(s){let e=new Si(s);return e.colorSpace=xt,e.anisotropy=8,e}function jc(s,e){let t=s.canvas.width,n=t/2;s.clearRect(0,0,t,t),s.fillStyle="#0b0b0c",s.beginPath(),s.arc(n,n,n,0,Math.PI*2),s.fill();for(let r=n*.36;r<n*.985;r+=1.5){let o=r>n*.94||r>n*.6&&r<n*.61||r>n*.78&&r<n*.79;s.strokeStyle=o?"#18181a":Math.random()<.5?"#121214":"#0d0d0e",s.lineWidth=1,s.beginPath(),s.arc(n,n,r,0,Math.PI*2),s.stroke()}let i=s.createConicGradient(0,n,n);for(let[r,o]of[[0,0],[.1,.07],[.2,0],[.5,0],[.6,.07],[.7,0],[1,0]])i.addColorStop(r,`rgba(255,255,255,${o})`);s.fillStyle=i,s.beginPath(),s.arc(n,n,n*.985,0,Math.PI*2),s.arc(n,n,n*.36,0,Math.PI*2,!0),s.fill(),s.save(),s.beginPath(),s.arc(n,n,n*.34,0,Math.PI*2),s.clip(),e?s.drawImage(e,n-n*.34,n-n*.34,n*.68,n*.68):(s.fillStyle="#c9b48a",s.fillRect(0,0,t,t)),s.restore(),s.fillStyle="#111",s.beginPath(),s.arc(n,n,n*.022,0,Math.PI*2),s.fill()}var Zp=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;function Kp(s,e){let t=s.get("vinyl"),n=t.children[0].material.uniforms.surface,i=n.value;mh(x_).then(E=>{if(!E)return;let T=new Rt(E);T.colorSpace=xt,T.wrapS=i.wrapS,T.wrapT=i.wrapT,T.anisotropy=8,T.needsUpdate=!0,n.value===i&&(n.value=T),i=T});let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=640;let o=gh(r.canvas),a=document.createElement("canvas").getContext("2d");a.canvas.width=a.canvas.height=1024;let c=gh(a.canvas);jc(a,null);let l=new Cn(.148,.148,.0018,96,1);l.rotateX(Math.PI/2);let h=new He(l,[new Ut({color:789517,roughness:.4}),new Ut({map:c,roughness:.36,metalness:.05}),new Ut({map:c,roughness:.36,metalness:.05})]);h.name="vinyl",h.visible=!1,h.rotation.order="XYZ",t.add(h);let u=new Audio;u.preload="auto";let d=v_(qc,{select(E){y(E)},toggle(){x?w():y(f)},close(){d.hide()}}),f=-1,m=-1,x=!1,g=0,p=0,_=0;u.addEventListener("ended",()=>{x=!1,d.state(f,!1)});async function v(E){let T=await mh(qc[E].art);m===E&&(T&&(r.drawImage(T,0,0,640,640),o.needsUpdate=!0,n.value=o),jc(a,T),c.needsUpdate=!0)}function y(E){f=E,x=!0,u.src=qc[E].clip,e.vinyl(u,t.position),u.play().catch(()=>{}),d.state(f,!0)}function w(){x=!1,u.pause(),d.state(f,!1)}function b(){return d.show(f<0?0:f),x||y(f<0?0:f),!0}function S(E){let T=0;if(m!==f?g<.002&&(m=f,v(m)):x&&(T=1),g=T>g?Math.min(T,g+E/1.1):Math.max(T,g-E/.8),e.vinylLevel?.(x&&m===f?et.smoothstep(g,.35,.9):0),_=et.damp(_,g>.45?3.49:0,2.2,E),p-=_*E,d.update(E),h.visible=g>0,!h.visible)return;let M=Zp(Math.min(1,g/.45)),R=Zp(Math.max(0,(g-.45)/.55)),C=.004*Math.sin(performance.now()*.0021)*R;h.position.set(0,.1*M-.03*R+C,-.0095+.27*R),h.rotation.set(-.42*R,0,p)}return{activate:b,update:S,overlay:d.render,picker:d,albums:qc,get out(){return g}}}var Fo={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>',stop:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1"/></svg>',out:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',close:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'};function v_(s,e){let t=s.length,n=new vn,i=new wt(36,1,.1,20);i.position.set(0,.06,2.6),n.add(new xs(16774890,3814448,1.3));let r=new Un(16777215,1.5);r.position.set(1.2,2,3),n.add(r);let o=new He(new Vt(2,2),new Qe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{level:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float level;varying vec2 p;void main(){gl_FragColor=vec4(.02,.018,.016,level*(.62+.3*length(p*vec2(.8,1.))));}"}));o.frustumCulled=!1;let a=new vn;a.add(o);let c=new Ut({color:1841688,roughness:.8}),l=new Qn(.6,.6,.012),h=new Cn(.285,.285,.004,96,1);h.rotateX(Math.PI/2);let u=s.map((D,B)=>{let V=new Ut({color:9078144,roughness:.55}),K=new He(l,[c,c,c,c,V,c]);K.userData.index=B;let ee=document.createElement("canvas").getContext("2d");ee.canvas.width=ee.canvas.height=1024,jc(ee,null);let j=gh(ee.canvas),Z=new He(h,[new Ut({color:789517,roughness:.4}),new Ut({map:j,roughness:.32,metalness:.06}),new Ut({map:j,roughness:.32,metalness:.06})]);Z.position.z=-.012,Z.rotation.order="XYZ";let ce=new Dt;return ce.add(K,Z),n.add(ce),mh(D.art).then($=>{$&&(V.map=new Rt($),V.map.colorSpace=xt,V.map.anisotropy=8,V.map.needsUpdate=!0,V.emissiveMap=V.map,V.emissive.set(16777215),V.needsUpdate=!0,jc(ee,$),j.needsUpdate=!0)}),{item:ce,sleeve:K,disc:Z,art:V,out:0,spin:0,lit:0}}),d=document.createElement("div");d.id="crate",d.hidden=!0,d.innerHTML=`<div class="now"><b></b><span></span></div>
<div class="keys"><button data-play aria-label="stop">${Fo.stop}<span>stop</span></button><a data-spotify target="_blank" rel="noopener"><span>spotify</span>${Fo.out}</a><button data-close aria-label="close">${Fo.close}</button></div>`,document.body.append(d);let f=d.querySelector(".now b"),m=d.querySelector(".now span"),x=d.querySelector("[data-play]"),g=d.querySelector("[data-spotify]"),p=!1,_=0,v=0,y=0,w=0,b=!1,S=D=>(D%t+t+t/2)%t-t/2,E=new vs,T=new ze;function M(D,B=!0){v+=Math.round(S(D-v)),w=(v%t+t)%t,B&&e.select(w)}function R(D){M(w+D)}d.addEventListener("click",D=>{if(D.target.closest("a"))return;let B=D.target.closest("button");if(B){B.dataset.step?R(Number(B.dataset.step)):B.dataset.close!==void 0?e.close():e.toggle();return}if(Math.abs(D.clientX-(C?.x??D.clientX))>30)return;T.set(D.clientX/innerWidth*2-1,-(D.clientY/innerHeight)*2+1),E.setFromCamera(T,i);let V=E.intersectObjects(u.map(ee=>ee.sleeve).concat(u.map(ee=>ee.disc)))[0];if(!V){e.close();return}let K=u.findIndex(ee=>ee.sleeve===V.object||ee.disc===V.object);K===w?e.toggle():M(K)});let C=null;d.addEventListener("pointerdown",D=>{C={x:D.clientX}}),d.addEventListener("pointerup",D=>{if(!C||D.target.closest("button,a"))return;let B=D.clientX-C.x;Math.abs(B)>30&&R(B<0?1:-1)}),d.addEventListener("wheel",D=>{D.preventDefault()},{passive:!1}),addEventListener("keydown",D=>{if(!p||D.altKey||D.metaKey||D.ctrlKey)return;let B=D.key.toLowerCase();if(B==="arrowleft"||B==="a")R(-1);else if(B==="arrowright"||B==="d")R(1);else if(B===" "||B==="enter")e.toggle();else if(B==="escape"||B==="backspace")e.close();else return;D.preventDefault(),D.stopImmediatePropagation()},!0);function O(D){document.pointerLockElement&&document.exitPointerLock(),M(D,!1),y=v,p=!0,d.hidden=!1,document.body.classList.add("crate")}function G(){p=!1,d.hidden=!0,document.body.classList.remove("crate")}function W(D,B){if(b=B,D>=0){let V=s[D];f.textContent=V.song,m.textContent=`${V.artist} \xB7 ${V.album}`,g.href="https://open.spotify.com/search/"+encodeURIComponent(`${V.song} ${V.artist}`),g.setAttribute("aria-label",`${V.song} on Spotify`)}x.innerHTML=B?Fo.stop+"<span>stop</span>":Fo.play+"<span>play</span>",x.setAttribute("aria-label",B?"stop":"play")}function L(D){if(_=et.damp(_,+p,9,D),!(_<.002)){y=et.damp(y,v,7,D);for(let[B,V]of u.entries()){let K=S(B-y),ee=Math.abs(K),j=Math.sign(K),Z=Math.min(ee,1),ce=ee<=1?K*.66:j*(.66+(ee-1)*.2);V.item.position.set(ce-.1*(1-Z)*V.out,0,-.5*Z-.04*Math.max(0,ee-1)),V.item.rotation.y=-j*Z*1.05,V.item.scale.setScalar(.7+.3*_),V.item.visible=ee<4.2,V.out=et.damp(V.out,B===w&&b?1:0,6,D),V.lit=et.damp(V.lit,B===w?1:0,8,D);let $=.03+.97*V.lit;V.art.color.setScalar(V.art.map?$:.54*$),V.art.emissiveIntensity=.45*V.lit,V.spin-=(B===w&&b?3.49:0)*D*V.out,V.disc.visible=V.out>.01,V.disc.position.x=.33*V.out,V.disc.rotation.z=V.spin}i.position.y=.06-(1-_)*.25,o.material.uniforms.level.value=_}}function q(D){if(_<.002)return;let B=D.getSize(new ze);i.aspect=B.x/B.y,i.position.z=Math.max(2.6,2/i.aspect),i.updateProjectionMatrix();let V=D.autoClear;D.autoClear=!1,D.clearDepth(),D.render(a,i),D.clearDepth(),D.render(n,i),D.autoClear=V}return{show:O,hide:G,state:W,update:L,render:q,get open(){return p}}}var y_=[["tissues",-5.252,.51,.039,.22],["candle",-5.119,.484,.053,.75],["hat",-5.908,1.655,1.24,.32],["wooden box",-3.036,1.881,-.734,.43],["cookbooks",-3.305,1.883,-.712,.64],["dish soap",-.962,1.032,.329,.54],["sponge",-1.202,.777,.208,.55],["waste bin",-.606,.165,-.904,.21],["hand soap",.492,.923,-1.105,.56],["toothbrush cup",.046,.911,-1.098,.3],["cleanser",-.028,.891,-1.055,.51],["lotion",-.417,.96,-1.096,.45],["vitamins",-.322,.949,-1.086,.35],["tank tissues",-.211,.946,-1.086,.22],["korken jar",-.218,1.134,-1.084,.6],["books",4.44,.578,1.445,.64],["cards",4.433,.552,1.299,.4],["roller",4.175,.71,1.506,.2],["bedside tissues",5.565,.649,1.5,.22],["wicker basket",2.066,.125,-.514,.24],["mouse",3.066,.776,-.782,.46],["bar tissues",1.742,1.038,.201,.22]];function __(s){let e=0,t=1/0;for(let i=6;i<=16;i++){let r=Math.floor(4096/i),o=0;for(let{geometry:a}of s){let c=a.attributes.uv;for(let l=0;l<c.count;l+=7){let h=4096*c.getX(l)%r,u=4096*(1-c.getY(l))%r;(h<3.5||h>r-3.5||u<3.5||u>r-3.5)&&o++}}o<t&&(t=o,e=i)}let n=4096/Math.floor(4096/e);return(i,r)=>Math.floor(n*i.getX(r))+e*Math.floor(n*(1-i.getY(r)))}var b_=[["toothbrush",[.045,.91,-1.116],[.09,1.06,-1.072],.25]];function Jp(s,e,t){let n=[],i=new P,r=[];for(let a of s.values())for(let c of a.children)c.userData.file==="objects.webp"&&r.push(c);let o=__(r);for(let a of r){let{index:c,attributes:{position:l,uv:h}}=a.geometry,u=0;for(let d=0;d<l.count;){let f=o(h,d),m=new Xe;do m.expandByPoint(i.fromBufferAttribute(l,d++));while(d<l.count&&o(h,d)===f);let x=u;for(;u<c.count&&c.array[u]<d;)u++;let g=m.getCenter(i),p=y_.find(([,v,y,w])=>Math.hypot(g.x-v,g.y-y,g.z-w)<.02);if(!p||u===x)continue;let _=Array.from({length:u-x},(v,y)=>x+y);n.push($p(a,_,m,p[0],p[4],e,t))}}for(let[a,c,l,h]of b_){let u=new Xe(new P(...c),new P(...l));for(let d of s.values())for(let f of d.children){let m=f.geometry;if(f.userData.file==="objects.webp"||!m?.index||(m.boundingBox||m.computeBoundingBox(),!u.intersectsBox(m.boundingBox)))continue;let{index:{array:x},attributes:{position:g}}=m,p=[],_=new Xe;for(let v=0;v<x.length;v+=3){let y=!0;for(let w=0;w<3&&y;w++)y=u.containsPoint(i.fromBufferAttribute(g,x[v+w]));if(y){p.push(v,v+1,v+2);for(let w=0;w<3;w++)_.expandByPoint(i.fromBufferAttribute(g,x[v+w]))}}p.length&&n.push($p(f,p,_,a,h,e,t))}}return n}function $p(s,e,t,n,i,r,o){let a=new P,{index:c,attributes:l}=s.geometry,h=t.getCenter(new P),u=t.getSize(new P),d=.48*Math.min(u.x,u.y,u.z),f=Uint32Array.from(e,E=>c.array[E]),m=new Je;for(let[E,T]of Object.entries(l))m.setAttribute(E,T);m.setIndex(new Ve(f,1)),m.boundingSphere=t.getBoundingSphere(new rt);let x=new Dt,g=new He(m,s.material),p=Math.max(0,u.y/2-d);g.position.copy(h).negate().setY(p-h.y),x.position.copy(h).setY(h.y-p),x.name=n,x.userData.lift=p,x.add(g),x.visible=!1,s.parent.parent.add(x);let _=e[0],v=e.at(-1)+1-_;function y(E){x.visible!==E&&(x.visible=E,e.forEach((T,M)=>{c.array[T]=E?0:f[M]}),c.addUpdateRange(_,v),c.needsUpdate=!0)}for(let E of r)E.getSize(a).length()>u.length()*1.5||(E.getCenter(a).sub(h).divide(u),a.length()<.53&&(E.drifter=x));let w=o(x.position,d);w.lift=p;let b=0,S=0;return{object:x,name:n,density:i,particles:[w],links:[],quiet:0,launch(){y(!0)},restore(){y(!1),x.quaternion.identity(),b=S=0},sync(){let E=Math.min(1,w.immersion*5+(w.sheet?2.5*Math.hypot(w.v.x,w.v.z):0)),T=this.phase+this.age*2.7;b+=(this.age-S)*.31*Math.cos(this.phase)*Math.min(1,Math.hypot(w.v.x,w.v.z)/.12),S=this.age,x.rotation.set(E*(.095*Math.sin(T)+w.v.z*.21),b,E*(.12*Math.cos(T*.75)-w.v.x*.21),"YXZ")}}}var xh=[[-4.397,-.665,.225],[-4.225,-.722,.191],[-4.079,-.752,.16]],M_=new P(0,1,0),Oo=.5,vh=1.86,yh=Math.PI/2,_h=s=>s-2*Math.PI*Math.round(s/(2*Math.PI));function Qp(s,e,t){let n=[];for(let c of s.values())for(let l of c.children)l.userData.file==="objects.webp"&&l.geometry.index&&n.push(l);let i=new P,r=new P,o=xh.map(()=>({parts:[],points:[]}));for(let c of n){let{index:l,attributes:{position:h}}=c.geometry,u=l.array;for(let d=0;d<l.count;d+=3){let f=-1;for(let m=0;m<3;m++){i.fromBufferAttribute(h,u[d+m]);let x=-1,g=1/0;if(xh.forEach(([p,_,v],y)=>{let w=Math.hypot(i.x-p,i.z-_)/v;i.y<v+.012&&w<.56&&w<g&&(g=w,x=y)}),x<0||m&&x!==f){f=-1;break}f=x}f<0||o[f].parts.push(c,d)}}let a=[];return o.forEach(({parts:c},l)=>{if(!c.length)return;let[h,u,d]=xh[l],f=c[0],{index:m,attributes:x}=f.geometry,g=[];for(let pe=1;pe<c.length;pe+=2){let _e=c[pe];g.push(m.array[_e],m.array[_e+1],m.array[_e+2]),m.array[_e+1]=m.array[_e+2]=m.array[_e]}m.needsUpdate=!0;let p=new Xe,_=0,v=0,y=0,w=0,b=1/0,S=-1/0;for(let pe of g)if(i.fromBufferAttribute(x.position,pe),p.expandByPoint(i),i.y>.78*d){let _e=i.x-h,Ee=i.z-u;_+=_e*_e,v+=Ee*Ee,y+=_e*Ee,w++}let E=.5*Math.atan2(2*y,_-v),T=Math.atan2(Math.cos(E),Math.sin(E)),M=new P(Math.cos(E+yh),0,Math.sin(E+yh));for(let pe of g){if(i.fromBufferAttribute(x.position,pe),i.y>.5*d)continue;let _e=(i.x-h)*M.x+(i.z-u)*M.z;b=Math.min(b,_e),S=Math.max(S,_e)}let R=Math.max(.04,.5*(S-b)),C=p.getCenter(new P);C.y=p.min.y+R;let O=p.max.y-C.y,G=new Je;for(let[pe,_e]of Object.entries(x))G.setAttribute(pe,_e);G.setIndex(new Ve(new m.array.constructor(g),1)),G.boundingSphere=p.getBoundingSphere(new rt),G.boundingBox=p.clone();let W="kettlebell:"+l,L=new Dt,q=new He(G,f.material);q.name=W,q.userData={...f.userData},q.position.copy(C).negate(),L.position.copy(C),L.name=W,L.add(q),f.parent.parent.add(L);let D=p.getSize(r);for(let pe of e)pe.getSize(i).length()>D.length()*1.5||(pe.getCenter(i).sub(C).divide(D),i.length()<.6&&(pe.drifter=L));let B=t(L.position,R);B.rest=new P;let V=new ft,K=new ft,ee=new P,j=new P,Z=new P,ce=new ze,$=0,J=0,se=0,ue=0,ge=!1,fe={object:L,name:W,particles:[B],links:[],quiet:0,density:7.2,mass:14,heavy:!0,grip:[150,15],toss:2.4,sound:"clank",restore(){$=J=se=ue=0,ce.set(0,0),ge=!1,L.quaternion.identity()},sync(){ee.set(Math.cos(se),0,-Math.sin(se)),V.setFromAxisAngle(ee,$),K.setFromAxisAngle(M_,ue),L.quaternion.multiplyQuaternions(V,K)},rolling:()=>$>Oo,restless:()=>Math.abs(J)>.05||$>.01&&$<vh-.01,knock(pe,_e){$<.2&&Math.hypot(pe.x,pe.z)>1e-4&&(se=Math.atan2(pe.x,pe.z)),$<Oo&&(J+=_e)},motion(pe,_e,Ee,k,Pe){if(B.p.y<R*.5&&(B.p.y=R,B.v.y=Math.max(0,B.v.y)),_e){ce.x+=(et.clamp(B.v.x*.22,-.4,.4)-ce.x)*Math.min(1,pe*9),ce.y+=(et.clamp(B.v.z*.22,-.4,.4)-ce.y)*Math.min(1,pe*9);let Le=Math.min(.45,ce.length());$+=(Le-$)*Math.min(1,pe*10),Le>.02&&(se=Math.atan2(ce.x,ce.y)),J=0,ge=!1;return}if(j.set(Math.sin(se),0,Math.cos(se)),Z.set(Math.cos(se),0,-Math.sin(se)),Ee){let Le=Math.hypot(B.v.x,B.v.z);if(!ge&&k>.7&&Le>.55&&$<Oo&&(se=Math.atan2(B.v.x,B.v.z),J=Math.max(J,4.6+2.4*Le),j.set(Math.sin(se),0,Math.cos(se)),Z.set(Math.cos(se),0,-Math.sin(se))),ge=!0,$<Oo)J+=(-80*$-5*J)*pe;else{J+=26*pe;let Oe=se+yh-T;Oe=ue+_h(Oe-ue),Math.abs(_h(Oe+Math.PI-ue))<Math.abs(Oe-ue)&&(Oe=ue+_h(Oe+Math.PI-ue)),ue+=(Oe-ue)*Math.min(1,pe*7)}}else ge=!1;if($+=J*pe,$<0&&($=-$,J=-J,se+=Math.PI),$>=vh){if($=vh,J>1.6){Pe("thud",L.position,J*.9);let Le=Math.min(.9,J*.11)*(Math.sin(se*7.3+ue*3.1)>0?1:-1);B.v.x+=Le*Z.x,B.v.z+=Le*Z.z}J=J>.3?-J*.22:0}if(Ee&&$>Oo){let Le=Math.max(.05,O*Math.sin($)),Oe=B.v.x*Z.x+B.v.z*Z.z,Re=B.v.x*j.x+B.v.z*j.z;Oe=Math.sign(Oe)*Math.max(0,Math.abs(Oe)-1.1*pe)*Math.exp(-1.4*pe);let ct=-Oe*pe/Le;se+=ct,ue+=ct,j.set(Math.sin(se),0,Math.cos(se)),Z.set(Math.cos(se),0,-Math.sin(se));let le=Re*Math.exp(-24*pe);B.v.x=Oe*Z.x+le*j.x,B.v.z=Oe*Z.z+le*j.z}}};a.push(fe)}),a}var w_={sound:"clink",density:.82,mass:.9,rolls:!0,top:.016},S_=[["whisky",1.658,-.523,.09,.272],["gin",1.767,-.575,.112,.245],["aperitif",1.845,-.464,.077,.291],["amber",1.66,-.39,.083,.26],["green",1.751,-.413,.081,.274],["cobalt",1.65,-.256,.084,.263],["tequila",1.751,-.285,.096,.235],["ruby",1.846,-.19,.067,.281],["cork carafe",1.655,-.122,.081,.246],["korken",1.758,-.113,.079,.268],["karaff",1.677,.023,.112,.239],["amber small",1.789,.042,.078,.227]].map(([s,e,t,n,i])=>[s,e,t,.956,i,n*.5+.006,{...w_,r:n*.5,top:s.includes("kar")?n*.3:.016}]),T_=[...S_,["shaker",1.78,-.536,.519,.22,.05,{sound:"clank",r:.044,top:.03,rolls:!0,density:.5,mass:.6}],["copper mug",1.696,-.451,.519,.098,.058,{sound:"clank",r:.045,top:.045,density:.6,mass:.4}],["jigger",1.825,-.432,.519,.088,.026,{sound:"clank",r:.02,top:.02,rolls:!0,density:.6,mass:.15}],["broom",-3.625,-.675,0,1.25,.125,{sound:"clatter",r:.06,top:.012,density:.45,mass:.8,grip:.5}],["extinguisher",-3.8,-.774,0,.432,.09,{sound:"clank",r:.07,top:.05,rolls:!0,density:1.6,mass:4,heavy:!0}],["plush",-5.933,.035,.685,.22,.105,{sound:"cloth",r:.075,top:.07,density:.27,mass:.3,soft:!0}],["toilet paper",-.375,-1.084,1.086,.095,.062,{sound:"cloth",r:.05,top:.05,rolls:!0,density:.3,mass:.1,soft:!0}],["angel",-5.92,.229,.818,.04,.027,{sound:"cloth",r:.022,top:.02,density:.5,mass:.06,soft:!0,min:.818}],["angel 2",-5.92,.293,.818,.04,.027,{sound:"cloth",r:.022,top:.02,density:.5,mass:.06,soft:!0,min:.818}],["angel 3",-3.752,-.79,1.06,.09,.04,{sound:"cloth",r:.025,top:.02,density:.5,mass:.06,soft:!0}]],A_=new P(0,1,0),s2=Math.PI/2,E_=9.81;function Bo(s,e){let t=e.map(()=>new Map),n=new P,i=new P,r=new Xe;for(let o of s.values())for(let a of o.children){let c=a.geometry;if(!a.isMesh||!c?.index||a.isReflector||a.userData.flag==="mirror")continue;c.boundingBox||c.computeBoundingBox(),r.copy(c.boundingBox);let l=e.map((d,f)=>d.box.intersectsBox(r)?f:-1).filter(d=>d>=0);if(!l.length)continue;let h=c.index.array,u=c.attributes.position;for(let d=0;d<h.length;d+=3){if(h[d]===h[d+1]&&h[d]===h[d+2])continue;let f=-1,m=1/0;i.set(0,0,0);for(let g=0;g<3;g++)i.add(n.fromBufferAttribute(u,h[d+g]));i.multiplyScalar(1/3);for(let g of l){let p=e[g],_=!0;for(let y=0;y<3&&_;y++)_=p.inside(n.fromBufferAttribute(u,h[d+y]));if(!_)continue;let v=(i.x-p.x)**2+(i.z-p.z)**2;v<m&&(m=v,f=g)}if(f<0)continue;let x=t[f];x.has(a)||x.set(a,[]),x.get(a).push(d)}}return t}function C_(s,e,t,n,i){let r=i*i;return{x:s,z:e,box:new Xe(new P(s-i,t,e-i),new P(s+i,n,e+i)),inside:o=>o.y>=t&&o.y<=n&&(o.x-s)**2+(o.z-e)**2<=r}}function Zc(s,e,t){let n=new Dt,i=new P,r=new Xe;n.name=t,n.position.copy(e);let o=null;for(let[a,c]of s){let{index:l,attributes:h}=a.geometry,u=new l.array.constructor(c.length*3),d=new Xe;c.forEach((x,g)=>{for(let p=0;p<3;p++)u[3*g+p]=l.array[x+p],d.expandByPoint(i.fromBufferAttribute(h.position,l.array[x+p]));l.array[x+1]=l.array[x+2]=l.array[x]}),l.needsUpdate=!0;let f=new Je;for(let[x,g]of Object.entries(h))f.setAttribute(x,g);f.setIndex(new Ve(u,1)),f.boundingBox=d.clone(),f.boundingSphere=d.getBoundingSphere(new rt),r.union(d);let m=new He(f,a.material);m.name=t,m.userData={...a.userData},m.position.copy(e).negate(),n.add(m),o??=a.parent.parent}return{object:n,parent:o,bounds:r}}function em(s,e,t,n=T_){let i=Bo(s,n.map(([,c,l,h,u,d,f])=>C_(c,l,f.min??h-.004,h+u+.012,d))),r=[],o=new P,a=new P;return n.forEach(([c,l,h,u,d,,f],m)=>{if(!i[m].size)return;let x="loose:"+c,g=f.r,p=new P(l,u+g,h),{object:_,parent:v,bounds:y}=Zc(i[m],p,x);v.add(_);let w=Math.max(y.max.y-u,2*g),b=Math.atan2(g,Math.max(.02,.45*w-g))*(f.soft?.8:1),S=Math.acos(et.clamp((f.top-g)/Math.max(w-g,.01),-1,1)),E=1.5*E_/Math.max(w,.08),T=y.getSize(a),M=y.getCenter(new P);for(let J of e)J.getSize(o).length()>T.length()*1.5||(J.getCenter(o).sub(M).divide(T),o.length()<.6&&(J.drifter=_));let R=t(_.position,g);R.rest=new P(0,-Math.min(f.grip??.5,.45*w)*(w>.3?1:0),0);let C=new ft,O=new ft,G=new P,W=new P,L=new P,q=new ze,D=0,B=0,V=0,K=0,ee=!1,j=new an,Z=new P;function ce(J){let se=Math.atan2(J.x,J.z),ue=se,ge=1/0;for(let fe=0;fe<16;fe++){let pe=se+(fe%2?1:-1)*Math.ceil(fe/2)*Math.PI/8;j.origin.set(R.p.x,R.p.y+.02,R.p.z),j.direction.set(Math.sin(pe),0,Math.cos(pe));let _e=w;for(let k of e)k.drifter===_||k.containsPoint(j.origin)||j.intersectBox(k,Z)&&(_e=Math.min(_e,Z.distanceTo(j.origin)));let Ee=Math.abs(fe)+(_e<w*.85?100*(1-_e/w):0);Ee<ge&&(ge=Ee,ue=pe)}return ue}let $={object:_,name:x,particles:[R],links:[],quiet:0,density:f.density,mass:f.mass,heavy:!!f.heavy,sound:f.sound,impact:f.sound,grip:f.heavy?[150,15]:void 0,toss:f.heavy?2.6:f.soft?4.7:3.6,height:w,radius:g,restore(){D=B=V=K=0,q.set(0,0),ee=!1,_.quaternion.identity()},sync(){G.set(Math.cos(V),0,-Math.sin(V)),C.setFromAxisAngle(G,D),O.setFromAxisAngle(A_,K),_.quaternion.multiplyQuaternions(C,O)},axis(J){return J.set(0,1,0).applyQuaternion(_.quaternion)},lying:()=>D>b,rolling:()=>D>b,restless:()=>Math.abs(B)>.05||D>.01&&D<S-.01,tumble(J,se){V=Math.atan2(J.x,J.z),B=se},knock(J,se){D<.2&&Math.hypot(J.x,J.z)>1e-4&&(V=ce(J)),D<b&&(B+=se*(f.heavy?.5:1)*Math.min(1.6,.5/Math.sqrt(w)))},motion(J,se,ue,ge,fe){if(R.p.y<g*.5&&(R.p.y=g,R.v.y=Math.max(0,R.v.y)),se){q.x+=(et.clamp(R.v.x*.18,-.35,.35)-q.x)*Math.min(1,J*9),q.y+=(et.clamp(R.v.z*.18,-.35,.35)-q.y)*Math.min(1,J*9);let pe=Math.min(.35,q.length());D+=(pe-D)*Math.min(1,J*10),pe>.02&&(V=Math.atan2(-q.x,-q.y)),B=0,ee=!1;return}if(W.set(Math.sin(V),0,Math.cos(V)),L.set(Math.cos(V),0,-Math.sin(V)),ue){let pe=Math.hypot(R.v.x,R.v.z);!ee&&ge>.7&&pe>.5&&D<b&&(V=ce(R.v),B=Math.max(B,3+2.2*pe)),ee=!0,D<b?B+=(-E*4*D-6*B)*J:B+=E*Math.max(.25,Math.sin(D))*J}else ee&&(B+=(Math.random()-.5)*2),ee=!1,B*=Math.exp(-.3*J);if(D+=B*J,D<0&&(D=-D,B=-B,V+=Math.PI),D>=S&&(D=S,B>1.4&&fe(f.sound,_.position,Math.min(6,B*.8)),B=B>.4?-B*.2:0),ue&&D>b){let pe=R.v.x*L.x+R.v.z*L.z,Ee=(R.v.x*W.x+R.v.z*W.z)*Math.exp(-20*J);f.rolls?(pe=Math.sign(pe)*Math.max(0,Math.abs(pe)-.5*J)*Math.exp(-.9*J),K-=pe*J/Math.max(.015,(g+f.top)/2)):pe*=Math.exp(-14*J),R.v.x=pe*L.x+Ee*W.x,R.v.z=pe*L.z+Ee*W.z}}};r.push($)}),r}var It=P,Zt=et.clamp,qt=1/120,Mh=Math.PI/180,R_=new It(0,1,0),Kc=new It,I_={kitchen:{x:-1.15,z:.07,w:.213,d:.203,top:.94,lip:[-1,0],x0:-1.48,x1:-.85,z0:-.66,z1:.38},bath:{x:.267,z:-.9,w:.26,d:.169,top:.848,lip:[0,1],x0:-.073,x1:.607,z0:-1.197,z1:-.654}};function Ls(s,e){return{p:s,start:s.clone(),v:new It,old:s.clone(),radius:e}}function P_(s,e){let t=e==="pillow:sofa",n=t?17:[10,9,21,17][Number(e.at(-1))-1],i=t?-15:[2.6,-2,4,-5][Number(e.at(-1))-1],r=new ft().setFromEuler(new Yt(n*Mh,i*Mh,0,"YXZ")),o=r.clone().invert(),a=t?3:5,c=t?.228:.603,l=t?.207:.282,h=t?.069:.084,u=s.position.clone(),d=[],f=[],m=new It,x=new It,g=new It,p=new It,_=new It,v=new Ue,y=new ft,w=new ft,b=[];for(let M=0;M<3;M++)for(let R=0;R<a;R++){let C=new It((R/(a-1)-.5)*c,(M-1)*l/2,0),O=h+(R===(a-1)/2&&M===1?.01:0),G=Ls(C.clone().applyQuaternion(r).add(u),O);G.rest=C,G.offset=new It,d.push(G)}function S(M,R,C){let O=d[M],G=d[R];f.push({a:O,b:G,length:O.p.distanceTo(G.p),strength:C})}for(let M=0;M<d.length;M++){let R=M%a,C=M/a|0;R&&S(M,M-1,.88),C&&S(M,M-a,.88),R&&C&&(S(M,M-a-1,.62),S(M-1,M-a,.62)),R>1&&S(M,M-2,.32),C>1&&S(M,M-2*a,.32)}s.traverse(M=>{if(!M.isMesh)return;let R=M.geometry,C=R.getAttribute("position"),O=C.array.slice();C.setUsage(_t);let G=new Float32Array(C.count*2),W=new Uint8Array(C.count);for(let L=0;L<C.count;L++){p.fromBufferAttribute(C,L).sub(u).applyQuaternion(o);let q=Zt((p.x/c+.5)*(a-1),0,a-1.00001),D=Zt(2*p.y/l+1,0,1.99999);W[L]=Math.floor(D)*a+Math.floor(q),G[2*L]=q%1,G[2*L+1]=D%1}R.computeBoundingSphere(),R.boundingSphere.radius+=.13,R.boundingBox&&R.boundingBox.expandByScalar(.13),b.push({attr:C,rest:O,uv:G,ids:W})});function E(){_.set(0,0,0);for(let M of d)_.add(M.p);_.multiplyScalar(1/d.length),m.subVectors(d[2*a-1].p,d[a].p).normalize(),x.subVectors(d[2*a+1].p,d[1].p),g.crossVectors(m,x).normalize(),x.crossVectors(g,m),y.setFromRotationMatrix(v.makeBasis(m,x,g)).normalize(),s.quaternion.multiplyQuaternions(y,o),s.position.copy(_),w.copy(s.quaternion).invert();for(let M of d)M.offset.subVectors(M.p,_).applyQuaternion(w).add(u).sub(M.start);for(let{attr:M,rest:R,uv:C,ids:O}of b){for(let G=0;G<M.count;G++){let W=O[G],L=C[2*G],q=C[2*G+1],D=d[W].offset,B=d[W+1].offset,V=d[W+a].offset,K=d[W+a+1].offset;p.copy(D).multiplyScalar((1-L)*(1-q)).addScaledVector(B,L*(1-q)).addScaledVector(V,(1-L)*q).addScaledVector(K,L*q),M.setXYZ(G,R[3*G]+p.x,R[3*G+1]+p.y,R[3*G+2]+p.z)}M.needsUpdate=!0}}function T(){s.position.copy(u),s.quaternion.identity();for(let{attr:M,rest:R}of b)M.array.set(R),M.needsUpdate=!0}return{name:e,object:s,particles:d,links:f,sync:E,restore:T,initial:r,active:!1,quiet:0}}function L_(s,e,t){if(!s)return null;let n=s.position.clone(),i=new It,r=new It,o=[];s.traverse(m=>{if(!m.isMesh)return;let{position:x,normal:g}=m.geometry.attributes,p=[];for(let _=0;_<x.count;_++)x.getY(_)>.355||p.push([_,x.getX(_)-n.x,x.getZ(_)-n.z,g.getX(_),g.getZ(_)]);p.length&&o.push({position:x,normal:g,vertices:p})});let a=0,c=1,l=0,h={};function u(){let m=s.rotation.y,x=Math.cos(m),g=Math.sin(m);for(let{position:p,normal:_,vertices:v}of o){for(let[y,w,b,S,E]of v)p.setX(y,n.x+w*x-b*g),p.setZ(y,n.z+b*x+w*g),_.setX(y,S*x-E*g),_.setZ(y,E*x+S*g);p.needsUpdate=_.needsUpdate=!0}}function d(m,x,g){r.subVectors(s.position,m),r.y=0,i.addScaledVector(r.normalize(),x).clampLength(0,2.15),a=Zt(a+g,-14,14)}function f(m){let x=s.position,p=t?.wet&&t.sample(x.x,x.z,h).depth>0?Zt(h.level-.55,0,1.46):0;if(p>0||x.y>n.y){l+=m;let y=.016*Math.sin(3*l);i.y+=((n.y+p+y-x.y)*37-i.y*7)*m,p>0&&(i.x+=m*(Zt(h.vx,-1,1)+.22*Math.sin(l*.68)),i.z+=m*(Zt(h.vz,-1,1)+.27*Math.cos(l*.52)),a+=m*(.31*Math.sin(.87*l)+i.x-i.z))}else if(i.lengthSq()<1e-5&&Math.abs(a)<.006)return;x.addScaledVector(i,m),x.y>1.49&&(x.y=1.49,i.y=0),x.y<=n.y&&(x.y=n.y,i.y=0);let _=Zt(x.x,2.33,3.5),v=Zt(x.z,-.263,.844);_!==x.x&&(i.x*=-.32),v!==x.z&&(i.z*=-.32),x.x=_,x.z=v,s.rotation.y+=a*m,i.multiplyScalar(Math.exp(-3.2*m)),a*=Math.exp(-1.24*m),u()}return{update:f,push:d,position:s.position,activate(m){c=-c,d(m,.89,c*10.4),e("roll",s.position)},reset(){i.set(0,0,0),a=l=0,c=1,s.position.copy(n),s.quaternion.identity(),u()}}}function D_(s,e,t){let n=(...u)=>new Xe(new It(...u.slice(0,3)),new It(...u.slice(3))),i=e.map(u=>n(...u)),r=[];function o(u,d,f=0){let m=s.get(u);m&&r.push({node:m,bounds:d,yaw:f,origin:m.position.clone(),angle:m.rotation.y+f})}if(t){let u=(d,f,m,...x)=>{let g=i.findIndex(({min:p})=>p.x===d&&p.y===f&&p.z===m);g>=0&&i.splice(g,1,...x)};i.push(n(-4.03,.006,.786,-3.7,.354,1.238));for(let[d,f,m]of[[-5.7263,0,-.7],[-5.8551,.34,-.6124],[-5.5802,.358,-.7023],[-5.3018,.34,-.8879],[-5.2951,.385,-.8814],[-5.2935,.42,-.8836],[-5.0505,.34,-.9994],[-5.0463,.371,-.9929],[-5.0414,.424,-.9869]])u(d,f,m);u(-.07,0,-1.205,n(-.073,.004,-1.197,.607,.848,-.654)),u(-.51,0,-1.17,n(-.51,.004,-1.17,-.09,.82,-.945),n(-.49,.004,-.945,-.11,.416,-.45)),u(-3.5,.04,-1.3,n(-3.5,.002,-1.3,-2.86,1.84,-.751),n(-3.5,.002,-.751,-3.45,1.84,-.6),n(-2.91,.002,-.751,-2.86,1.84,-.6)),u(-5.58,.175,-.05,n(-5.58,.175,-.05,-4.96,.442,.56),n(-4.96,.175,-.05,-4.36,.442,.098),n(-4.96,.175,.098,-4.36,.295,.56),n(-4.96,.295,.51,-4.36,.405,.53),n(-4.41,.295,.098,-4.39,.405,.53)),u(-4.7487,.446,.3077),u(-4.6327,.446,.3951),u(5.7604,.265,-.5674,n(5.76,.265,-.567,7.33,.618,1.492)),u(5.6828,.2794,-.6553,n(5.71,.279,-.628,7.38,.682,.985)),u(5.6911,.5927,.4375,n(5.79,.682,.77,7.3,.735,1.016)),u(-4.81,.45,.8426,n(-4.78,.49,1.246,-4.31,.94,1.5)),u(.672,.38,-.4705,n(.677,.022,-1.2,.751,.481,.24),n(.707,.06,-1.209,1.395,.153,.257));for(let[d,f,m,x,g,p,_,v]of t.obbs){let y=d===-5.34&&m===-.74?[n(-x,.147,-p,x,.572,p),...[-.535,.535].flatMap(w=>[-.15,.15].map(b=>n(w-.02,0,b-.02,w+.02,.15,b+.02)))]:[n(-x,f,-p,x,g,p)];r.push({origin:new It(d,0,m),angle:Math.atan2(v,_),bounds:y})}}for(let u=0;u<3;u++)o("drawer:"+u,[n(-.152,-.132,-.48,.152,.132,.026)]);o("closetL",[n(-.393,.014,.002,-.003,2.074,.038)]),o("closetR",[n(.003,.014,.002,.393,2.074,.038)]),o("bathDoor",[n(0,.019,-.015,.572,2.088,.054)]);for(let[u,d]of[["freezer",.255],["fridge",.629]])o(u,[n(-.62,-d,-.044,0,d,.028),n(-.544,-d,-.158,-.076,d,-.044)]);let a=s.get("lift");a&&o("lift",[n(-4.954,.406,.106,-4.36,.442,.56),n(-4.742,.443,.312,-4.623,.539,.411)].map(u=>u.translate(a.position.clone().negate()))),o("shower",[n(-.037,-1.627,-.71,.038,-.043,0)]),o("chair",[n(-.3,0,-.3,.3,.124,.3),n(-.052,.12,-.052,.052,.42,.052),n(-.274,.389,-.224,.274,.54,.266),n(-.247,.49,-.312,.247,1.07,-.137),n(-.162,1.07,-.37,.162,1.31,-.154)],143*Mh);let c=r.filter(u=>u.node);for(let u of r){u.c=Math.cos(u.angle),u.s=Math.sin(u.angle),u.reach2=0;for(let{min:d,max:f}of u.bounds){let m=Math.max(-d.x,f.x),x=Math.max(-d.z,f.z);u.reach2=Math.max(u.reach2,(Math.hypot(m,x)+.15)**2)}}function l(u){let d=!1;for(let f of c){let{node:m,origin:x}=f,g=m.rotation.y+f.yaw,p=m.name==="shower"?-.71*m.scale.z:null;f.moved=x.distanceToSquared(m.position)>1e-12||Math.abs(g-f.angle)>1e-6||p!==null&&Math.abs(f.bounds[0].min.z-p)>1e-6,f.vx=(m.position.x-x.x)/(u*qt),f.vz=(m.position.z-x.z)/(u*qt),f.moved&&(d=!0,x.lerp(m.position,1/u),f.angle+=(g-f.angle)/u,f.c=Math.cos(f.angle),f.s=Math.sin(f.angle),p!==null&&(f.bounds[0].min.z+=(p-f.bounds[0].min.z)/u))}return d}let h=i.filter((u,d)=>{if(d<49)return!0;let{x:f,y:m,z:x}=u.getSize(new It);return m<.06&&f>.45&&x>.19||m>.4&&f>.26&&x>.29&&u.min.y<2.2&&u.max.z<0});return{solids:i,frames:r,moving:c,advance:l,blockers:h}}function bh(s,e,{origin:t,c:n,s:i}){let r=e.x-t.x,o=e.z-t.z;return s.set(r*n-o*i,e.y-t.y,r*i+o*n)}function tm(s,e,t,n,i,r,o){let a=L_(s.get("chair"),n,r),c=[],l=s.get("ball"),h=new It,u=new It,d=new It,f=new It,m=new It,x=new ft,g=new an,{solids:p,frames:_,moving:v,advance:y,blockers:w}=D_(s,t,i),b=Array.from({length:32},(z,F)=>{let ne=F*.5-7;return p.filter(ae=>ae.min.x<=ne+.65&&ae.max.x>=ne-.15)});for(let[z,F]of s)z.startsWith("pillow:")&&c.push(P_(F,z));let S;if(l){let z=Ls(l.position,.11);S={name:"ball",object:l,particles:[z],links:[],active:!1,quiet:0,sync(){},restore(){l.quaternion.identity()}},c.push(S)}o&&r&&c.push(...Jp(o,p,Ls));let E=o?Qp(o,p,Ls):[];for(let z of E)s.set(z.name,z.object);c.push(...E);let T=o?em(o,p,Ls):[];for(let z of T)s.set(z.name,z.object);c.push(...T);let M=[...E,...T],R={},C=[];function O(z){for(let F of C){let{pool:ne,x:ae,z:X,w:he,d:ve,lip:Se}=F;if(ne.volume<=0||ne.submerged||Math.abs(z.p.x-ae)>he||Math.abs(z.p.z-X)>ve)continue;let ye=.32*F.rush;return R.level=ne.level+.014*F.rush,R.depth=ne.level-ne.floor,R.vx=Se[0]*ye,R.vz=Se[1]*ye,R.pool=ne,!0}return!1}function G(z){R.pool=null;let F=O(z)?R:r.sample(z.p.x,z.p.z,R),ne=z.lift||0;return F.depth>0?Zt(.5+(F.level-z.p.y-ne)/(2*(z.radius+ne)),0,1):0}function W(z,F){z.sheet=null;for(let ne of C){if(ne.rush<=0)continue;let{x0:ae,x1:X,z0:he,z1:ve,top:Se,lip:ye}=ne,{x:Ne,y:Y,z:we}=z.p;if(Ne<ae||Ne>X||we<he||we>ve||Y<Se||Y>Se+z.radius+.1)continue;let Me=F.phase+F.age*1.7,Ae=ne.rush*(.34+.08*Math.sin(Me)),be=Ne-ne.x,xe=we-ne.z,Be=Math.hypot(be,xe)||1;be=ye[0]+.45*be/Be+.12*Math.cos(Me),xe=ye[1]+.45*xe/Be+.12*Math.sin(.8*Me);let Te=Math.hypot(be,xe);return z.sheet={vx:Ae*be/Te,vz:Ae*xe/Te},z.sheet}return null}function L(z){let F=!1;for(let ne of C){let{pool:ae}=ne;ne.spilling=ae.spill>1e-7?ne.spilling+z:0;let X=ne.spilling>.8?Math.min(1,ae.spill/(.6*ne.flow)):0;ne.rush+=(X-ne.rush)*Math.min(1,z*(X>ne.rush?1.5:.6)),ne.rush<.01&&(ne.rush=0),(ae.volume>0||ne.rush>0)&&(F=!0)}return F}let q=new ft,D=new ft,B=new ft().setFromAxisAngle(R_,Math.PI),V=!1,K=null,ee=.9,j=0,Z=0,ce=0,$=0,J=!1;function se(z){if(!(z.launch&&!z.object.visible)){if(!z.active&&z!==S&&!z.launch){for(let F=0;F<6;F++)U(z);for(let F of z.particles)F.old.copy(F.p),F.v.set(0,0,0)}z.active=!0,z.quiet=0}}function ue(z){if(K)return!1;if(z==="chair"&&a)return a.activate(e.position),!0;let F=c.find(ne=>ne.name===z);if(!F||F.launch)return!1;if(se(F),F===S){e.getWorldDirection(h),h.y=0;let ne=S.particles[0].v;ne.addScaledVector(h.normalize(),4.25),ne.y=Math.max(1.48,ne.y+1.48),ne.clampLength(0,7.5),F.impactUntil=Z+.9,$=.28,n("kick",l.position)}else K=F,F.lifted=Z,F.initial?(q.multiplyQuaternions(F.object.quaternion,F.initial),V=f.set(0,0,1).applyQuaternion(q).dot(e.getWorldDirection(h))>0):(q.copy(e.quaternion),V=!1),ee=.9,n(F.sound||"cloth",F.object.position);return!0}function ge(z,F=Kc){if(!K)return!1;e.getWorldDirection(h);for(let ne of K.particles)ne.v.copy(F||Kc).multiplyScalar(z?.45:.22),z&&(ne.v.addScaledVector(h,K.toss??4.7),ne.v.y+=1.02+ne.rest.x*1.8),ne.v.clampLength(0,7.5);return K.impactUntil=z?Z+.8:0,se(K),n(K.sound||"cloth",K.object.position),K=null,!0}function fe(){K=null,J=!1;for(let z of C)z.rush=z.spilling=0;ce=$=j=Z=0;for(let z of c){for(let F of z.particles)F.immersion=0,F.p.copy(F.start),F.old.copy(F.start),F.v.set(0,0,0);z.restore(),z.age=z.nextWave=0,z.active=!1,z.impactUntil=0}a?.reset()}let pe=new It,_e=new an;function Ee(z,F,ne){return F.drifter?.visible||!z.intersectBox(F,f)?ne:Math.min(ne,Math.max(.18,f.distanceTo(z.origin)-.136))}function k(){e.getWorldDirection(h),g.set(e.position,h);let z=ee;for(let F of p)z=Ee(g,F,z);for(let F of _){bh(_e.origin,g.origin,F),_e.direction.set(h.x*F.c-h.z*F.s,h.y,h.x*F.s+h.z*F.c);for(let ne of F.bounds)z=Ee(_e,ne,z)}d.copy(e.position).addScaledVector(h,z),D.copy(e.quaternion),V&&D.multiply(B)}function Pe(z,F,ne){if(F.drifter?.visible)return;let{p:ae,radius:X}=z,{min:he,max:ve}=F,Se=ne?bh(pe,ae,ne):ae;if(Se.x+X<=he.x||Se.x-X>=ve.x||Se.y+X<=he.y||Se.y-X>=ve.y||Se.z+X<=he.z||Se.z-X>=ve.z)return;f.copy(Se).clamp(he,ve).sub(Se);let ye=f.length();if(ye>=X)return;if(ye<1e-8){let Y=Math.min(Se.x-he.x,ve.x-Se.x),we=Math.min(Se.y-he.y,ve.y-Se.y),Me=Math.min(Se.z-he.z,ve.z-Se.z),Ae=Math.min(Y,we,Me);Ae===Y?f.set(Se.x-he.x===Y?1:-1,0,0):Ae===we?f.set(0,Se.y-he.y===we?1:-1,0):f.set(0,0,Se.z-he.z===Me?1:-1),ye=-Ae}else f.multiplyScalar(1/ye);if(ne&&f.set(f.x*ne.c+f.z*ne.s,f.y,f.z*ne.c-f.x*ne.s),ae.addScaledVector(f,ye-X),z===Oe){z.displaced=!0;let Y=z.v.dot(f);Y>0&&z.v.addScaledVector(f,-Y);return}f.y<-.48&&(z.ground=!0,z.support=ne);let Ne=z.v.dot(f);Ne>z.speed&&(z.speed=Ne,z.hit.copy(f))}function Le(z){let F=b[Zt(Math.floor((z.p.x+7)*2),0,b.length-1)];for(let ne of F)Pe(z,ne);for(let ne of _){let ae=z.p.x-ne.origin.x,X=z.p.z-ne.origin.z;if(!(ae*ae+X*X>ne.reach2))for(let he of ne.bounds)Pe(z,he,ne)}}let Oe=Ls(e.position,.133);function Re(z,F,ne=Kc){let ae=Math.max(1,Math.ceil(F.length()/.065));Oe.p=z,Oe.v=ne;for(let X=0;X<ae;X++)z.addScaledVector(F,1/ae),Oe.displaced=!1,Le(Oe),Oe.displaced&&Le(Oe),z.x=Zt(z.x,-6.01,7.665),z.y=Zt(z.y,.14,2.67),z.z=Zt(z.z,-1.21,z.x>4?1.49:1.47)}function ct(z){for(let F of v)if(F.moved)for(let ne of z.particles){bh(pe,ne.p,F);for(let ae of F.bounds)if(ae.distanceToPoint(pe)<ne.radius+.025)return!0}return!1}function le(z,F){if(!(K&&(z===K||F===K)&&Z-K.lifted<.32))for(let ne of z.particles)for(let ae of F.particles){let X=ne.radius+ae.radius,he=ne.p.distanceToSquared(ae.p);if(he>=X*X||he<1e-10)continue;let ve=Math.sqrt(he);f.subVectors(ne.p,ae.p).multiplyScalar(1/ve);let Se=z===K?.12:F===K?.88:(F.mass||1)/((z.mass||1)+(F.mass||1)),ye=ae.v.dot(f)-ne.v.dot(f),Ne=ye*Math.min(1.6,Math.sqrt(((z===K?0:F.mass)||1)/(z.mass||1)));z.knock&&z!==K&&Ne>2.4&&(se(z),z.knock(f,Ne*1.3));let Y=ye*Math.min(1.6,Math.sqrt(((F===K?0:z.mass)||1)/(F.mass||1)));F.knock&&F!==K&&Y>2.4&&(se(F),F.knock(m.copy(f).negate(),Y*1.3)),ye>1.25&&(!z.active||!F.active)&&(!z.active&&F.impactUntil>Z&&se(z),!F.active&&z.impactUntil>Z&&se(F),f.subVectors(ne.p,ae.p).normalize());let we=Math.min(X-ve,.004);z.active&&ne.p.addScaledVector(f,we*(F.active?Se:1)),F.active&&ae.p.addScaledVector(f,-we*(z.active?1-Se:1)),f.y>.6&&(ne.ground=!0),f.y<-.6&&(ae.ground=!0)}}c.forEach((z,F)=>{z.phase=F*2.4,z.age=z.nextWave=0,z.density??=z===S?.15:.34;for(let ne of z.particles)ne.hit=new It,ne.immersion=0});function H(z,F){let ne=G(z),{v:ae,p:X}=z;if(ne>0){let he=Math.hypot(ae.x,ae.z),ve=!z.immersion&&ae.y<-.6;if((ve||he>.28)&&Z>=F.nextWave&&(R.pool?R.pool.impact(X.x,X.z,ve?Math.min(.5,-ae.y*.2):.08,z.radius*1.6+.01):r.disturb(X.x,X.z,ve?Math.min(.42,-ae.y*.1):Math.min(.12,he*.075)),F.nextWave=Z+.16),F!==K){let Se=Math.min(1,ne*6)*(F.heavy?.04:1),ye=F.phase+F.age*.52,Ne=R.pool?.08:1,Y=Zt(R.vx,-1.6,1.6)+Ne*.17*Math.cos(ye),we=Zt(R.vz,-1.6,1.6)+Ne*(.18*Math.sin(.81*ye)-.12*X.z);ae.x+=(Y-ae.x)*qt*3*Se,ae.z+=(we-ae.z)*qt*3*Se;let Me=1+.09*Math.sin(F.phase+F.age*3.6);ae.y+=qt*(9.81*Math.min(3,Me*ne/F.density)-ae.y*6*Se)}}z.immersion=ne}let I=[385,29];function A(z){z.age+=qt,z.forces?.(qt,K===z);for(let F of z.particles){if(F.old.copy(F.p),F.ground=!1,F.support=null,F.speed=0,K===z){f.copy(F.rest).applyQuaternion(q).add(d).sub(F.p);let[ne,ae]=z.grip||I;F.v.addScaledVector(f,qt*ne).multiplyScalar(Math.exp(-qt*ae))}else F.v.y-=9.81*qt,F.v.multiplyScalar(z===S?.999:.996);J?(H(F,z),W(F,z)):F.sheet=null,F.p.addScaledVector(F.v.clampLength(0,8),qt)}}function U(z){for(let{a:F,b:ne,length:ae,strength:X}of z.links){f.subVectors(ne.p,F.p);let he=.5*X*(1-ae/Math.max(f.length(),1e-5));F.p.addScaledVector(f,he),ne.p.addScaledVector(f,-he)}z.constrain?.();for(let F of z.particles)Le(F)}function te(z){let F=z===S,ne=!1,ae=0;for(let X of z.particles){if(X.v.subVectors(X.p,X.old).multiplyScalar(1/qt),X.speed>.58){let ye=F?.62:z.heavy?.04:.075;X.v.addScaledVector(X.hit,-X.speed*ye-X.hit.dot(X.v)),X.speed>(z.heavy?.75:1.28)&&z!==K&&Z>ce&&(ce=Z+.13,n(F?"bounce":z.impact||(z.heavy?"thud":"bump"),X.p,X.speed))}z.motion?.(qt,z===K,X.ground,X.speed,n);let he=X.sheet||X.support,ve=he?.vx||0,Se=he?.vz||0;if(X.ground&&z.rolling?.())ne=!0;else if(X.ground){ne=!0;let ye=F?.011:.163;X.v.x+=(ve-X.v.x)*ye,X.v.z+=(Se-X.v.z)*ye}if(X.v.clampLength(0,7.5),F){u.set(X.v.z-Se,0,ve-X.v.x);let ye=u.length()*qt/X.radius;ye>1e-7&&l.quaternion.premultiply(x.setFromAxisAngle(u.normalize(),ye))}ae=Math.max(ae,X.v.lengthSq())}if(z.quiet=ne&&ae<.0025&&!z.particles.some(X=>X.sheet)&&!z.restless?.()?z.quiet+qt:0,z!==K&&z.quiet>.22){z.active=!1;for(let X of z.particles)X.v.set(0,0,0)}}function Q(){Z+=qt,K&&q.slerp(D,.12);for(let z of c)z.active&&A(z);for(let z=0;z<4;z++){for(let F=0;F<c.length;F++){let ne=c[F];if(!(ne.launch&&!ne.object.visible))for(let ae=F+1;ae<c.length;ae++){let X=c[ae];X.launch&&!X.object.visible||!(ne.active||X.active)||ne.object.position.distanceToSquared(X.object.position)>1.27||le(ne,X)}}for(let F of c)F.active&&U(F)}for(let z of c)z.active&&(z.changed=!0,te(z))}function ie(z,F=Kc){let ne=Zt(z,0,.066);if($-=ne,$<=0&&F&&F.lengthSq()>.012&&(a&&e.position.y<1.45&&(m.subVectors(a.position,e.position),m.y=0,m.lengthSq()<.258&&m.dot(F)>0&&(a.push(e.position,Math.min(1.35,F.length()*.66),m.x*F.z-m.z*F.x),$=.18)),l&&(m.subVectors(l.position,e.position),m.lengthSq()<.094&&m.dot(F)>0))){se(S);let ae=S.particles[0].v;ae.addScaledVector(F,1.2).clampLength(0,5),ae.y=Math.max(ae.y,.84),S.impactUntil=Z+.7,$=.27,n("kick",l.position)}if($<=0&&F&&F.lengthSq()>.012)for(let ae of M){if(ae===K||(m.subVectors(ae.object.position,e.position),ae.height>.5&&(m.y=Math.max(0,Math.abs(m.y)-ae.height*.8)),m.lengthSq()>.1||m.dot(F)<=0))continue;se(ae),ae.particles[0].v.addScaledVector(F,.2).clampLength(0,.8),ae.knock(F,6+F.length()*1.5),$=.3,n(ae.sound||"clank",ae.object.position)}if(J=(r?.wet||!1)|L(ne),J){for(let ae of c)if(!ae.active){for(let X of ae.particles)if(!(G(X)<ae.density+.035&&!(ae.launch&&W(X,ae)))){ae.launch?.(),se(ae);break}}}a?.update(ne),j+=ne;for(let ae=Math.floor(j/qt);ae>0;ae--){if(j-=qt,y(ae)){for(let X of c)!X.active&&(!X.launch||X.object.visible)&&ct(X)&&se(X);Oe.p=e.position,Oe.v=F,Oe.displaced=!1;for(let X of v)if(X.moved)for(let he of X.bounds)Pe(Oe,he,X);Oe.displaced&&Le(Oe)}K&&k(),c.some(X=>X.active)&&Q()}for(let ae of c)ae.changed&&(ae.sync(),ae.changed=!1)}return{update:ie,reset:fe,activate:ue,release:ge,move:Re,blockers:w,bodies:c,sinks(z,F){C=Object.entries(I_).filter(([ne])=>z[ne]).map(([ne,ae])=>({...ae,pool:z[ne],flow:F[ne].flow*F[ne].speed,rush:0,spilling:0}))},holding:()=>K!==null,held:()=>K,particle:Ls,add(z){z.phase=c.length*2.4,z.age=z.nextWave=0,z.density??=.34;for(let F of z.particles)F.hit??=new It,F.immersion??=0;return c.push(z),z},wake:se,adjust(z){ee=Zt(ee+z,.58,2.2)}}}var U_=[{key:"living",center:[-5.119,.484,.053],rim:.526,drifter:"candle"},{key:"bedroom",center:[5.227,.618,1.239],rim:.656}],N_=.013,nm=[.015,.04],im=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,F_=`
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
}`,O_=`
varying vec2 vUv;
uniform float lit;
void main(){
  vec2 p=vUv*2.-1.;
  float d=dot(p,p);
  float a=(exp(-d*4.)*.42+exp(-d*28.)*.45)*lit*(1.-smoothstep(.8,1.,d));
  gl_FragColor=vec4(vec3(1.,.62,.27)*a,a);
}`,B_=`
uniform float fade;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=(1.-smoothstep(.2,1.,dot(p,p)))*fade;
  gl_FragColor=vec4(vec3(.62,.61,.6),a*.32);
}`;function sm(s,e,t,n,i){let r={transparent:!0,depthWrite:!1,blending:Pi,side:St},o=new Vt(1,1).translate(0,.5,0),a=new Vt(1,1),c={},l=U_.map((x,g)=>{let p=new He(o,new Qe({vertexShader:im,fragmentShader:F_,...r,uniforms:{lit:{value:0},sway:{value:0},time:{value:0}}})),_=new He(a,new Qe({vertexShader:im,fragmentShader:O_,...r,uniforms:{lit:{value:0}}}));_.scale.setScalar(.26),_.renderOrder=p.renderOrder=2;let v=18,y=new Float32Array(v*3),w=new Je;w.setAttribute("position",new Ve(y,3));let b=new cn(w,new Qe({vertexShader:"uniform float size;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*(.6+position.y*30.)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:B_,transparent:!0,depthWrite:!1,uniforms:{fade:{value:0},size:{value:900*.0045}}}));b.frustumCulled=p.frustumCulled=_.frustumCulled=!1,p.visible=_.visible=b.visible=!1,s.add(p,_,b);let S=new P(...x.center);return{...x,id:"candle:"+x.key,flame:p,halo:_,smoke:b,positions:y,on:!1,lit:0,snuffed:-10,seed:g*17.3,local:new P(0,x.rim-N_-S.y,0),base:new P,center:S,sphere:new rt(S.clone(),.06),body:x.drifter?t.bodies.find(E=>E.name===x.drifter):null}}),h=new P,u=new P;function d(x){let g=l.find(p=>p.id===x);return g?(g.on=!g.on,g.on||(g.snuffed=g.time??0),g):null}function f(){for(let x of l)x.on&&(x.on=!1,x.snuffed=x.time??0)}function m(x,g,p){l.forEach((_,v)=>{_.time=x;let{flame:y,halo:w,smoke:b,body:S}=_,E=S?.object.visible;E?(_.base.copy(_.local),_.base.y+=S.object.userData.lift||0,_.base.applyQuaternion(S.object.quaternion).add(S.object.position)):_.base.copy(_.local).add(_.center),_.sphere.center.set(_.base.x,_.base.y-.03,_.base.z),_.on&&!E&&n.wet&&(n.sample(_.base.x,_.base.z,c),c.depth>0&&c.level>_.base.y-.004&&(_.on=!1,_.snuffed=x)),_.lit=et.damp(_.lit,+_.on,_.on?6:16,g);let T=_.seed+x,M=.86+.08*Math.sin(T*11.3)+.05*Math.sin(T*23.7+1.3)+.04*Math.sin(T*5.1+_.seed),R=p*(.3+.3*Math.sin(T*1.7))*Math.sin(T*7.9),C=_.lit>.01;if(y.visible=w.visible=C,C){y.position.copy(_.base),u.subVectors(e.position,_.base),y.rotation.set(0,Math.atan2(u.x,u.z),0);let G=Math.min(1,_.lit*1.25);y.scale.set(nm[0]*(.85+.15*G),nm[1]*G*M*(1+.15*Math.abs(R)),1),y.material.uniforms.lit.value=G,y.material.uniforms.sway.value=.12*R,y.material.uniforms.time.value=x+_.seed,w.position.copy(_.base).add(h.set(0,.012,0)),w.quaternion.copy(e.quaternion),w.material.uniforms.lit.value=_.lit*M}i.candles.value[v].set(_.base.x,_.base.y+.014,_.base.z,_.lit*M);let O=x-_.snuffed;if(b.visible=O<3.2,b.visible){b.position.copy(_.base);let G=_.positions;for(let W=0;W<G.length/3;W++){let L=O*.075-W*.0055;G[3*W]=.006*Math.sin(L*90+_.seed)*L*12,G[3*W+1]=L<0?-50:L+.004,G[3*W+2]=.006*Math.cos(L*70+_.seed)*L*12}b.geometry.attributes.position.needsUpdate=!0,b.material.uniforms.fade.value=(1-Math.min(1,O/3.2))*Math.min(1,O*8)}})}return{list:l,toggle:d,out:f,update:m,any:()=>l.some(x=>x.on)}}var z_=[[-5.252,.51,.039],[-.211,.946,-1.086],[5.565,.649,1.5],[1.742,1.038,.201]],vt=5,wh=.19,rm=12,k_=`
varying vec3 vNormal;varying vec2 vUv;
void main(){vNormal=normal;vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,V_=`
uniform float light;varying vec3 vNormal;varying vec2 vUv;
void main(){
  vec3 n=normalize(vNormal);
  float shade=.72+.28*abs(n.y);
  // Faint quilting and a deckled feel so the sheet reads as paper.
  float quilt=.97+.03*sin(vUv.x*80.)*sin(vUv.y*80.);
  gl_FragColor=vec4(vec3(.96,.955,.94)*shade*quilt*light,1.);
}`;function G_(s,[e,t,n]){let i=t,r=new P;for(let o of s.values())for(let a of o.children){if(a.userData.file!=="objects.webp")continue;let c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)r.fromBufferAttribute(c,l),Math.abs(r.y-t)<.14&&(r.x-e)**2+(r.z-n)**2<9e-4&&(i=Math.max(i,r.y))}return i}function om(s,e,t,n){let i=z_.map(m=>{let x=new P(...m);return x.y=G_(t,m),{centre:x,sphere:new rt(x.clone().setY(x.y-.03),.085)}}),r=new Qe({vertexShader:k_,fragmentShader:V_,side:St,uniforms:{light:{value:1}}}),o=[],a=new P,c=new P,l=new P,h=new P,u=0;function d(m){let x=new Vt(1,1,vt-1,vt-1);x.attributes.position.setUsage(_t);let g=new He(x,r);g.frustumCulled=!1,g.visible=!1,g.name="tissue",s.add(g);let p=[],_=[];for(let b=0;b<vt*vt;b++){let S=e.particle(new P(0,-5,0),.007);S.rest=new P,p.push(S)}let v=wh/(vt-1),y=(b,S,E)=>_.push({a:p[b],b:p[S],length:v*Math.hypot(b%vt-S%vt,(b/vt|0)-(S/vt|0)),strength:E});for(let b=0;b<vt*vt;b++){let S=b%vt,E=b/vt|0;S&&y(b,b-1,.9),E&&y(b,b-vt,.9),S&&E&&(y(b,b-vt-1,.45),y(b-1,b-vt,.45)),S>1&&y(b,b-2,.08),E>1&&y(b,b-2*vt,.08)}let w={name:"tissue:"+m,object:g,particles:p,links:_,quiet:0,density:.12,mass:.02,launch(){},impact:"cloth",sound:"cloth",forces(b){a.subVectors(p[vt*vt-1].p,p[0].p),c.subVectors(p[vt*(vt-1)].p,p[vt-1].p),l.crossVectors(a,c);let S=l.length();if(S<1e-6)return;l.multiplyScalar(1/S);let E=Math.sin(w.age*5.1+w.phase)*1.6;for(let T of p){h.copy(T.v);let M=h.dot(l);T.v.addScaledVector(l,-M*Math.min(1,16*b)),T.v.x*=Math.exp(-.25*b),T.v.z*=Math.exp(-.25*b),T.v.y*=Math.exp(-1.1*b),T.v.x+=E*b*l.z*.6,T.v.z-=E*b*l.x*.6}},sync(){let b=g.geometry.attributes.position;for(let S=0;S<vt*vt;S++){let E=S%vt,T=S/vt|0,M=p[(vt-1-T)*vt+E].p;b.setXYZ(S,M.x,M.y,M.z)}b.needsUpdate=!0,g.geometry.computeVertexNormals()},restore(){g.visible=!1;for(let b of p)b.p.set(0,-5,0)}};return e.add(w)}function f(m){o.length<rm&&o.push(d(o.length));let x=o[u];u=(u+1)%rm;let{centre:g}=m,p=Math.random()*Math.PI,_=Math.cos(p),v=Math.sin(p),y=wh/(vt-1),w=1.1+Math.random()*.4,b=.5+Math.random()*.35,S=Math.random()*2*Math.PI,E=b*Math.cos(S),T=b*Math.sin(S);x.particles.forEach((M,R)=>{let C=(R%vt-(vt-1)/2)*y,O=(R/vt|0)*y,G=.012*Math.sin(R*2.7);M.p.set(g.x+C*_+G*v,g.y+.005+O*.9,g.z+C*v-G*_),M.old.copy(M.p),M.v.set(E,w*(.55+.45*O/wh),T)}),x.object.visible=!0,x.active=!0,x.quiet=0,x.sync(),n("cloth",g,1.2)}return{pick(m,x){let g=null,p=x;return i.forEach((_,v)=>{if(m.intersectSphere(_.sphere,a)){let y=a.distanceTo(m.origin);y<p&&(p=y,g="tissues:"+v)}}),g},activate(m){let x=Number(m.split(":")[1]);return i[x]?(f(i[x]),!0):!1},light(m){r.uniforms.light.value=m}}}var zo=96,H_=`
varying vec3 vNormal;varying float vAlong;attribute float along;
void main(){vNormal=normal;vAlong=along;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,W_=`
uniform float light;uniform vec3 tint;varying vec3 vNormal;varying float vAlong;
void main(){
  float shade=.84+.16*abs(normalize(vNormal).y);
  // Perforations every sheet length.
  float perf=smoothstep(.0,.004,abs(fract(vAlong/.11)-.5)-.494);
  gl_FragColor=vec4(tint*shade*(.93+.07*perf)*light,1.);
}`;function am(s,e,t,n,i,r,o){let a=new Je,c=new Float32Array(zo*6),l=new Float32Array(zo*2),h=[];for(let v=0;v<zo-1;v++){let y=2*v;h.push(y,y+1,y+2,y+1,y+3,y+2)}a.setAttribute("position",new Ve(c,3).setUsage(_t)),a.setAttribute("along",new Ve(l,1).setUsage(_t)),a.setIndex(h),a.setDrawRange(0,0);let u=new He(a,t);u.frustumCulled=!1,u.visible=!1,s.add(u);let d=new P,f=new P,m=new P,x=new P,g=new P,p=!0,_={name:n,object:u,particles:[],links:[],quiet:0,density:.3,mass:.05,launch(){},impact:"cloth",sound:"cloth",forces(v){for(let y of _.particles)y.v.multiplyScalar(Math.exp(-1.8*v))},constrain(){if(!p||!_.particles.length)return;let v=_.particles[0];v.p.copy(g),v.v.set(0,0,0)},sync(){let v=_.particles,y=new Float32Array(v.length*6);m.copy(r);let w=0;for(let b=0;b<v.length;b++){let S=v[b].p,E=v[Math.min(b+1,v.length-1)].p,T=v[Math.max(b-1,0)].p;d.subVectors(E,T),b&&(w+=v[b].p.distanceTo(v[b-1].p));let M=d.length();f.copy(m),M>1e-5&&(d.multiplyScalar(1/M),f.addScaledVector(d,-f.dot(d))),f.lengthSq()<1e-6?f.copy(m):f.normalize(),f.dot(m)<0&&f.negate(),m.copy(f),x.crossVectors(d,f),c.set([S.x-f.x*i/2,S.y-f.y*i/2,S.z-f.z*i/2,S.x+f.x*i/2,S.y+f.y*i/2,S.z+f.z*i/2],6*b),y.set([x.x,x.y,x.z,x.x,x.y,x.z],6*b),l[2*b]=l[2*b+1]=w}a.setAttribute("normal",new Ve(y,3)),a.attributes.position.needsUpdate=!0,a.attributes.along.needsUpdate=!0,a.setDrawRange(0,Math.max(0,v.length-1)*6)},restore(){_.particles.length=_.links.length=0,u.visible=!1,p=!0,a.setDrawRange(0,0)},start(v){_.restore(),g.copy(v),_.append(v),u.visible=!0,e.wake(_)},append(v){if(_.particles.length>=zo)return!1;let y=e.particle(v.clone(),.006);y.rest=new P,y.hit=new P,y.immersion=0;let w=_.particles.at(-1);return _.particles.push(y),w&&_.links.push({a:w,b:y,length:o,strength:.95}),!0},hang(v){let y=Math.min(zo,Math.round(v/o)+1);for(;_.particles.length<y;)_.append(g);_.particles.forEach((w,b)=>{let S=g.y-b*o,E=Math.max(0,.008-S);w.p.set(g.x+E*.8,Math.max(.008,S)+.004*Math.sin(E*60),g.z+E*.3*Math.sin(E*9)),w.old.copy(w.p),w.v.set(0,0,0)}),_.active=!0,_.quiet=0},tear(){p=!1,e.wake(_),_.quiet=0},get length(){return Math.max(0,_.particles.length-1)*o},get pinned(){return p}};return e.add(_)}function cm(s,e,t){let n=new Qe({vertexShader:H_,fragmentShader:W_,side:St,uniforms:{light:{value:1},tint:{value:new Ce(.95,.945,.93)}}}),i=n.clone();i.uniforms={light:n.uniforms.light,tint:{value:new Ce(.97,.965,.95)}};let r=new P,o=e.bodies.find(m=>m.name==="loose:toilet paper"),a=new P(-.375,1.177,-1.084),c=new rt(new P(-.375,1.13,-1.084),.07),l=am(s,e,n,"paper:toilet",.095,new P(1,0,0),.035),h=!1,u=new P,d=[{id:"paper:holder",pin:new P(-.571,.655,-.62),area:new Xe(new P(-.69,.58,-.69),new P(-.55,.73,-.55)),width:.098,across:new P(0,0,1),seg:.03,step:.2,tearAt:.95},{id:"paper:towel",pin:new P(-1.026,1.329,.255),area:new Xe(new P(-1.14,1.27,.19),new P(-.91,1.45,.32)),width:.2,across:new P(1,0,0),seg:.03,step:.15,tearAt:.3}];for(let m of d)m.sheets=[0,1,2].map(x=>am(s,e,m.id==="paper:towel"?i:n,m.id+x,m.width,m.across,m.seg)),m.sheet=0;function f(m){let x=m.sheets[m.sheet];if((!x.pinned||!x.object.visible)&&x.start(m.pin),x.length>=m.tearAt-.01){x.tear(),m.sheet=(m.sheet+1)%m.sheets.length,t("cloth",m.pin,3);return}x.hang(x.length+m.step),t("cloth",m.pin,1.4)}return{pick(m,x){if(o&&m.intersectSphere(c,r)&&r.distanceTo(m.origin)<x&&!o.lying())return"paper:toilet";for(let g of d)if(m.intersectBox(g.area,r)&&r.distanceTo(m.origin)<x)return g.id;return null},activate(m){if(m==="paper:toilet")return o?(e.wake(o),o.tumble(new P(0,0,1),3.2),o.particles[0].v.set((Math.random()-.5)*.3,.5,1.05),l.start(a.clone().setZ(-1.03).setY(1.095)),u.copy(o.particles[0].p),h=!0,t("cloth",a,1.5),!0):!1;let x=d.find(g=>g.id===m);return x?(f(x),!0):!1},update(){if(!h||!o||!l.object.visible)return;let m=o.particles[0].p;u.distanceTo(m)>.035&&(u.copy(m),(l.particles.length>70||!l.append(m))&&(h=!1),l.active=!0,l.quiet=0)},reset(){h=!1;for(let m of d)m.sheet=0},light(m){n.uniforms.light.value=m}}}var X_=`
attribute float size;attribute float alpha;varying float vAlpha;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  vAlpha=alpha;
  gl_PointSize=size*900./max(.05,-mv.z);
  gl_Position=projectionMatrix*mv;
}`,q_=`
uniform vec3 color;uniform float light;varying float vAlpha;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  if(r>1.)discard;
  float soft=(1.-r)*(1.-r);
  gl_FragColor=vec4(color*light,vAlpha*soft);
}`;function $c(s,e,t){let n=new Float32Array(e*3),i=new Float32Array(e),r=new Float32Array(e),o=new Je;o.setAttribute("position",new Ve(n,3).setUsage(_t)),o.setAttribute("size",new Ve(i,1).setUsage(_t)),o.setAttribute("alpha",new Ve(r,1).setUsage(_t));let a=new Qe({vertexShader:X_,fragmentShader:q_,transparent:!0,depthWrite:!1,uniforms:{color:{value:new Ce(t)},light:{value:1}}}),c=new cn(o,a);c.frustumCulled=!1,c.renderOrder=3,c.visible=!1,s.add(c);let l=Array.from({length:e},()=>({p:new P,v:new P,age:0,life:0,from:0,to:0,opacity:0,rise:0,drag:0})),h=0,u=0;return{list:l,emit(d,f,{life:m=2,from:x=.02,to:g=.12,opacity:p=.4,rise:_=.3,drag:v=2}={}){let y=l[h];return h=(h+1)%e,y.p.copy(d),y.v.copy(f),y.age=0,y.life=m*(.8+.4*Math.random()),Object.assign(y,{from:x,to:g,opacity:p,rise:_,drag:v}),y},update(d,f){u=0,l.forEach((m,x)=>{if(m.age>=m.life){r[x]=0;return}m.age+=d,m.v.multiplyScalar(Math.exp(-m.drag*d)),m.v.y+=m.rise*d,m.p.addScaledVector(m.v,d),f?.(m);let g=Math.min(1,m.age/m.life);n.set([m.p.x,m.p.y,m.p.z],3*x),i[x]=m.from+(m.to-m.from)*Math.sqrt(g),r[x]=m.opacity*Math.min(1,m.age*8)*(1-g)*(1-g),u++}),c.visible=u>0,u&&(o.attributes.position.needsUpdate=!0,o.attributes.size.needsUpdate=!0,o.attributes.alpha.needsUpdate=!0)},light(d){a.uniforms.light.value=d},clear(){for(let d of l)d.age=d.life=0}}}var Y_=(s,e,t,n)=>{let i=new Xe(new P(...s),new P(...e));return{box:i,inside:r=>i.containsPoint(r),x:t,z:n}},j_=Y_([-1.272,.955,-1.288],[-1.204,1.222,-1],-1.24,-1.145),Ds=new P(-1.226,.962,-1.145),Z_=new Xe(new P(-1.29,.94,-1.3),new P(-.85,1.23,-.86)),K_={x:-2.718,z:-.848,box:new Xe(new P(-2.85,1.118,-.98),new P(-2.59,1.2,-.72)),inside:s=>s.y>=1.118&&(s.x+2.718)**2+(s.z+.848)**2<=.125**2},lm=new P(-2.718,1.13,-.952),$_=new Xe(new P(-2.84,.94,-.96),new P(-2.6,1.17,-.74)),J_=12,Q_=`
uniform float glow;varying vec2 vUv;
void main(){
  vec2 p=abs(vUv-.5)*2.;
  float edge=smoothstep(1.,.72,max(p.x,p.y));
  // Two hot elements, top and bottom, and the warm air between them.
  float bars=exp(-pow((vUv.y-.84)*16.,2.))+exp(-pow((vUv.y-.14)*16.,2.));
  vec3 c=vec3(1.,.42,.12)*(.55+.9*bars);
  gl_FragColor=vec4(c*glow*edge,1.);
}`;function um(s,e,t){let[n,i]=Bo(e,[j_,K_]),r=n.size?Zc(n,Ds,"oven door"):null,o=i.size?Zc(i,lm,"rice lid"):null;r?.parent.add(r.object),o?.parent.add(o.object);let a=new He(new Vt(.25,.165),new Qe({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Q_,transparent:!0,depthWrite:!1,blending:Pi,uniforms:{glow:{value:0}}}));a.rotation.y=-Math.PI/2,a.position.set(-1.2235,1.085,-1.145).sub(Ds),a.renderOrder=2,r?r.object.add(a):a.visible=!1;let c=$c(s,90,"#f4f2ee"),l={on:!1,until:0,open:0,shut:0,lidOpen:!1,lid:0,heat:0,lastTick:0,steamFrom:-10},h=0,u=new P,d=new P;function f(m){l.on?(l.on=!1,l.shut=1.3,t("drawer",Ds)):l.shut>.1?(l.shut=0,t("drawer",Ds)):(l.on=!0,l.until=m+J_,t("stove",Ds))}return{pick(m,x){return r&&m.intersectBox(Z_,u)&&u.distanceTo(m.origin)<x?"oven":o&&m.intersectBox($_,u)&&u.distanceTo(m.origin)<x?"rice":null},activate(m){return m==="oven"?(f(h),!0):m==="rice"?(l.lidOpen=!l.lidOpen,l.lidOpen&&(l.steamFrom=h),t("drawer",lm),!0):!1},update(m,x,g){if(h=m,l.on&&m>=l.until&&(l.on=!1,l.shut=.45,t("ding",Ds)),l.on&&m-l.lastTick>.5&&(l.lastTick=m,t("tick",Ds)),l.heat=et.damp(l.heat,l.on?1:0,l.on?.9:1.6,x),a.material.uniforms.glow.value=l.heat*.85,l.open=et.damp(l.open,l.shut,7,x),r&&(r.object.rotation.z=l.open),l.lid=et.damp(l.lid,l.lidOpen?1.15:0,6,x),o&&(o.object.rotation.x=-l.lid),l.lid>.3){let p=Math.max(.25,1-(m-l.steamFrom)/5);Math.random()<x*40*p&&(u.set(-2.718+(Math.random()-.5)*.12,1.12,-.848+(Math.random()-.5)*.1),d.set((Math.random()-.5)*.06,.18+Math.random()*.12,(Math.random()-.5)*.06+.02),c.emit(u,d,{life:2.6,from:.03,to:.16,opacity:.22*p+.08,rise:.12,drag:.7}))}c.light(g),c.update(x)},reset(){Object.assign(l,{on:!1,open:0,shut:0,lidOpen:!1,lid:0,heat:0}),r&&(r.object.rotation.z=0),o&&(o.object.rotation.x=0),a.material.uniforms.glow.value=0,c.clear()}}}var eb="loose:extinguisher",tb=2;function hm(s,e,t,n,i,r){let o=$c(s,320,"#eef2f5"),a=t.bodies.find(b=>b.name===eb),c=new P,l=new P,h=new P,u=new P,d=new P,f=new P,m=new P,x=!1,g=0,p=0,_=0,v=0,y=document.createElement("div");y.textContent=r?"tap to spray \xB7 tap while spraying to put it down":"hold click to spray \xB7 right-click to put it down",Object.assign(y.style,{position:"fixed",left:"50%",bottom:"14%",transform:"translateX(-50%)",padding:".35em .8em",font:"500 13px system-ui, sans-serif",color:"#fff",background:"rgba(20,20,20,.55)",borderRadius:"999px",pointerEvents:"none",opacity:"0",transition:"opacity .3s",zIndex:5}),document.body.append(y);let w=()=>a&&t.held()===a;return{trigger(b,S){return!w()||S===2?!1:r?x?(x=!1,!1):(x=!0,g=p+tb,!0):(x=b,!0)},stop(){r||(x=!1)},update(b,S,E){p=b;let T=w();if(y.style.opacity=T?"1":"0",(!T||r&&b>g)&&(x=!1),x){for(e.getWorldDirection(l),h.crossVectors(l,e.up).normalize(),u.crossVectors(h,l),c.copy(e.position).addScaledVector(l,.42).addScaledVector(h,.05).addScaledVector(u,-.12),v+=S*240;v>=1;v--){let M=Math.random()*2*Math.PI,R=Math.sqrt(Math.random())*.13;d.copy(l).addScaledVector(h,Math.cos(M)*R).addScaledVector(u,Math.sin(M)*R).normalize().multiplyScalar(4.2+Math.random()*1.4),m.copy(c).addScaledVector(d,Math.random()*S),o.emit(m,d,{life:1.5,from:.035,to:.5,opacity:.6,rise:.18,drag:2.4})}b>=_&&(_=b+.11,i("spray",c));for(let M of t.bodies){if(M===a||!M.object.visible||(M.mass??1)>3||!M.particles.length)continue;let R=M.particles[0];f.subVectors(R.p,c);let C=f.length();if(C>2.4||C<.05||f.dot(l)/C<.93)continue;let O=S*(2.6-C)*2.2/Math.max(.25,M.mass??1);t.wake(M),M.quiet=0;for(let G of M.particles)G.v.addScaledVector(l,O).y+=O*.15;M.knock&&!M.lying?.()&&(M.blown=(M.blown||0)+O,M.blown>.8&&(M.knock(l,5),M.blown=0))}}o.light(E),o.update(S,M=>{M.p.y<.03&&(M.p.y=.03,M.v.y=Math.abs(M.v.y)*.2);for(let R of n.list)!R.on||M.age>1||M.p.distanceToSquared(R.sphere.center)<.016&&(n.toggle(R.id),i("candle",R.sphere.center))})},reset(){x=!1,o.clear()}}}var fm=[[-4.459,-.804,2.08,2.47,.2,2.08,"stand"],[-4.49,-.81,1.58,1.77,.14,1.58,"stand"],[-4.487,-.807,1.13,1.39,.15,1.13,"stand"],[-5.948,-.177,.76,1.04,.14,.76,"stand"],[-6.016,.73,.64,.89,.13,.64,"stand"],[-6.015,.993,.62,.8,.13,.62,"stand"],[-5.825,.126,1.5,2.82,.27,2.807,"hang"],[-5.857,.9,1.48,2.82,.27,2.807,"hang"],...[[1.824,1.117,-1.025,.233,.256],[7.573,1.14,1.39,.182,.194],[7.65,1.52,1.445,.235,.267],[7.653,1.9,1.464,.296,.292],[4.35,1.523,1.388,.384,.395]].map(([s,e,t,n,i])=>{let r=Math.min(i*.47,n*.43),o=r*.55;return[s,t,e-n*1.25,e+n+.02,Math.min(.2,i*.75),e+r,"trail",[o*1.12,e+r+.006]]})];function nb(s,e){let{index:t,attributes:n}=s.geometry,i=new Map,r=[],o=new Uint32Array(e.length*3);e.forEach((l,h)=>{for(let u=0;u<3;u++){let d=t.array[l+u];i.has(d)||(i.set(d,r.length),r.push(d)),o[3*h+u]=i.get(d)}t.array[l+1]=t.array[l+2]=t.array[l]}),t.needsUpdate=!0;let a=new Je,c=new Map;for(let[l,h]of Object.entries(n))if(h.isInterleavedBufferAttribute){let u=h.data;if(!c.has(u)){let d=new u.array.constructor(r.length*u.stride);r.forEach((f,m)=>d.set(u.array.subarray(f*u.stride,(f+1)*u.stride),m*u.stride)),c.set(u,new ei(d,u.stride))}a.setAttribute(l,new ti(c.get(u),h.itemSize,h.offset,h.normalized))}else{let u=h.itemSize,d=new h.array.constructor(r.length*u);r.forEach((m,x)=>d.set(h.array.subarray(m*u,(m+1)*u),x*u));let f=new h.constructor(d,u,h.normalized);a.setAttribute(l,f)}return a.setIndex(new Ve(r.length<65536?Uint16Array.from(o):o,1)),a.computeBoundingSphere(),a.boundingSphere.radius+=.15,a}function dm(s){let e=fm.map(([o,a,c,l,h])=>({x:o,z:a,box:new Xe(new P(o-h,c,a-h),new P(o+h,l,a+h)),inside:u=>u.y>=c&&u.y<=l&&(u.x-o)**2+(u.z-a)**2<=h*h})),t=Bo(s,e),n=[];fm.forEach(([o,a,c,l,h,u,d,f],m)=>{if(!t[m].size)return;let x=[];for(let[p,_]of t[m]){let v=nb(p,_),y=new He(v,p.material);y.userData={...p.userData},y.name="plant",p.parent.parent.add(y);let w=v.attributes.position;w.setUsage(_t);let b=w.array.slice(),S=new Float32Array(w.count);for(let E=0;E<w.count;E++){let T=b[3*E],M=b[3*E+1],R=b[3*E+2],C=d==="hang"?u-M:d==="stand"?Math.pow(Math.max(0,M-u)/(l-u),1.4)*(l-u):Math.abs(M-u);f&&M<f[1]&&(T-o)**2+(R-a)**2<f[0]**2&&(C=0),S[E]=Math.max(0,C)}x.push({position:w,rest:b,reach:S})}let g=d==="hang";n.push({x:o,z:a,lo:c,hi:l,R:h,pivot:u,parts:x,hanging:g,k:g?9:70,c:g?.35:4.5,lean:new ze,rate:new ze,drawn:!1,phase:m*1.7})});let i=new ze;function r(o){let a=o.lean.x,c=o.lean.y,l=-.5*(a*a+c*c);for(let{position:h,rest:u,reach:d}of o.parts){let f=h.array;for(let m=0;m<d.length;m++){let x=d[m];f[3*m]=u[3*m]+a*x,f[3*m+1]=u[3*m+1]+(o.hanging?-l:l)*x,f[3*m+2]=u[3*m+2]+c*x}h.needsUpdate=!0}}return{touch(o,a,c=.16,l=1,h=1/60){for(let u of n){if(o.y<u.lo-c||o.y>u.hi+c)continue;let d=o.x-u.x,f=o.z-u.z,m=Math.hypot(d,f),x=u.R+c+.12;if(m>x)continue;let g=1-m/x;if(i.set(a.x,a.z),i.length()<.05)continue;let _=(u.hanging?2.7:9)*g*l*h;u.rate.x+=i.x*_,u.rate.y+=i.y*_}},update(o){for(let a of n){let{lean:c,rate:l}=a;l.x+=(-a.k*c.x-a.c*l.x)*o,l.y+=(-a.k*c.y-a.c*l.y)*o,c.addScaledVector(l,o);let h=a.hanging?.35:.22;c.length()>h&&(c.setLength(h),l.multiplyScalar(.5)),c.lengthSq()>1e-8||l.lengthSq()>1e-7?(r(a),a.drawn=!0):a.drawn&&(c.set(0,0),l.set(0,0),r(a),a.drawn=!1)}},reset(){for(let o of n)o.lean.set(0,0),o.rate.set(0,0),r(o),o.drawn=!1},items:n}}var pm=/(^|\.)bensonperry\.com$/.test(location.hostname)?"/apt2/guestbook":"https://apt2-guestbook.bensonperry.workers.dev",Jc=120,ib=24,Ns=["#fff3a3","#ffc9d6","#c7ecff","#cff3c4","#ffd9a8"],Sh='"Segoe Print","Bradley Hand","Marker Felt","Chalkboard SE","Comic Sans MS",cursive',mm="apt2-fridge-notes",gm=-.5505,Qc=5,Kn=204,Us=1024,el={x:-2.972,y:.985,w:.078,h:.098,turn:.04};function sb(){let s=[],e=7,t=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<4;n++)for(let i=0;i<5;i++)n===0&&i===4||s.push({x:-3.355+i*.093+(t()-.5)*.012,y:.985-n*.104+(t()-.5)*.012,w:.08,h:.08,turn:(t()-.5)*.16});return s}function rb(s,e,t){let n=[];for(let i of e.split(`
`)){let r="";for(let o of i.split(" ")){let a=r?r+" "+o:o;if(s.measureText(a).width<=t||!r)if(s.measureText(a).width>t&&!r){let c="";for(let l of o)s.measureText(c+l).width>t&&c&&(n.push(c),c=""),c+=l;r=c}else r=a;else n.push(r),r=o}n.push(r)}return n}function ob(s,e,t,n,i){let r=n*.1;s.save(),s.translate(e,t),s.fillStyle=Ns[i.color]||Ns[0],s.fillRect(0,0,n,n);let o=s.createLinearGradient(0,n*.55,0,n);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(60,40,0,.10)"),s.fillStyle=o,s.fillRect(0,0,n,n),s.strokeStyle="rgba(60,40,10,.25)",s.lineWidth=2,s.strokeRect(1,1,n-2,n-2);let a=s.createRadialGradient(n/2-3,15,2,n/2,18,11);a.addColorStop(0,"#ff9b87"),a.addColorStop(1,"#b8322b"),s.fillStyle=a,s.beginPath(),s.arc(n/2,18,10,0,Math.PI*2),s.fill(),s.fillStyle="#2b2620",s.textBaseline="top";let c=i.name?"\u2014 "+i.name:"",l=n-r-(c?26:0),h=34,u;for(;h>12&&(s.font=`${h}px ${Sh}`,u=rb(s,i.text,n-r*2),!(u.length*h*1.12<=l-34));h-=2);let d=h*1.12,f=34+Math.max(0,(l-34-u.length*d)/2);u.forEach((m,x)=>{f+(x+1)*d<=l+4&&s.fillText(m,r,f+x*d)}),c&&(s.font=`20px ${Sh}`,s.textAlign="right",s.fillText(c,n-r,n-r-20,n-r*2)),s.restore()}function ab(s,e,t,n,i){s.save(),s.translate(e,t),s.fillStyle="#c9c2b6",s.fillRect(4,6,n-4,i-6),s.fillStyle="#fbfaf5",s.fillRect(0,0,n-4,i-6),s.fillStyle="#2f5d73",s.fillRect(0,0,n-4,26),s.strokeStyle="rgba(70,120,170,.35)",s.lineWidth=1.5;for(let r=70;r<i-14;r+=18)s.beginPath(),s.moveTo(10,r),s.lineTo(n-14,r),s.stroke();s.fillStyle="#2b2620",s.textBaseline="top",s.textAlign="center",s.font=`30px ${Sh}`,s.fillText("leave",(n-4)/2,44),s.fillText("a note",(n-4)/2,80),s.translate(n*.5,i*.78),s.rotate(-.5),s.fillStyle="#e8b13a",s.fillRect(-48,-6,80,12),s.fillStyle="#e9c9a0",s.beginPath(),s.moveTo(32,-6),s.lineTo(48,0),s.lineTo(32,6),s.fill(),s.fillStyle="#333",s.beginPath(),s.moveTo(43,-2),s.lineTo(48,0),s.lineTo(43,2),s.fill(),s.fillStyle="#e48a91",s.fillRect(-56,-6,8,12),s.restore()}function xm(s){let e=s.get("fridge");if(!e)return null;let t=sb(),n=document.createElement("canvas");n.width=n.height=Us;let i=n.getContext("2d"),r=new Si(n);r.colorSpace=xt,r.anisotropy=8;let o=new kt({map:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a=new Je,c=new He(a,o);c.name="guestbook",e.add(c);let l=e.userData.origin||e.position,h=[],u=j=>{let Z=j%Qc,ce=Math.floor(j/Qc);return[Z*Kn/Us,1-(ce+1)*Kn/Us,(Z+1)*Kn/Us,1-ce*Kn/Us]};function d(j,Z,ce,$,J){let se=ce.length/3,ue=Math.cos(j.turn),ge=Math.sin(j.turn);for(let[fe,pe]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _e=fe*j.w/2,Ee=pe*j.h/2;ce.push(j.x+_e*ue-Ee*ge-l.x,j.y+_e*ge+Ee*ue-l.y,gm-l.z)}$.push(Z[0],Z[1],Z[2],Z[1],Z[2],Z[3],Z[0],Z[3]),J.push(se,se+1,se+2,se,se+2,se+3)}function f(){i.clearRect(0,0,Us,Us);let j=Kn,Z=Math.round(Kn*el.w/el.h);ab(i,(Kn-Z)/2,0,Z,j),h.forEach((_e,Ee)=>ob(i,(Ee+1)%Qc*Kn,Math.floor((Ee+1)/Qc)*Kn,Kn,_e)),r.needsUpdate=!0;let ce=[],$=[],J=[],[se,ue,ge,fe]=u(0),pe=(ge-se)*(1-Z/Kn)/2;d(el,[se+pe,ue,ge-pe,fe],ce,$,J),h.forEach((_e,Ee)=>d(t[Ee],u(Ee+1),ce,$,J)),a.setAttribute("position",new Et(ce,3)),a.setAttribute("uv",new Et($,2)),a.setIndex(J),a.computeBoundingSphere()}let m=()=>{try{return JSON.parse(localStorage.getItem(mm))||[]}catch{return[]}},x=j=>{try{localStorage.setItem(mm,JSON.stringify(j.slice(-5)))}catch{}},g=[];function p(){let j=new Set(g.map($=>$.id)),Z=Date.now()-7*864e5,ce=m().filter($=>!j.has($.id)&&Date.parse($.created_at)>Z);x(ce),h=[...ce.reverse().map($=>({...$,pending:!0})),...g].slice(0,t.length),f()}async function _(){try{let j=await fetch(pm+"/notes");j.ok&&(g=(await j.json()).notes||[])}catch{}p()}p(),document.fonts?.ready&&document.fonts.ready.then(p),_(),setInterval(_,600*1e3);let v=new Ue,y=new an,w=new P,b=new Jt(new P(0,0,1),0);function S(j,Z,ce){let $=Z-(j.x-l.x),J=ce-(j.y-l.y),se=Math.cos(-j.turn),ue=Math.sin(-j.turn);return Math.abs($*se-J*ue)<=j.w/2&&Math.abs($*ue+J*se)<=j.h/2}function E(j,Z){if(e.updateWorldMatrix(!0,!1),v.copy(e.matrixWorld).invert(),y.copy(j).applyMatrix4(v),b.constant=-(gm-l.z),!y.intersectPlane(b,w)||w.clone().applyMatrix4(e.matrixWorld).distanceTo(j.origin)>Z+.02||y.direction.z>0)return null;if(S(el,w.x,w.y))return"note:pad";for(let ce=h.length-1;ce>=0;ce--)if(S(t[ce],w.x,w.y))return"note:"+ce;return null}let T=document.createElement("div");T.id="fridge",T.hidden=!0,T.innerHTML=`
<form class="compose" autocomplete="off">
  <div class="sheet"><textarea name="text" maxlength="${Jc}" rows="4" placeholder="leave benson a note\u2026" aria-label="your note"></textarea>
  <input name="name" maxlength="${ib}" placeholder="your name (optional)" aria-label="your name"></div>
  <input name="website" tabindex="-1" autocomplete="off" class="trap" aria-hidden="true">
  <div class="colors" role="radiogroup" aria-label="paper colour">${Ns.map((j,Z)=>`<button type="button" role="radio" data-color="${Z}" style="background:${j}" aria-label="colour ${Z+1}"></button>`).join("")}</div>
  <p class="hint"><span class="count">${Jc}</span> left \xB7 benson approves notes before they go on the fridge</p>
  <p class="error" role="alert"></p>
  <div class="keys"><button type="submit" class="yes">stick it on</button><button type="button" data-close>cancel</button></div>
</form>
<div class="read"><div class="sheet"><p class="text"></p><p class="by"></p></div>
  <p class="hint status"></p>
  <div class="keys"><button type="button" data-write>leave your own</button><button type="button" data-close>close</button></div></div>
<div class="thanks"><div class="sheet"><p class="text">thanks! your note is on your fridge now, and it\u2019ll show up for everyone once benson approves it.</p></div>
  <div class="keys"><button type="button" data-close class="yes">done</button></div></div>`,document.body.append(T);let M=T.querySelector("form"),R=M.elements.text,C=M.elements.name,O=T.querySelector(".count"),G=T.querySelector(".error"),W=M.querySelector("[type=submit]"),L=!1,q=0,D=0;function B(j){D=j;for(let Z of T.querySelectorAll("[data-color]"))Z.setAttribute("aria-checked",String(Number(Z.dataset.color)===j));T.style.setProperty("--paper",Ns[j])}function V(j,Z){document.pointerLockElement&&(L=!0,document.exitPointerLock()),L=!0,T.hidden=!1,T.dataset.mode=j,document.body.classList.add("fridge"),j==="compose"?(q=performance.now(),G.textContent="",O.textContent=Jc-R.value.length,B(Math.floor(Math.random()*Ns.length)),R.focus()):j==="read"?(T.style.setProperty("--paper",Ns[Z.color]||Ns[0]),T.querySelector(".read .text").textContent=Z.text,T.querySelector(".read .by").textContent=Z.name?"\u2014 "+Z.name:"",T.querySelector(".read .status").textContent=Z.pending?"only you can see this until benson approves it":""):T.querySelector(".thanks [data-close]").focus()}function K(){L=!1,T.hidden=!0,document.body.classList.remove("fridge"),document.querySelector("#view")?.focus()}T.addEventListener("click",j=>{j.target===T||j.target.closest("[data-close]")?K():j.target.closest("[data-write]")?V("compose"):j.target.closest("[data-color]")&&B(Number(j.target.closest("[data-color]").dataset.color))}),T.addEventListener("keydown",j=>{j.stopPropagation(),j.key==="Escape"?(j.preventDefault(),K()):j.key==="Enter"&&j.target===R&&!j.shiftKey&&(j.preventDefault(),M.requestSubmit())}),T.addEventListener("wheel",j=>j.stopPropagation(),{passive:!0}),R.addEventListener("input",()=>{O.textContent=Jc-R.value.length,G.textContent=""}),M.addEventListener("submit",async j=>{j.preventDefault();let Z=R.value.replace(/\s+/g," ").trim(),ce=C.value.replace(/\s+/g," ").trim();if(!Z){G.textContent="write something first";return}W.disabled=!0,W.textContent="sticking\u2026";try{let $=await fetch(pm+"/notes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:Z,name:ce,color:D,website:M.elements.website.value,elapsed:Math.round(performance.now()-q)})}),J=await $.json().catch(()=>({}));if(!$.ok)throw new Error(J.error||"couldn\u2019t send that, try again");x([...m(),{id:J.id,text:Z,name:ce,color:D,created_at:new Date().toISOString()}]),R.value="",C.value="",p(),V("thanks")}catch($){G.textContent=$.message==="Failed to fetch"?"couldn\u2019t reach the fridge, try again":$.message}finally{W.disabled=!1,W.textContent="stick it on"}});let ee=1;return{pick:E,activate(j){if(j==="note:pad")return V("compose"),!0;let Z=h[Number(j.slice(5))];return Z?(V("read",Z),!0):!1},light(j){Math.abs(j-ee)<.004||(ee=j,o.color.setScalar(.25+.75*j))},get open(){return L}}}var{damp:kn,clamp:V2,smoothstep:Th}=et,cb=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),vm=["living","office","bedroom"],ym={westN:.6,westS:.06,eastN:.96,eastS:.92},lb=new Ce("#9ec9e7"),ub=new Ce("#ec906d"),hb=new Ce("#152343"),pn={sunrise:7,sunset:17.5,clouds:.18,wind:4};async function _m(){try{let s=await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442&current=cloud_cover,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=America%2FNew_York&forecast_days=1");if(!s.ok)return;let{daily:e,current:t}=await s.json(),n=i=>Number(i.slice(11,13))+Number(i.slice(14,16))/60;pn.sunrise=n(e.sunrise[0]),pn.sunset=n(e.sunset[0]),pn.clouds=t.cloud_cover*.01,pn.wind=t.wind_speed_10m,pn.weather=t.weather_code}catch{}}function bm(s,e,t,n){let{groups:i,u:r,survey:o}=s,a=wp(t,i),c=jp(i,r,()=>f),l=Kp(i,a),h=Up(e,i,t,n);r.film.value=c.fire;let u=i.get("projector")?.children.find(fe=>fe.userData.flag==="glow"),d=o.boxes.slice();d.push([-6.31,0,-1.36,-6.155,2.82,1.61],[7.804,0,-1.2,7.96,2.82,1.66]);let f=Jd(),m=tm(i,t,d,a.foley,o,f,s.rooms),x=yp(e,i,r,t,f);m.sinks(x.pools,Rn);let g=Qd(e,t,f,r,x.copy,n),p=op(e,f,a.foley,m.blockers),_=sm(e,t,m,f,r),v=om(e,m,s.rooms,a.foley),y=cm(e,m,a.foley),w=um(e,s.rooms,a.foley),b=dm(s.rooms),S=xm(i),E=[v,y,w,S].filter(Boolean),T=hm(e,t,m,_,a.foley,n);function M(fe,pe){for(let _e of E){let Ee=_e.pick(fe,pe);if(Ee)return Ee}return null}let R=1,C={guestbook:S,flood:f,flock:p,record:l,candles:_,immersion:0,water:x.pools,screens:c,physics:m,mirrors:h,audio:a,boxes:d,lights:{living:!0,office:!0,bedroom:!0,kitchen_uc:!0,kitchen_ceil:!1},lamps:{living:!0,office:!0,bedroom:!0,bath:!0,hall:!0,happylight:!0},fans:{living:1,office:1,bedroom:1},speed:1,hue:!0,hues:{L:!0,R:!0},monitors:!0,mode:"live",blinds:{...ym}},O=-10,G=-10,W=-1,L=0;function q(){Object.assign(C,{purifier:!0,ac:!1,closetL:!1,closetR:!1,bathTap:!1,tubTap:!1,flushAt:-10,fridge:!1,freezer:!1,bathDoor:!0,shower:!1,valve:!1,tap:!1,stove:!1,lift:!1}),C.drawers=[!1,!1,!1],K(!1),Object.assign(C.blinds,ym),f.reset(),p.reset(),_.out(),C.immersion=0,m.reset(),x.reset(),y?.reset(),w?.reset(),T?.reset(),b?.reset()}q();function D(fe){if(fe)C.fans[fe]=(C.fans[fe]+1)%4;else{C.speed=(C.speed+1)%4;for(let pe of vm)C.fans[pe]=C.speed}}let B=s.rooms.get("office").children.filter(fe=>fe.userData.flag==="glow");function V(fe){C.monitors=fe,c.setMonitors(fe);for(let pe of B)pe.material.uniforms.glow.value=fe?1.8:0}V(C.monitors);function K(fe){C.projector=fe,c.project(fe),u&&(u.material.uniforms.glow.value=fe?4:0)}function ee(){return C.projector||C.hue||C.monitors||[...Object.values(C.lamps),...Object.values(C.lights)].some(Boolean)}function j(fe,pe,_e){if(m.activate(fe))return!0;if(fe.startsWith("tissues:"))return v.activate(fe);if(fe.startsWith("paper:"))return y.activate(fe);if(fe==="oven"||fe==="rice")return w.activate(fe);if(fe.startsWith("note:"))return S.activate(fe);let[Ee,k]=fe.split(":");if(fe==="vinyl")return l.activate();if(c.activate(fe,pe))return a.foley("screen",i.get(fe)?.position),!0;switch(Ee){case"candle":{let Pe=_.toggle(fe);return Pe?(a.foley(Pe.on?"candle:light":"candle:blow",Pe.base),!0):!1}case"duck":return p.activate(Number(k),_e),!0;case"drain":{let Pe=C.water[k];if(!Pe)return!1;Pe.open=!Pe.open;let Le=new P(...Rn[k].drain);return Pe.impact(Le.x,Le.z,.59,.045),a.foley(fe,Le),!0}case"tubTap":case"valve":return C[Ee]=!C[Ee],C[Ee==="valve"?"tubTap":"valve"]=!1,a.foley(fe,i.get("valve").position),!0;case"flush":if(_e-C.flushAt<5)return!0;C.flushAt=_e;break;case"closetL":case"closetR":case"bathTap":case"stove":case"fridge":case"freezer":case"bathDoor":case"tap":case"shower":case"lift":C[Ee]=!C[Ee];break;case"ac":case"vent":C.ac=!C.ac;break;case"purifier":return C.purifier=!C.purifier,a.foley("purifier:"+(C.purifier?"on":"off"),i.get("purifier")?.position),!0;case"projector":case"bedRemote":K(!C.projector);break;case"drawer":C.drawers[k]=!C.drawers[k];break;case"blind":C.blinds[k]=C.blinds[k]>.4?.06:k==="westN"?.71:.98;break;case"lamp":if(k in C.lamps){C.lamps[k]=!C.lamps[k];break}C.lights[k]=!C.lights[k];break;case"switch":case"ceil":k==="bath"?C.lamps.bath=!C.lamps.bath:C.lights[k]=!C.lights[k];break;case"mirror":if(k==="hall"||k==="bath")C.lamps[k]=!C.lamps[k];else return!1;break;case"fan":D(k);break;case"hue":{let Pe=C.hues;k in Pe?Pe[k]=!Pe[k]:Pe.L=Pe.R=!(Pe.L||Pe.R),C.hue=Pe.L||Pe.R;break}case"monitors":case"monitor":case"portraitMonitor":V(!C.monitors);break;case"master":{let Pe=!ee();for(let Le of[C.lights,C.lamps])for(let Oe in Le)Le[Oe]=Pe;Pe||K(!1),C.hues.L=C.hues.R=C.hue=Pe,V(Pe);break}case"echo":return G=_e,a.foley("alexa"),!0;case"reset":q();break;default:return!1}return a.foley(fe,i.get(fe)?.position),!0}function Z(fe,pe){for(let _e of i.get(fe).children){let Ee=_e.material.uniforms?.glow;Ee&&(Ee.value=pe)}}_m(),setInterval(_m,900*1e3);let ce=fb(e),$=_p(e),J=Hd(e,r,n),se=new yn(new Qn(.012,1,.016),new Ut({color:4209207,metalness:.52}),4),ue=new pt;se.frustumCulled=!1,e.add(se);function ge(fe,pe,_e){let{lights:Ee,lamps:k}=C;if(l.update(fe),pe>=L){let[X,he,ve]=cb.format(new Date).split(":").map(Number);W=X+he/60+ve/3600,L=pe+.25}let Pe=C.mode==="live",Le=C.mode==="day"?1:0,Oe=C.mode==="dusk"?1:0;if(Pe){let X=Math.min(W-pn.sunrise,pn.sunset-W);Le=Th(X,-.22,.83),Oe=(1-Le)*Th(X,-.84,-.03)}r.day.value=kn(r.day.value,Le,11,fe),r.dusk.value=kn(r.dusk.value,Oe,11,fe);let{x:Re,z:ct}=t.position,le=Re<-3.5?Ee.living||k.living:Re<-.79?Ee.kitchen_ceil||Ee.kitchen_uc:Re<1.48?ct<.28?k.bath:k.hall:Re<4?Ee.office||k.office||k.happylight:Ee.bedroom||k.bedroom;h.illuminate(r.day.value+.31*r.dusk.value,le),h.tick(),$(pe,r.day.value,r.dusk.value,t.position),e.background.copy(hb).lerp(lb,r.day.value).lerp(ub,r.dusk.value),r.time.value=pe,r.projector.value=kn(r.projector.value,C.projector&&c.fire.image.readyState>=2?1:0,10,fe);let H=Pe?Th(W,(pn.sunrise+pn.sunset)/2-1.25,(pn.sunrise+pn.sunset)/2+1.25):.83;r.solar.value.set(.06+H,.06+1-H);let I=c.getMode();I==="fireplace"?r.tvLight.value.setRGB(.63+.09*Math.sin(pe*9)+.04*Math.cos(pe*16),.158,.029):I==="spotify"?r.tvLight.value.setRGB(.062,.081,.071):I==="league"?r.tvLight.value.setRGB(.053,.078,.113):r.tvLight.value.setRGB(0,0,0),r.cloud.value.set(Pe?1-pn.clouds*.63:1,0),r.air.value=.015*pn.wind+.17,r.breeze.value.set(C.fans.living*.52+(C.ac?1.45:0),C.fans.office*.47,C.fans.bedroom*.48);let A=i.get("vent");A.rotation.z=kn(A.rotation.z,C.ac?.79+.14*Math.sin(pe*.736):0,5,fe);for(let X of i.get("ac").children)X.userData.flag==="glow"&&(X.material.uniforms.glow.value=C.ac&&C.anyLight()?1.8:0);for(let X of i.get("purifier")?.children??[])X.userData.flag==="glow"&&(X.material.uniforms.glow.value=C.purifier?1.5:0);r.switches.value.set(+Ee.living,+Ee.office,+Ee.bedroom,+Ee.kitchen_ceil),r.lamps.value.set(+k.living,+k.office,+k.bedroom,+Ee.kitchen_uc),r.extra.value.set(+k.bath,+k.hall,+k.happylight),r.hue.value.set(+C.hues.L,+C.hues.R),r.monitors.value=+C.monitors,r.fire.value=C.stove?.83+.17*Math.sin(pe*28):0,r.fridge.value=+(C.fridge||C.freezer);let U=0;for(let[X,he]of Object.entries(C.blinds)){let ve=i.get("blind:"+X);ve.scale.y=kn(ve.scale.y,he,6,fe),r.blinds.value.setComponent(U++,1.04-.92*ve.scale.y)}for(let X of vm){let he=i.get("fan:"+X);he.userData.rpm=kn(he.userData.rpm||0,[0,1.05,3.5,8.7][C.fans[X]],2.5,fe),he.rotation.y-=fe*he.userData.rpm,Z("ceil:"+X,Ee[X]?3:0),Z("lamp:"+X,k[X]?X==="office"?1.53:X==="living"?1.12:1.7:0)}for(let X of["kitchen_uc","kitchen_ceil","bath","hall","happylight"])Z("lamp:"+X,Ee[X]??k[X]?2.3:0);for(let X of["L","R"])Z("hue:"+X,C.hues[X]?1.84:0);for(let[X,he]of[["bathDoor",1.605],["fridge",1.6],["freezer",1.6],["closetL",-1.77],["closetR",1.77]]){let ve=i.get(X);ve.rotation.y=kn(ve.rotation.y,C[X]?he:0,7,fe)}let te=i.get("shower");te.scale.z=kn(te.scale.z,C.shower?.19:1,7,fe);for(let X=0;X<C.drawers.length;X++){let he=i.get("drawer:"+X),ve=he.userData.origin.z+(C.drawers[X]?.405:0);he.position.z=kn(he.position.z,ve,8,fe)}let Q=i.get("valve");Q.rotation.z=kn(Q.rotation.z,C.valve?-1.8:C.tubTap?1.12:0,8,fe),x.update(pe,fe,C,r.day.value+.31*r.dusk.value),f.update(fe,i.get("bathDoor").rotation.y),p.update(pe,fe),_.update(pe,fe,r.air.value*(1+C.fans[Re<0?"living":"bedroom"]*.4));let ie=.022+.43*(r.day.value+.26*r.dusk.value)+.54*Number(le),z=g(fe,pe,ie);C.immersion>.5!=z>.5&&f.wet&&pe-O>.8&&(O=pe,f.disturb(t.position.x,t.position.z,.56),a.foley("splash")),C.immersion=z,J(Re);let F=i.get("lift");F.userData.open=kn(F.userData.open||0,+C.lift,7,fe),F.position.copy(F.userData.origin),F.position.y+=.2*F.userData.open,F.position.z+=.14*F.userData.open;let ne=.036+.2*F.userData.open,ae=-.222+.14*F.userData.open;ue.rotation.x=Math.atan2(ae,ne),ue.scale.y=Math.hypot(ne,ae);for(let X=0;X<4;X++)ue.position.set(X<2?-4.899:-4.451,.37+ne/2,(X%2?.51:.36)+ae/2),ue.updateMatrix(),se.setMatrixAt(X,ue.matrix);se.instanceMatrix.needsUpdate=!0,i.get("flames").visible=C.stove,Z("flames",2*r.fire.value),i.get("coats").rotation.x=.013*Math.sin(pe*1.63)*r.air.value,Z("echo",pe-G<3.6?2+Math.sin((pe-G)*5):0),i.get("hand:h").rotation.x=-W*Math.PI/6,i.get("hand:m").rotation.x=-W*2*Math.PI,i.get("hand:s").rotation.x=-W*120*Math.PI;for(let X of s.rooms.get("outside")?.children||[])X.userData.flag==="glow"&&(X.material.uniforms.glow.value=1.25*(1-r.day.value));ce(pe,Pe?pn.weather:0),c.update(pe,t.position.x),R=kn(R,ee()?.95:.18+.75*r.day.value,4,fe),v.light(R),y.light(R),S?.light(R),y.update(),w.update(pe,fe,R),T.update(pe,fe,R),b.touch(t.position,_e,.2,1,fe);for(let X of m.bodies)X.active&&X.particles.length===1&&b.touch(X.particles[0].p,X.particles[0].v,X.particles[0].radius,.6,fe);b.update(fe),m.update(fe,_e),a.update(pe,C,Pe?pn.weather:0,W)}return Object.assign(C,{activate:j,anyLight:ee,update:ge,pickExtra:M,trigger:T.trigger,triggerStop:T.stop,greenery:b})}function fb(s){let e=new Je,t=new Float32Array(1800);for(let r=0;r<t.length;r+=3)t[r]=r%2?-6.44-Math.random()*4:8.13+Math.random()*4,t[r+1]=Math.random()*6,t[r+2]=Math.random()*7-3.5;let n=new Ve(t,3);e.setAttribute("position",n);let i=new cn(e,new Zi({size:.019,color:14412799,transparent:!0,opacity:.54}));return s.add(i),(r,o)=>{if(i.visible=o>=51,!i.visible)return;let a=o>=71&&o<=77;i.material.size=a?.027:.012;for(let c=1;c<t.length;c+=3)t[c]=5-(c*1.391+r*(a?.58:4.4))%6;n.needsUpdate=!0}}var yt=P,di=s=>document.querySelector(s),{clamp:Ah,damp:Eh}=et,db=new Set(["ovenClock","hand:h","hand:m","hand:s","coats","flames","mirror:knife"]),pb={tapHandle:"tap",bathHandle:"bathTap",toilet:"flush"},mb=(s,e)=>s.setAttribute("aria-pressed",String(!!e)),Mm=new Set(["monitor","portraitMonitor"]);function wm(s,e,t,n){let i=di("#view"),r=di("#controls"),o=di("#aim"),{groups:a,survey:c}=e,l=new yt,h=(H,I)=>t.physics.move(H,I,l),u=new Set,d=new Map,f=new Yt(0,0,0,"YXZ"),m=!1,x=!1,g=null,p=0,_=0,v=null,y=null,w=0,b=new vs,S=new ze,E=3.65,T=[];for(let[H,I]of a)if(!db.has(H))for(let A of I.children)A.isMesh&&A.userData.flag!=="mirror"&&!A.isReflector&&T.push(A);let M=t.physics.blockers,R=["mirror:hall","mirror:bath"].map(H=>({id:H,box:new Xe().setFromObject(a.get(H).children[0])})),C=[],O=new yt,G=Object.entries(Rn).map(([H,{drain:I}])=>({id:"drain:"+H,area:new rt(new yt(...I),H==="tub"?.074:H==="bath"?.042:.055)})),W=G.find(H=>H.id==="drain:bath").area,L=M.find(H=>H.containsPoint(W.center)),q=new Xe(new yt(.99,.524,-1.17),new yt(1.11,.648,-.98)),D=[new rt(new yt(1.05,1.955,-.96),.102),new rt(new yt(1.05,.918,-1.12),.123)],B=[["tap",new Xe(new yt(-1.345,.748,-.118),new yt(-.952,.922,.254))],["tap",new Xe(new yt(-1.158,.92,.03),new yt(-.859,1.19,.143))],["bathTap",new Xe(new yt(.029,.7,-1.14),new yt(.506,.846,-.741))],["bathTap",new Xe(new yt(.211,.842,-1.145),new yt(.323,1.018,-.879))],["flush",new Xe(new yt(-.437,.2,-.88),new yt(-.165,.44,-.515))],["hue:L",new Xe(new yt(2.47,.735,-1.32),new yt(2.75,.82,-1.235))],["hue:R",new Xe(new yt(3.02,.735,-1.32),new yt(3.3,.82,-1.235))]],V=new rt(new yt(5.344,.745,1.367),.102),K=new Xe(new yt(4.721,1.662,-.92),new yt(6.012,2.391,-.905)),ee=new Xe(new yt(-2.53,.915,-1.28),new yt(-1.82,.965,-.7)),j=["living","office","bedroom"].map(H=>{let I="ceil:"+H;return{id:I,sphere:new rt(a.get(I).position,.135)}}),Z=[[-6.11,-.96,-.32,"westN"],[-6.11,.53,1.23,"westS"],[7.75,-1.04,-.34,"eastN"],[7.75,.44,1.14,"eastS"]];function ce(H=innerWidth/2,I=innerHeight/2){s.updateMatrixWorld(),S.set(H/innerWidth*2-1,1-I/innerHeight*2),b.setFromCamera(S,s);let A=null,U=E,{origin:te,direction:Q}=b.ray;for(let F of M)F===L&&te.y>F.max.y&&b.ray.intersectsSphere(W)||b.ray.intersectBox(F,O)&&(U=Math.min(U,te.distanceTo(O)+.045));C.length=0,b.far=U;for(let F of b.intersectObjects(T,!1,C)){if(F.distance>U)break;if(!F.object.parent.visible||!F.object.visible)continue;let ne=pb[F.object.name]||F.object.name;U=F.distance,ne!=="sofa"&&ne!=="bedding"&&(A={id:ne,uv:F.uv});break}for(let F of t.candles.list)if(b.ray.intersectSphere(F.sphere,O)&&te.distanceTo(O)<U+.04)return{id:F.id};let ie=t.pickExtra(b.ray,U);if(ie)return{id:ie};let z=t.flock.pick(b.ray,U);if(z>=0)return{id:"duck:"+z};if(a.has("projector")&&b.ray.intersectSphere(V,O)&&te.distanceTo(O)<U)return{id:"projector"};if(t.projector&&b.ray.intersectBox(K,O)&&te.distanceTo(O)<U)return{id:"projector"};for(let F of D)if(b.ray.intersectSphere(F,O)&&te.distanceTo(O)<U)return{id:"valve"};if(b.ray.intersectBox(q,O)&&te.distanceTo(O)<U)return{id:"tubTap"};for(let{id:F,area:ne}of G)if(te.y>ne.center.y&&b.ray.intersectSphere(ne,O)&&te.distanceTo(O)<U)return{id:F};for(let[F,ne]of B)b.ray.intersectBox(ne,O)&&te.distanceTo(O)<U&&(U=te.distanceTo(O),A={id:F});for(let F of j)if(b.ray.intersectSphere(F.sphere,O)&&te.distanceTo(O)<U)return{id:F.id};if(te.y>.93&&b.ray.intersectBox(ee,O)&&te.distanceTo(O)<U)return{id:"stove"};if(Math.abs(Q.x)>1e-6)for(let[F,ne,ae,X]of Z){let he=(F-te.x)/Q.x;if(!(he<.03||he>U||he>3.15)&&(b.ray.at(he,O),O.z>ne&&O.z<ae&&O.y<2.51&&O.y>(X==="westN"?1.48:.858)))return{id:"blind:"+X}}if(Q.z<0){for(let F of R)if(b.ray.intersectBox(F.box,O)&&te.distanceTo(O)<U)return{id:F.id}}return A}function $(){di("#master span").textContent=t.anyLight()?"all lights off":"all lights on"}function J(H){H&&m&&document.exitPointerLock(),r.hidden=!H,di("#menu").setAttribute("aria-expanded",String(H)),$()}function se(H){let I=di("#sound");mb(I,H),I.querySelector("span").textContent=H?"sound on":"sound off"}function ue(H,I){let A=t.activate(H,I,w);return r.hidden||$(),A}function ge(H,I,A=0){if(t.physics.holding())return t.trigger(!0,A)||t.physics.release(A!==2,l),!0;if(A!==0)return!1;let U=ce(H,I);return!!U&&ue(U.id,U.uv)}di("#menu").onclick=()=>J(r.hidden),di("#sound").onclick=()=>t.audio.toggle(),addEventListener("roomsound",H=>se(H.detail)),se(t.audio.enabled),r.onclick=H=>{let I=H.target.closest("button");!I||I.id==="sound"||ue(I.id)};function fe(H,I,A=!1){let U=new yt(...H),te=t.closetL||t.closetR||Math.abs(a.get("closetL").rotation.y)>.1||a.get("closetR").rotation.y>.1;te&&H===c.bookmarks[7][1]&&(U.z=.62);let Q=new ft().setFromRotationMatrix(new Ue().lookAt(U,new yt(...I),s.up));if(l.set(0,0,0),A||U.distanceTo(s.position)<.002){g=null,s.position.copy(U),s.quaternion.copy(Q),f.copy(s.rotation);return}let ie=s.position.clone(),z=[ie],F=ve=>ve.x>-.75&&ve.x<1.41&&ve.z<.35,ne=new yt(-.24,1.44,.65),ae=F(ie)!==F(U);ae&&(t.bathDoor=!0,F(ie)&&z.push(ne));let X=Math.sign(U.x-ie.x),he=[[-1.76,1.45,.76],[-.94,1.45,.82],[.12,1.46,.82],[3.68,1.48,.84],[4.7,1.49,.84]];te&&he.splice(3,1,[2.69,1.48,.65],[3.64,1.48,.66],[3.96,1.48,.79]),(t.fridge||t.freezer||a.get("fridge").rotation.y>.12||a.get("freezer").rotation.y>.12)&&he.unshift([-3.72,1.35,.32],[-2.84,1.35,.35]),X<0&&he.reverse();for(let ve of he)X*(ve[0]-ie.x)>.14&&X*(U.x-ve[0])>.14&&z.push(new yt(...ve));ae&&F(U)&&z.push(ne),z.push(U),g={path:new oo(z),from:s.quaternion.clone(),end:Q,t:0,duration:Ah(.46+ie.distanceTo(U)*.083,.5,1.42)}}c.bookmarks[0]=["living room",[-2.95,1.31,.31],[-5.43,1.04,.19]],c.bookmarks[1]=["shelves & kitchen",[-5.06,1.34,.13],[-3.29,1.31,-.48]],c.bookmarks[2]=["tv & window",[-3.89,1.25,-.1],[-5.7012,.774,-.6344]];for(let[H,[I,A,U]]of c.bookmarks.entries()){let te=document.createElement("button");te.textContent=I,te.onclick=()=>{J(!1),fe(A,U),di("nav [aria-current]")?.removeAttribute("aria-current"),te.setAttribute("aria-current","true"),n&&te.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},di("nav").append(te),H||(te.setAttribute("aria-current","true"),fe(A,U,!0))}function pe(){g&&(g=null,f.copy(s.rotation))}function _e(H,I,A){pe(),f.y-=H*A,f.x=Ah(f.x-I*A,-1.49,1.49)}document.addEventListener("pointerlockchange",()=>{let H=document.pointerLockElement===i;m!==H&&(x=!H);let I=m&&!H&&r.hidden&&!t.record?.picker?.open&&!t.guestbook?.open;m=H,I&&J(!0),o.hidden=!m,y=null,v=null}),i.oncontextmenu=H=>H.preventDefault(),i.onpointerdown=H=>{let I=x&&H.pointerType==="mouse"&&H.button===0;!r.hidden&&(J(!1),!I)||(i.focus(),pe(),H.pointerType==="touch"?(i.setPointerCapture(H.pointerId),d.set(H.pointerId,new ze(H.clientX,H.clientY)),v=d.size===1?{x:H.clientX,y:H.clientY,t:w}:null,d.size===2&&(_=[...d.values()][0].distanceTo([...d.values()][1]))):m?ge(void 0,void 0,H.button):(I||!ge(H.clientX,H.clientY,H.button))&&(i.setPointerCapture(H.pointerId),y=H.pointerId,H.button===0&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})))};let Ee=new yt,k=new yt;function Pe(H){if(pe(),t.physics.holding()){t.physics.adjust(H);return}h(s.position,s.getWorldDirection(Ee).multiplyScalar(Ah(H,-.48,.48)))}i.onpointermove=H=>{if(m){_e(H.movementX,H.movementY,.00245);return}let I=d.get(H.pointerId);if(I){let A=H.clientX,U=H.clientY,te=A-I.x,Q=U-I.y;if(I.set(A,U),v&&Math.hypot(A-v.x,U-v.y)>7&&(v=null),d.size===1&&_e(te,Q,.0044),d.size===2){let[ie,z]=d.values(),F=ie.distanceTo(z);Pe((F-_)*.013),_=F}}else if(y===H.pointerId)_e(H.movementX,H.movementY,.0035);else if(H.pointerType!=="touch"){let A=x?null:ce(H.clientX,H.clientY);i.style.cursor=Oe(A)?/^(pillow|kettlebell|loose):/.test(A.id)?"grab":"pointer":""}},i.onpointerup=i.onpointercancel=H=>{t.triggerStop(),d.delete(H.pointerId),y=null,H.type==="pointerup"&&v&&w-v.t<.42&&ge(H.clientX,H.clientY),v=null};let Le=t.screens.sites;function Oe(H){return H?(t.monitors&&Mm.has(H.id)&&H.uv?Le.link(H.id,H.uv):null)??!0:!1}i.addEventListener("wheel",H=>{if(H.preventDefault(),t.monitors&&!t.physics.holding()){let I=m?ce():ce(H.clientX,H.clientY),A=H.deltaMode===1?16:H.deltaMode===2?innerHeight:1;if(I&&Mm.has(I.id)&&I.uv&&Le.scroll(I.id,I.uv,H.deltaX*A,H.deltaY*A))return}Pe(-H.deltaY*.003)},{passive:!1});for(let H of document.querySelectorAll("[data-move]"))H.onpointerdown=I=>{pe(),H.setPointerCapture(I.pointerId),p=Number(H.dataset.move)},H.onlostpointercapture=H.onpointerup=H.onpointercancel=()=>p=0;window.addEventListener("keydown",H=>{if(H.altKey||H.metaKey||H.ctrlKey&&H.key!=="Control")return;let I=H.key.toLowerCase();if(I==="escape"){document.pointerLockElement===i?J(!0):J(r.hidden);return}I===" "&&H.target.tagName==="BUTTON"||((I===" "||I.startsWith("arrow"))&&H.preventDefault(),u.add(I),!H.repeat&&(I==="m"?se(t.audio.toggle()):I==="l"?ue("master"):I==="r"&&ue("reset")))}),window.onkeyup=H=>u.delete(H.key.toLowerCase()),window.onblur=()=>{u.clear(),p=0,y=null,d.clear(),v=null};let Re=(H,I)=>+(u.has(H)||u.has(I)),ct=0;function le(H,I){w=I;let A=Re("d","arrowright")-Re("a","arrowleft"),U=Re("w","arrowup")-Re("s","arrowdown")+p,te=Re("e"," ")-Re("q","control");if((A||U||te)&&pe(),g){g.t=Math.min(1,g.t+H/g.duration);let Q=g.t*g.t*(3-2*g.t);g.path.getPointAt(Q,s.position),s.quaternion.slerpQuaternions(g.from,g.end,Q),g.t===1&&pe()}else{let Q=s.rotation;Q.x=Eh(Q.x,f.x,19,H),Q.y=Eh(Q.y,f.y,19,H),Q.z=Eh(Q.z,-A*.034,9,H),s.getWorldDirection(Ee),k.set(A*Math.cos(Q.y),te,-A*Math.sin(Q.y)).addScaledVector(Ee,U),k.normalize().multiplyScalar(u.has("shift")?5.1:2.3),l.lerp(k,1-Math.exp(-H*9)),l.lengthSq()>1e-6&&h(s.position,k.copy(l).multiplyScalar(H))}m&&I>ct&&(ct=I+.08,o.classList.toggle("hot",Oe(ce()))),t.update(H,I,l)}return{update:le,fly:fe,pick:ce,vel:l}}var ns=s=>document.querySelector(s),Ch=ns("#view"),ko=matchMedia("(pointer:coarse)").matches||innerWidth<760,Bi=new Ic({canvas:Ch,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Os=new vn;Os.background=new Ce("#a3caed");var In=new wt(65,1,.032,60);In.rotation.order="YXZ";var Rh=Math.min(devicePixelRatio,ko?1.6:1.5),Vo=Rh,ts=0,Fs=0;function Ih(){Bi.setPixelRatio(Vo),Bi.setSize(innerWidth,innerHeight,!1),In.aspect=innerWidth/innerHeight,In.fov=In.aspect<.8?78:65,In.updateProjectionMatrix()}Ih();addEventListener("resize",Ih);async function gb(){let s=await jd(Os,c=>ns("progress").value=c),e=bm(s,Os,In,ko);Kd(Os,In,s);let t=Vd(Bi,s,ko),n=Zd(Bi,Os,In,s.u,ko),i=wm(In,s,e,ko);location.hostname==="127.0.0.1"&&(window.preview={scene:Os,camera:In,model:s,sim:e,flight:i,pose:(c,l)=>i.fly(c,l,!0),renderer:Bi});let r=0,o=0,a=0;ns("progress").value=.91,Bi.setAnimationLoop(c=>{let l=c/1e3,h=r?l-r:1/60,u=Math.min(.055,h);if(r=l,i.update(u,l),t(l),e.screens.draw(Bi,In,l),n(l,e),e.screens.sites.render(In,e.monitors,()=>Bi.render(Os,In)),e.record.overlay(Bi),ns("#load")&&ns("#load").remove(),h>.4){a=o=0;return}if(a+=h,o++,a>=.7){ns("#stats").textContent=Math.round(o/a)+" fps \xB7 webgl2 \xB7 "+Ch.width+"\xD7"+Ch.height;let d=o/a;ts=d<46?ts+1:0,Fs=d>57?Fs+1:0;let f=e.mirrors;ts>=2&&f.quality>.5?(f.quality-=.25,ts=Fs=0):ts>=2&&Vo>.8||Fs>=10&&Vo<Rh?(Vo=et.clamp(Vo+(ts?-.2:.1),.8,Rh),Ih(),ts=Fs=0):Fs>=10&&f.quality<1&&(f.quality+=.25,ts=Fs=0),a=0,o=0}})}gb().catch(s=>{console.error(s),ns("#load").textContent="could not load apartment \u2014 tap to retry",ns("#load").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
