(()=>{var gd=0,Lu=1,md=2;var Qo=1,Do=2,Mi=3,ai=0,rn=1,hn=2,Di=0,As=1,Jn=2,Ru=3,Jo=4,_d=5,ps=100,yd=101,wd=102,xd=103,vd=104,Od=200,Sd=201,Md=202,zd=203,tc=204,nc=205,kd=206,bd=207,Cd=208,Nd=209,Ed=210,Gd=211,Td=212,Wd=213,qd=214,vc=0,Oc=1,Sc=2,Us=3,Mc=4,zc=5,kc=6,bc=7,Vu=0,Ad=1,Ud=2,Ji=0,Ld=1,Rd=2,Vd=3,Cc=4,Id=5,Pd=6,jd=7,ku="attached",Xd="detached",Iu=300,Qs=301,Ds=302,Rr=303,Nc=304,Bo=306,Mn=1e3,mi=1001,zr=1002,nn=1003,Ec=1004;var Js=1005;var Yt=1006,Vr=1007;var In=1008;var ci=1009,Pu=1010,ju=1011,Ir=1012,Gc=1013,_s=1014,Bn=1015,Nn=1016,Tc=1017,Wc=1018,Pr=1020,Xu=35902,Ku=35899,Fu=1021,Yu=1022,Pn=1023,kr=1026,jr=1027,qc=1028,Ac=1029,Zu=1030,Uc=1031;var Lc=1033,Ho=33776,$o=33777,ea=33778,ta=33779,Rc=35840,Vc=35841,Ic=35842,Pc=35843,jc=36196,Xc=37492,Kc=37496,Fc=37808,Yc=37809,Zc=37810,Qc=37811,Dc=37812,Jc=37813,Bc=37814,Hc=37815,$c=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,cl=36283,ll=36284,ul=36285,hl=36286;var Ls=2300,Rs=2301,ec=2302,bu=2400,Cu=2401,Nu=2402,Kd=2500;var Qu=0,na=1,Xr=2,Fd=3200,Yd=3201;var Du=0,Zd=1,li="",Nt="srgb",sn="srgb-linear",So="linear",mt="srgb";var qs=7680;var Eu=519,Qd=512,Dd=513,Jd=514,Ju=515,Bd=516,Hd=517,$d=518,ep=519,ic=35044;var Bu="300 es",ri=2e3,Mo=2001;var ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,vo=Math.PI/180,Vs=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Hu(i,e){return(i%e+e)%e}function mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _m(i,e,t){return i!==e?(t-i)/(e-i):0}function Oo(i,e,t){return(1-t)*i+t*e}function ym(i,e,t,n){return Oo(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(Hu(i,e*2)-e)}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sm(i,e){return i+Math.random()*(e-i)}function Mm(i){return i*(.5-Math.random())}function zm(i){i!==void 0&&(Wf=i);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function km(i){return i*vo}function bm(i){return i*Vs}function Cm(i){return(i&i-1)===0&&i!==0}function Nm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Em(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $u={DEG2RAD:vo,RAD2DEG:Vs,generateUUID:oi,clamp:st,euclideanModulo:Hu,mapLinear:mm,inverseLerp:_m,lerp:Oo,damp:ym,pingpong:wm,smoothstep:xm,smootherstep:vm,randInt:Om,randFloat:Sm,randFloatSpread:Mm,seededRandom:zm,degToRad:km,radToDeg:bm,isPowerOfTwo:Cm,ceilPowerOfTwo:Nm,floorPowerOfTwo:Em,setQuaternionFromProperEuler:Gm,normalize:gt,denormalize:si},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==_){let m=1-a,p=c*f+l*d+u*_+h*x,z=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){let M=Math.sqrt(g),O=Math.atan2(M,p*z);m=Math.sin(m*O)/M,a=Math.sin(a*O)/M}let y=a*z;if(c=c*m+f*y,l=l*m+d*y,u=u*m+_*y,h=h*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*d-l*f,e[t+1]=c*_+u*f+l*h-a*d,e[t+2]=l*_+u*d+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new A,qf=new zn,He=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],x=s[0],m=s[3],p=s[6],z=s[1],g=s[4],y=s[7],M=s[2],O=s[5],b=s[8];return r[0]=o*x+a*z+c*M,r[3]=o*m+a*g+c*O,r[6]=o*p+a*y+c*b,r[1]=l*x+u*z+h*M,r[4]=l*m+u*g+h*O,r[7]=l*p+u*y+h*b,r[2]=f*x+d*z+_*M,r[5]=f*m+d*g+_*O,r[8]=f*p+d*y+_*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,_=t*h+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(eu.makeScale(e,t)),this}rotate(e){return this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eu=new He;function eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=br("canvas");return i.style.display="block",i}var Af={};function Cr(i){i in Af||(Af[i]=!0,console.warn(i))}function np(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Uf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:So,toXYZ:Uf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Uf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var at=Tm();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=br("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wm=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tu(s[o].image)):r.push(tu(s[o]))}else r=tu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qm=0,nu=new A,Zt=class i extends ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=Yt,o=In,a=Pn,c=ci,l=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=oi(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Iu;Zt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,y=(d+1)/2,M=(p+1)/2,O=(u+f)/4,b=(h+x)/4,N=(_+m)/4;return g>y&&g>M?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=O/n,r=b/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=O/s,r=N/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=N/r),this.set(n,s,r,t),this}let z=Math.sqrt((m-_)*(m-_)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(z)<.001&&(z=1),this.x=(m-_)/z,this.y=(h-x)/z,this.z=(f-u)/z,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Zt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),Ga.subVectors(this.max,fo),hr.subVectors(e.a,fo),fr.subVectors(e.b,fo),dr.subVectors(e.c,fo),as.subVectors(fr,hr),cs.subVectors(dr,fr),Es.subVectors(hr,dr);let t=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Es.z,Es.y,as.z,0,-as.x,cs.z,0,-cs.x,Es.z,0,-Es.x,-as.y,as.x,0,-cs.y,cs.x,0,-Es.y,Es.x,0];return!iu(t,hr,fr,dr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!iu(t,hr,fr,dr,Ga))?!1:(Ta.crossVectors(as,cs),t=[Ta.x,Ta.y,Ta.z],iu(t,hr,fr,dr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new A,new A,new A,new A,new A,new A,new A,new A],ti=new A,Ea=new Ln,hr=new A,fr=new A,dr=new A,as=new A,cs=new A,Es=new A,fo=new A,Ga=new A,Ta=new A,Gs=new A;function iu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=e.dot(Gs),l=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Am=new Ln,po=new A,su=new A,kn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Am.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(su)),this.expandByPoint(po.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new A,ru=new A,Wa=new A,ls=new A,ou=new A,qa=new A,au=new A,Is=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ru.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=ls.dot(this.direction),c=-ls.dot(Wa),l=ls.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ru).addScaledVector(Wa,f),d}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){ou.subVectors(t,e),qa.subVectors(n,e),au.crossVectors(ou,qa);let o=this.direction.dot(au),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);let c=a*this.direction.dot(qa.crossVectors(ls,qa));if(c<0)return null;let l=a*this.direction.dot(ou.cross(ls));if(l<0||c+l>o)return null;let u=-a*ls.dot(au);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,_,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,_,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+_*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,_=l*u,x=l*h;t[0]=f+x*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,_=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,x=a*h;t[0]=c*u,t[4]=_*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+_,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Lm)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),us.crossVectors(n,An),us.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),us.crossVectors(n,An)),us.normalize(),Aa.crossVectors(An,us),s[0]=us.x,s[4]=Aa.x,s[8]=An.x,s[1]=us.y,s[5]=Aa.y,s[9]=An.y,s[2]=us.z,s[6]=Aa.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],x=n[6],m=n[10],p=n[14],z=n[3],g=n[7],y=n[11],M=n[15],O=s[0],b=s[4],N=s[8],v=s[12],w=s[1],E=s[5],q=s[9],j=s[13],F=s[2],H=s[6],te=s[10],ae=s[14],B=s[3],me=s[7],Oe=s[11],Ge=s[15];return r[0]=o*O+a*w+c*F+l*B,r[4]=o*b+a*E+c*H+l*me,r[8]=o*N+a*q+c*te+l*Oe,r[12]=o*v+a*j+c*ae+l*Ge,r[1]=u*O+h*w+f*F+d*B,r[5]=u*b+h*E+f*H+d*me,r[9]=u*N+h*q+f*te+d*Oe,r[13]=u*v+h*j+f*ae+d*Ge,r[2]=_*O+x*w+m*F+p*B,r[6]=_*b+x*E+m*H+p*me,r[10]=_*N+x*q+m*te+p*Oe,r[14]=_*v+x*j+m*ae+p*Ge,r[3]=z*O+g*w+y*F+M*B,r[7]=z*b+g*E+y*H+M*me,r[11]=z*N+g*q+y*te+M*Oe,r[15]=z*v+g*j+y*ae+M*Ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],x=e[7],m=e[11],p=e[15];return _*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],x=e[13],m=e[14],p=e[15],z=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,g=_*f*l-u*m*l-_*c*d+o*m*d+u*c*p-o*f*p,y=u*x*l-_*h*l+_*a*d-o*x*d-u*a*p+o*h*p,M=_*h*c-u*x*c-_*a*f+o*x*f+u*a*m-o*h*m,O=t*z+n*g+s*y+r*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/O;return e[0]=z*b,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*b,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*b,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*b,e[4]=g*b,e[5]=(u*m*r-_*f*r+_*s*d-t*m*d-u*s*p+t*f*p)*b,e[6]=(_*c*r-o*m*r-_*s*l+t*m*l+o*s*p-t*c*p)*b,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*b,e[8]=y*b,e[9]=(_*h*r-u*x*r-_*n*d+t*x*d+u*n*p-t*h*p)*b,e[10]=(o*x*r-_*a*r+_*n*l-t*x*l-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*b,e[12]=M*b,e[13]=(u*x*s-_*h*s+_*n*f-t*x*f-u*n*m+t*h*m)*b,e[14]=(_*a*s-o*x*s-_*n*c+t*x*c+o*n*m-t*a*m)*b,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,_=r*h,x=o*u,m=o*h,p=a*h,z=c*l,g=c*u,y=c*h,M=n.x,O=n.y,b=n.z;return s[0]=(1-(x+p))*M,s[1]=(d+y)*M,s[2]=(_-g)*M,s[3]=0,s[4]=(d-y)*O,s[5]=(1-(f+p))*O,s[6]=(m+z)*O,s[7]=0,s[8]=(_+g)*b,s[9]=(m-z)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/r,u=1/o,h=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ri,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,x;if(c)_=r/(o-r),x=o*r/(o-r);else if(a===ri)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mo)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,x;if(c)_=1/(o-r),x=o/(o-r);else if(a===ri)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mo)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new A,ni=new Ze,Um=new A(0,0,0),Lm=new A(1,1,1),us=new A,Aa=new A,An=new A,Rf=new Ze,Vf=new zn,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,If=new A,gr=new zn,Li=new Ze,Ua=new A,go=new A,Vm=new A,Im=new zn,Pf=new A(1,0,0),jf=new A(0,1,0),Xf=new A(0,0,1),Kf={type:"added"},Pm={type:"removed"},mr={type:"childadded",child:null},cu={type:"childremoved",child:null},Gt=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Rn,n=new zn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new He}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(go,Ua,this.up):Li.lookAt(Ua,go,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Li),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new A(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new A,Ri=new A,lu=new A,Vi=new A,_r=new A,yr=new A,Ff=new A,uu=new A,hu=new A,fu=new A,du=new ht,pu=new ht,gu=new ht,ds=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ri.subVectors(n,t),lu.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Ri),c=ii.dot(lu),l=Ri.dot(Ri),u=Ri.dot(lu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return du.setScalar(0),pu.setScalar(0),gu.setScalar(0),du.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(du,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ri.subVectors(e,t),ii.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ii.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),yr.subVectors(r,n),uu.subVectors(e,n);let c=_r.dot(uu),l=yr.dot(uu);if(c<=0&&l<=0)return t.copy(n);hu.subVectors(e,s);let u=_r.dot(hu),h=yr.dot(hu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(_r,o);fu.subVectors(e,r);let d=_r.dot(fu),_=yr.dot(fu);if(_>=0&&d<=_)return t.copy(r);let x=d*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(yr,a);let m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return Ff.subVectors(r,s),a=(h-u)/(h-u+(d-_)),t.copy(s).addScaledVector(Ff,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(_r,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},La={h:0,s:0,l:0};function mu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Hu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mu(o,r,e+1/3),this.g=mu(o,r,e),this.b=mu(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return at.workingToColorSpace(ln.copy(this),e),Math.round(st(ln.r*255,0,255))*65536+Math.round(st(ln.g*255,0,255))*256+Math.round(st(ln.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Nt){at.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(La);let n=Oo(hs.h,La.h,t),s=Oo(hs.s,La.s,t),r=Oo(hs.l,La.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new We;We.NAMES=ip;var jm=0,bn=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=As,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new A,Ra=new qe,Xm=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var bo=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Km=0,Dn=new Ze,_u=new Gt,wr=new A,Un=new Ln,mo=new Ln,Ht=new A,lt=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?Co:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(Un.min,mo.min),Un.expandByPoint(Ht),Ht.addVectors(Un.max,mo.max),Un.expandByPoint(Ht)):(Un.expandByPoint(mo.min),Un.expandByPoint(mo.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ht.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),Ht.add(wr)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new A,c[N]=new A;let l=new A,u=new A,h=new A,f=new qe,d=new qe,_=new qe,x=new A,m=new A;function p(N,v,w){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),_.sub(f);let E=1/(d.x*_.y-_.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(E),a[N].add(x),a[v].add(x),a[w].add(x),c[N].add(m),c[v].add(m),c[w].add(m))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let N=0,v=z.length;N<v;++N){let w=z[N],E=w.start,q=w.count;for(let j=E,F=E+q;j<F;j+=3)p(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let g=new A,y=new A,M=new A,O=new A;function b(N){M.fromBufferAttribute(s,N),O.copy(M);let v=a[N];g.copy(v),g.sub(M.multiplyScalar(M.dot(v))).normalize(),y.crossVectors(O,v);let E=y.dot(c[N])<0?-1:1;o.setXYZW(N,g.x,g.y,g.z,E)}for(let N=0,v=z.length;N<v;++N){let w=z[N],E=w.start,q=w.count;for(let j=E,F=E+q;j<F;j+=3)b(e.getX(j+0)),b(e.getX(j+1)),b(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,u=new A,h=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,_=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[_++]=l[d++]}return new Mt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yf=new Ze,Ts=new Is,Va=new kn,Zf=new A,Ia=new A,Pa=new A,ja=new A,yu=new A,Xa=new A,Qf=new A,Ka=new A,$e=class extends Gt{constructor(e=new lt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(yu.fromBufferAttribute(h,e),o?Xa.addScaledVector(yu,u):Xa.addScaledVector(yu.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Va.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Va,Zf)===null||Ts.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let m=f[_],p=o[m.materialIndex],z=Math.max(m.start,d.start),g=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=z,M=g;y<M;y+=3){let O=a.getX(y),b=a.getX(y+1),N=a.getX(y+2);s=Fa(this,p,e,n,l,u,h,O,b,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=_,p=x;m<p;m+=3){let z=a.getX(m),g=a.getX(m+1),y=a.getX(m+2);s=Fa(this,o,e,n,l,u,h,z,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let m=f[_],p=o[m.materialIndex],z=Math.max(m.start,d.start),g=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=z,M=g;y<M;y+=3){let O=y,b=y+1,N=y+2;s=Fa(this,p,e,n,l,u,h,O,b,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=_,p=x;m<p;m+=3){let z=m,g=m+1,y=m+2;s=Fa(this,o,e,n,l,u,h,z,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fm(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ai,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ia),i.getVertexPosition(c,Pa),i.getVertexPosition(l,ja);let u=Fm(i,e,t,n,Ia,Pa,ja,Qf);if(u){let h=new A;ds.getBarycoord(Qf,Ia,Pa,ja,h),s&&(u.uv=ds.getInterpolatedAttribute(s,a,c,l,h,new qe)),r&&(u.uv1=ds.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=ds.getInterpolatedAttribute(o,a,c,l,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new A,materialIndex:0};ds.getNormal(Ia,Pa,ja,f.normal),u.face=f,u.barycoord=h}return u}var yi=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function _(x,m,p,z,g,y,M,O,b,N,v){let w=y/b,E=M/N,q=y/2,j=M/2,F=O/2,H=b+1,te=N+1,ae=0,B=0,me=new A;for(let Oe=0;Oe<te;Oe++){let Ge=Oe*E-j;for(let Be=0;Be<H;Be++){let pt=Be*w-q;me[x]=pt*z,me[m]=Ge*g,me[p]=F,l.push(me.x,me.y,me.z),me[x]=0,me[m]=0,me[p]=O>0?1:-1,u.push(me.x,me.y,me.z),h.push(Be/b),h.push(1-Oe/N),ae+=1}}for(let Oe=0;Oe<N;Oe++)for(let Ge=0;Ge<b;Ge++){let Be=f+Ge+H*Oe,pt=f+Ge+H*(Oe+1),zt=f+(Ge+1)+H*(Oe+1),ct=f+(Ge+1)+H*Oe;c.push(Be,pt,ct),c.push(pt,zt,ct),B+=6}a.addGroup(d,B,v),d+=B,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ia={clone:Bs,merge:fn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new A,Df=new qe,Jf=new qe,Xt=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Jf),t.subVectors(Jf,Df)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xr=-90,vr=1,ac=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(xr,vr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(xr,vr,e,t);r.layers=this.layers,this.add(r);let o=new Xt(xr,vr,e,t);o.layers=this.layers,this.add(o);let a=new Xt(xr,vr,e,t);a.layers=this.layers,this.add(a);let c=new Xt(xr,vr,e,t);c.layers=this.layers,this.add(c);let l=new Xt(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Eo=class extends Zt{constructor(e=[],t=Qs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Di});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===In&&(t.minFilter=Yt),new ac(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ft=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Go=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var To=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new A,Tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Bf=new A,Hf=new ht,$f=new ht,Jm=new A,ed=new Ze,Ya=new A,wu=new kn,td=new Ze,xu=new Is,Wo=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(s),e.ray.intersectsSphere(wu)!==!1&&(td.copy(s).invert(),xu.copy(e.ray).applyMatrix4(td),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hf.fromBufferAttribute(s.attributes.skinIndex,e),$f.fromBufferAttribute(s.attributes.skinWeight,e),Bf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$f.getComponent(r);if(o!==0){let a=Hf.getComponent(r);ed.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jm.copy(Bf).applyMatrix4(ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ps=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,u=nn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nd=new Ze,Bm=new Ze,qo=class i{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Bm;nd.multiplyMatrices(a,t[r]),nd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ps(t,e,e,Pn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},gs=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ze,id=new Ze,Za=[],sd=new Ln,Hm=new Ze,_o=new $e,yo=new kn,js=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),sd.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),yo.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),id.multiplyMatrices(n,Or),_o.matrixWorld=id,_o.raycast(e,Za);for(let o=0,a=Za.length;o<a;o++){let c=Za[o];c.instanceId=r,c.object=this,t.push(c)}Za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,qc,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vu=new A,$m=new A,e_=new He,gi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vu.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e_.getNormalMatrix(e),s=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new kn,t_=new qe(.5,.5),Qa=new A,qr=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],x=r[9],m=r[10],p=r[11],z=r[12],g=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,p-_,M-z).normalize(),s[1].setComponents(l+o,d+u,p+_,M+z).normalize(),s[2].setComponents(l+a,d+h,p+x,M+g).normalize(),s[3].setComponents(l-a,d-h,p-x,M-g).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,M-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-y).normalize(),t===ri)s[5].setComponents(l+c,d+f,p+m,M+y).normalize();else if(t===Mo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=t_.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new A,uc=new A,rd=new Ze,wo=new Is,Da=new kn,Ou=new A,od=new A,Xs=class extends Gt{constructor(e=new lt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lc.distanceTo(uc);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;rd.copy(s).invert(),wo.copy(e.ray).applyMatrix4(rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=d,m=_-1;x<m;x+=l){let p=u.getX(x),z=u.getX(x+1),g=Ja(this,e,wo,c,p,z,x);g&&t.push(g)}if(this.isLineLoop){let x=u.getX(_-1),m=u.getX(d),p=Ja(this,e,wo,c,x,m,_-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=d,m=_-1;x<m;x+=l){let p=Ja(this,e,wo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ja(this,e,wo,c,_-1,d,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),uc.fromBufferAttribute(a,r),t.distanceSqToSegment(lc,uc,Ou,od)>n)return;Ou.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ou);if(!(l<e.near||l>e.far))return{distance:l,point:od.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ad=new A,cd=new A,Ks=class extends Xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(cd);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends Xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ms=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ld=new Ze,Gu=new Is,Ba=new kn,Ha=new A,wi=class extends Gt{constructor(e=new lt,t=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;ld.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,x=d;_<x;_++){let m=l.getX(_);Ha.fromBufferAttribute(h,m),ud(Ha,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,x=d;_<x;_++)Ha.fromBufferAttribute(h,_),ud(Ha,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ud(i,e,t,n,s,r,o){let a=Gu.distanceSqToPoint(i);if(a<t){let c=new A;Gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends Zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lo=class extends Zt{constructor(e,t,n=_s,s,r,o,a=nn,c=nn,l,u=kr,h=1){if(u!==kr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class i extends lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,_=n*2+r,x=s+1,m=new A,p=new A;for(let z=0;z<=_;z++){let g=0,y=0,M=0,O=0;if(z<=n){let v=z/n,w=v*Math.PI/2;y=-u-e*Math.cos(w),M=e*Math.sin(w),O=-e*Math.cos(w),g=v*h}else if(z<=n+r){let v=(z-n)/r;y=-u+v*t,M=e,O=0,g=h+v*f}else{let v=(z-n-r)/n,w=v*Math.PI/2;y=u+e*Math.sin(w),M=e*Math.cos(w),O=e*Math.sin(w),g=h+f+v*h}let b=Math.max(0,Math.min(1,g/d)),N=0;z===0?N=.5/s:z===_&&(N=-.5/s);for(let v=0;v<=s;v++){let w=v/s,E=w*Math.PI*2,q=Math.sin(E),j=Math.cos(E);p.x=-M*j,p.y=y,p.z=M*q,a.push(p.x,p.y,p.z),m.set(-M*j,O,M*q),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+N,b)}if(z>0){let v=(z-1)*x;for(let w=0;w<s;w++){let E=v+w,q=v+w+1,j=z*x+w,F=z*x+w+1;o.push(E,q,j),o.push(q,F,j)}}}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ur=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],_=0,x=[],m=n/2,p=0;z(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function z(){let y=new A,M=new A,O=0,b=(t-e)/n;for(let N=0;N<=r;N++){let v=[],w=N/r,E=w*(t-e)+e;for(let q=0;q<=s;q++){let j=q/s,F=j*c+a,H=Math.sin(F),te=Math.cos(F);M.x=E*H,M.y=-w*n+m,M.z=E*te,h.push(M.x,M.y,M.z),y.set(H,b,te).normalize(),f.push(y.x,y.y,y.z),d.push(j,1-w),v.push(_++)}x.push(v)}for(let N=0;N<s;N++)for(let v=0;v<r;v++){let w=x[v][N],E=x[v+1][N],q=x[v+1][N+1],j=x[v][N+1];(e>0||v!==0)&&(u.push(w,E,j),O+=3),(t>0||v!==r-1)&&(u.push(E,q,j),O+=3)}l.addGroup(p,O,0),p+=O}function g(y){let M=_,O=new qe,b=new A,N=0,v=y===!0?e:t,w=y===!0?1:-1;for(let q=1;q<=s;q++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),_++;let E=_;for(let q=0;q<=s;q++){let F=q/s*c+a,H=Math.cos(F),te=Math.sin(F);b.x=v*te,b.y=m*w,b.z=v*H,h.push(b.x,b.y,b.z),f.push(0,w,0),O.x=H*.5+.5,O.y=te*.5*w+.5,d.push(O.x,O.y),_++}for(let q=0;q<s;q++){let j=M+q,F=E+q;y===!0?u.push(F,F+1,j):u.push(F+1,F,j),N+=3}l.addGroup(p,N,y===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vo=class i extends Ur{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hc=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(z){let g=new A,y=new A,M=new A;for(let O=0;O<t.length;O+=3)d(t[O+0],g),d(t[O+1],y),d(t[O+2],M),c(g,y,M,z)}function c(z,g,y,M){let O=M+1,b=[];for(let N=0;N<=O;N++){b[N]=[];let v=z.clone().lerp(y,N/O),w=g.clone().lerp(y,N/O),E=O-N;for(let q=0;q<=E;q++)q===0&&N===O?b[N][q]=v:b[N][q]=v.clone().lerp(w,q/E)}for(let N=0;N<O;N++)for(let v=0;v<2*(O-N)-1;v++){let w=Math.floor(v/2);v%2===0?(f(b[N][w+1]),f(b[N+1][w]),f(b[N][w])):(f(b[N][w+1]),f(b[N+1][w+1]),f(b[N+1][w]))}}function l(z){let g=new A;for(let y=0;y<r.length;y+=3)g.x=r[y+0],g.y=r[y+1],g.z=r[y+2],g.normalize().multiplyScalar(z),r[y+0]=g.x,r[y+1]=g.y,r[y+2]=g.z}function u(){let z=new A;for(let g=0;g<r.length;g+=3){z.x=r[g+0],z.y=r[g+1],z.z=r[g+2];let y=m(z)/2/Math.PI+.5,M=p(z)/Math.PI+.5;o.push(y,1-M)}_(),h()}function h(){for(let z=0;z<o.length;z+=6){let g=o[z+0],y=o[z+2],M=o[z+4],O=Math.max(g,y,M),b=Math.min(g,y,M);O>.9&&b<.1&&(g<.2&&(o[z+0]+=1),y<.2&&(o[z+2]+=1),M<.2&&(o[z+4]+=1))}}function f(z){r.push(z.x,z.y,z.z)}function d(z,g){let y=z*3;g.x=e[y+0],g.y=e[y+1],g.z=e[y+2]}function _(){let z=new A,g=new A,y=new A,M=new A,O=new qe,b=new qe,N=new qe;for(let v=0,w=0;v<r.length;v+=9,w+=6){z.set(r[v+0],r[v+1],r[v+2]),g.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),O.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),M.copy(z).add(g).add(y).divideScalar(3);let E=m(M);x(O,w+0,z,E),x(b,w+2,g,E),x(N,w+4,y,E)}}function x(z,g,y,M){M<0&&z.x===1&&(o[g]=z.x-1),y.x===0&&y.z===0&&(o[g]=M/2/Math.PI+.5)}function m(z){return Math.atan2(z.z,-z.x)}function p(z){return Math.atan2(-z.y,Math.sqrt(z.x*z.x+z.z*z.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Io=class i extends hc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var un=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],_=[],x=[],m=[];for(let p=0;p<u;p++){let z=p*f-o;for(let g=0;g<l;g++){let y=g*h-r;_.push(y,-z,0),x.push(0,0,1),m.push(g/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let z=0;z<a;z++){let g=z+l*p,y=z+l*(p+1),M=z+1+l*(p+1),O=z+1+l*p;d.push(g,y,O),d.push(y,M,O)}this.setIndex(d),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Po=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new A,f=new A,d=[],_=[],x=[],m=[];for(let p=0;p<=n;p++){let z=[],g=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let O=M/t;h.x=-e*Math.cos(s+O*r)*Math.sin(o+g*a),h.y=e*Math.cos(o+g*a),h.z=e*Math.sin(s+O*r)*Math.sin(o+g*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(O+y,1-g),z.push(l++)}u.push(z)}for(let p=0;p<n;p++)for(let z=0;z<t;z++){let g=u[p][z+1],y=u[p][z],M=u[p+1][z],O=u[p+1][z+1];(p!==0||o>0)&&d.push(g,y,O),(p!==n-1||c<Math.PI)&&d.push(y,M,O)}this.setIndex(d),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Et=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fc=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function n_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function i_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function sp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Nu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,c=2*n-t;break;case Nu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),x=_*_,m=x*_,p=-f*m+2*f*x-f*_,z=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*_+1,g=(-1-d)*m+(1.5+d)*x+.5*_,y=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+z*o[l+M]+g*o[c+M]+y*o[h+M];return r}},gc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},mc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&n_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let x=t[h+_];if(x!==t[f+_]||x!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Rs;var Fi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ls;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var xi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};xi.prototype.ValueTypeName="number";var _c=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},vi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Ls;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,n=[],s=Kd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(r_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=i_(c);c=hd(c,1,u),l=hd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new xi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,_,x){if(d.length!==0){let m=[],p=[];sp(d,m,p,_),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let x=0;x<f[_].morphTargets.length;x++)d[f[_].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let z=0;z!==f[_].morphTargets.length;++z){let g=f[_];m.push(g.time),p.push(g.morphTarget===x?1:0)}s.push(new xi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Oi,d+".position",f,"pos",s),n(vi,d+".quaternion",f,"rot",s),n(Oi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function s_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return jo;case"quaternion":return vi;case"bool":case"boolean":return Fi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function r_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=s_(i.type);if(i.times===void 0){let t=[],n=[];sp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rp=new yc,Si=class{constructor(e){this.manager=e!==void 0?e:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Tu=class extends Error{constructor(e,t){super(e),this.response=t}},Lr=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ii[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,x=0,m=new ReadableStream({start(p){z();function z(){h.read().then(({done:g,value:y})=>{if(g)p.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:d});for(let O=0,b=u.length;O<b;O++){let N=u[O];N.onProgress&&N.onProgress(M)}p.enqueue(y),z()}},g=>{p.error(g)})}}});return new Response(m)}else throw new Tu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{_i.add(`file:${e}`,l);let u=Ii[e];delete Ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Ii[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,wc=class extends Si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Sr.get(o);h===void 0&&(h=[],Sr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=br("img");function c(){u(),t&&t(this);let h=Sr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),_i.remove(`image:${e}`);let f=Sr.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Zi=class extends Si{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,o=new wc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fs=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ko=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Su=new Ze,fd=new A,dd=new A,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),Su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=class extends Fo{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ys=class extends Fs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pd=new Ze,xo=new A,Mu=new A,qu=class extends Fo{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(xo),Mu.copy(n.position),Mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mu),n.updateMatrixWorld(),s.makeTranslation(-xo.x,-xo.y,-xo.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,n.coordinateSystem,n.reversedDepth)}},Yo=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vn=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends Fo{constructor(){super(new Vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Au}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zu=new WeakMap,Zo=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(zu.has(o)===!0)s&&s(zu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),zu.set(c,l),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nh="\\[\\]\\.:\\/",o_=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",a_="[^"+nh.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",ih),l_=/(WCOD+)?/.source.replace("WCOD",a_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),h_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),f_=new RegExp("^"+c_+l_+u_+h_+"$"),d_=["material","materials","bones","map"],Uu=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(e){let t=f_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Uu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);function sh(i,e,t,n){let s=p_(n);switch(t){case Fu:return i*e;case qc:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case Zu:return i*e*2/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case Yu:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Lc:return i*e*4/s.components*s.byteLength;case Ho:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Pc:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rl:case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p_(i){switch(i){case ci:case Pu:return{byteLength:1,components:1};case Ir:case ju:case Nn:return{byteLength:2,components:1};case Tc:case Wc:return{byteLength:2,components:4};case _s:case Gc:case Bn:return{byteLength:4,components:1};case Xu:case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Np(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m_(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],x=h[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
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
#endif`,M_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z_=`#ifdef USE_BATCHING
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
#endif`,k_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,G_=`#ifdef USE_BUMPMAP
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I_=`#define PI 3.141592653589793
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
} // validated`,P_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j_=`vec3 transformedNormal = objectNormal;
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
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sy=`#ifdef USE_GRADIENTMAP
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
}`,ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cy=`uniform bool receiveShadow;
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
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,py=`PhysicalMaterial material;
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
#endif`,gy=`struct PhysicalMaterial {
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
}`,my=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,My=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ey=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,By=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ew=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tw=`float getShadowMask() {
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
}`,nw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iw=`#ifdef USE_SKINNING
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
#endif`,sw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rw=`#ifdef USE_SKINNING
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
#endif`,ow=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uw=`#ifdef USE_TRANSMISSION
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
#endif`,hw=`#ifdef USE_TRANSMISSION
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_w=`uniform sampler2D t2D;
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
}`,yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ww=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`#include <common>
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
}`,Sw=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,zw=`#define DISTANCE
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cw=`uniform float scale;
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
}`,Nw=`uniform vec3 diffuse;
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
}`,Ew=`#include <common>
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Tw=`#define LAMBERT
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
}`,Ww=`#define LAMBERT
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
}`,qw=`#define MATCAP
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
}`,Aw=`#define MATCAP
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
}`,Uw=`#define NORMAL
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
}`,Lw=`#define NORMAL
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
}`,Rw=`#define PHONG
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
}`,Vw=`#define PHONG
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
}`,Iw=`#define STANDARD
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
}`,Pw=`#define STANDARD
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
}`,jw=`#define TOON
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
}`,Xw=`#define TOON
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
}`,Kw=`uniform float size;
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
}`,Fw=`uniform vec3 diffuse;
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
}`,Yw=`#include <common>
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
}`,Zw=`uniform vec3 color;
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
}`,Qw=`uniform float rotation;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:__,alphahash_pars_fragment:y_,alphamap_fragment:w_,alphamap_pars_fragment:x_,alphatest_fragment:v_,alphatest_pars_fragment:O_,aomap_fragment:S_,aomap_pars_fragment:M_,batching_pars_vertex:z_,batching_vertex:k_,begin_vertex:b_,beginnormal_vertex:C_,bsdfs:N_,iridescence_fragment:E_,bumpmap_pars_fragment:G_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:A_,color_fragment:U_,color_pars_fragment:L_,color_pars_vertex:R_,color_vertex:V_,common:I_,cube_uv_reflection_fragment:P_,defaultnormal_vertex:j_,displacementmap_pars_vertex:X_,displacementmap_vertex:K_,emissivemap_fragment:F_,emissivemap_pars_fragment:Y_,colorspace_fragment:Z_,colorspace_pars_fragment:Q_,envmap_fragment:D_,envmap_common_pars_fragment:J_,envmap_pars_fragment:B_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:ly,envmap_vertex:$_,fog_vertex:ey,fog_pars_vertex:ty,fog_fragment:ny,fog_pars_fragment:iy,gradientmap_pars_fragment:sy,lightmap_pars_fragment:ry,lights_lambert_fragment:oy,lights_lambert_pars_fragment:ay,lights_pars_begin:cy,lights_toon_fragment:uy,lights_toon_pars_fragment:hy,lights_phong_fragment:fy,lights_phong_pars_fragment:dy,lights_physical_fragment:py,lights_physical_pars_fragment:gy,lights_fragment_begin:my,lights_fragment_maps:_y,lights_fragment_end:yy,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:Oy,map_fragment:Sy,map_pars_fragment:My,map_particle_fragment:zy,map_particle_pars_fragment:ky,metalnessmap_fragment:by,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Ny,morphcolor_vertex:Ey,morphnormal_vertex:Gy,morphtarget_pars_vertex:Ty,morphtarget_vertex:Wy,normal_fragment_begin:qy,normal_fragment_maps:Ay,normal_pars_fragment:Uy,normal_pars_vertex:Ly,normal_vertex:Ry,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:jy,iridescence_pars_fragment:Xy,opaque_fragment:Ky,packing:Fy,premultiplied_alpha_fragment:Yy,project_vertex:Zy,dithering_fragment:Qy,dithering_pars_fragment:Dy,roughnessmap_fragment:Jy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:$y,shadowmap_vertex:ew,shadowmask_pars_fragment:tw,skinbase_vertex:nw,skinning_pars_vertex:iw,skinning_vertex:sw,skinnormal_vertex:rw,specularmap_fragment:ow,specularmap_pars_fragment:aw,tonemapping_fragment:cw,tonemapping_pars_fragment:lw,transmission_fragment:uw,transmission_pars_fragment:hw,uv_pars_fragment:fw,uv_pars_vertex:dw,uv_vertex:pw,worldpos_vertex:gw,background_vert:mw,background_frag:_w,backgroundCube_vert:yw,backgroundCube_frag:ww,cube_vert:xw,cube_frag:vw,depth_vert:Ow,depth_frag:Sw,distanceRGBA_vert:Mw,distanceRGBA_frag:zw,equirect_vert:kw,equirect_frag:bw,linedashed_vert:Cw,linedashed_frag:Nw,meshbasic_vert:Ew,meshbasic_frag:Gw,meshlambert_vert:Tw,meshlambert_frag:Ww,meshmatcap_vert:qw,meshmatcap_frag:Aw,meshnormal_vert:Uw,meshnormal_frag:Lw,meshphong_vert:Rw,meshphong_frag:Vw,meshphysical_vert:Iw,meshphysical_frag:Pw,meshtoon_vert:jw,meshtoon_frag:Xw,points_vert:Kw,points_frag:Fw,shadow_vert:Yw,shadow_frag:Zw,sprite_vert:Qw,sprite_frag:Dw},ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},zi={basic:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:fn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:fn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:fn([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:fn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:fn([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:fn([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:fn([ye.common,ye.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:fn([ye.lights,ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};zi.physical={uniforms:fn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var fl={r:0,b:0,g:0},Hs=new Rn,Jw=new Ze;function Bw(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function _(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function x(g){let y=!1,M=_(g);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(g,y){let M=_(y);M&&(M.isCubeTexture||M.mapping===Bo)?(u===void 0&&(u=new $e(new yi(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Bs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,b,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hs.copy(y.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jw.makeRotationFromEuler(Hs)),u.material.toneMapped=at.getTransfer(M.colorSpace)!==mt,(h!==M||f!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new $e(new un(2,2),new Lt({name:"BackgroundMaterial",uniforms:Bs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function p(g,y){g.getRGB(fl,th(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,y,o)}function z(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,p(a,c)},render:x,addToRenderList:m,dispose:z}}function Hw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,E,q,j,F){let H=!1,te=h(j,q,E);r!==te&&(r=te,l(r.object)),H=d(w,j,q,F),H&&_(w,j,q,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(w,E,q,j),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,E,q){let j=q.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let H=F[E.id];H===void 0&&(H={},F[E.id]=H);let te=H[j];return te===void 0&&(te=f(c()),H[j]=te),te}function f(w){let E=[],q=[],j=[];for(let F=0;F<t;F++)E[F]=0,q[F]=0,j[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:q,attributeDivisors:j,object:w,attributes:{},index:null}}function d(w,E,q,j){let F=r.attributes,H=E.attributes,te=0,ae=q.getAttributes();for(let B in ae)if(ae[B].location>=0){let Oe=F[B],Ge=H[B];if(Ge===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(Ge=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(Ge=w.instanceColor)),Oe===void 0||Oe.attribute!==Ge||Ge&&Oe.data!==Ge.data)return!0;te++}return r.attributesNum!==te||r.index!==j}function _(w,E,q,j){let F={},H=E.attributes,te=0,ae=q.getAttributes();for(let B in ae)if(ae[B].location>=0){let Oe=H[B];Oe===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(Oe=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(Oe=w.instanceColor));let Ge={};Ge.attribute=Oe,Oe&&Oe.data&&(Ge.data=Oe.data),F[B]=Ge,te++}r.attributes=F,r.attributesNum=te,r.index=j}function x(){let w=r.newAttributes;for(let E=0,q=w.length;E<q;E++)w[E]=0}function m(w){p(w,0)}function p(w,E){let q=r.newAttributes,j=r.enabledAttributes,F=r.attributeDivisors;q[w]=1,j[w]===0&&(i.enableVertexAttribArray(w),j[w]=1),F[w]!==E&&(i.vertexAttribDivisor(w,E),F[w]=E)}function z(){let w=r.newAttributes,E=r.enabledAttributes;for(let q=0,j=E.length;q<j;q++)E[q]!==w[q]&&(i.disableVertexAttribArray(q),E[q]=0)}function g(w,E,q,j,F,H,te){te===!0?i.vertexAttribIPointer(w,E,q,F,H):i.vertexAttribPointer(w,E,q,j,F,H)}function y(w,E,q,j){x();let F=j.attributes,H=q.getAttributes(),te=E.defaultAttributeValues;for(let ae in H){let B=H[ae];if(B.location>=0){let me=F[ae];if(me===void 0&&(ae==="instanceMatrix"&&w.instanceMatrix&&(me=w.instanceMatrix),ae==="instanceColor"&&w.instanceColor&&(me=w.instanceColor)),me!==void 0){let Oe=me.normalized,Ge=me.itemSize,Be=e.get(me);if(Be===void 0)continue;let pt=Be.buffer,zt=Be.type,ct=Be.bytesPerElement,re=zt===i.INT||zt===i.UNSIGNED_INT||me.gpuType===Gc;if(me.isInterleavedBufferAttribute){let ce=me.data,ze=ce.stride,Xe=me.offset;if(ce.isInstancedInterleavedBuffer){for(let xe=0;xe<B.locationSize;xe++)p(B.location+xe,ce.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let xe=0;xe<B.locationSize;xe++)m(B.location+xe);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let xe=0;xe<B.locationSize;xe++)g(B.location+xe,Ge/B.locationSize,zt,Oe,ze*ct,(Xe+Ge/B.locationSize*xe)*ct,re)}else{if(me.isInstancedBufferAttribute){for(let ce=0;ce<B.locationSize;ce++)p(B.location+ce,me.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ce=0;ce<B.locationSize;ce++)m(B.location+ce);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let ce=0;ce<B.locationSize;ce++)g(B.location+ce,Ge/B.locationSize,zt,Oe,Ge*ct,Ge/B.locationSize*ce*ct,re)}}else if(te!==void 0){let Oe=te[ae];if(Oe!==void 0)switch(Oe.length){case 2:i.vertexAttrib2fv(B.location,Oe);break;case 3:i.vertexAttrib3fv(B.location,Oe);break;case 4:i.vertexAttrib4fv(B.location,Oe);break;default:i.vertexAttrib1fv(B.location,Oe)}}}}z()}function M(){N();for(let w in n){let E=n[w];for(let q in E){let j=E[q];for(let F in j)u(j[F].object),delete j[F];delete E[q]}delete n[w]}}function O(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let q in E){let j=E[q];for(let F in j)u(j[F].object),delete j[F];delete E[q]}delete n[w.id]}function b(w){for(let E in n){let q=n[E];if(q[w.id]===void 0)continue;let j=q[w.id];for(let F in j)u(j[F].object),delete j[F];delete q[w.id]}}function N(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:O,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:z}}function $w(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let x=0;x<h;x++)_+=u[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Pn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let N=b===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Bn&&!N)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),z=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:z,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:M,maxSamples:O}}function tx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gi,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let z=r?0:n,g=z*4,y=p.clippingState||null;c.value=y,y=u(_,f,g,d);for(let M=0;M!==g;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=z}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,_!==!0||m===null){let p=d+x*4,z=f.matrixWorldInverse;a.getNormalMatrix(z),(m===null||m.length<p)&&(m=new Float32Array(p));for(let g=0,y=d;g!==x;++g,y+=4)o.copy(h[g]).applyMatrix4(z,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function nx(i){let e=new WeakMap;function t(o,a){return a===Rr?o.mapping=Qs:a===Nc&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rr||a===Nc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new cc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fr=4,op=[.125,.215,.35,.446,.526,.582],tr=20,rh=new Vn,ap=new We,oh=null,ah=0,ch=0,lh=!1,er=(1+Math.sqrt(5))/2,Kr=1/er,cp=[new A(-er,Kr,0),new A(er,Kr,0),new A(-Kr,0,er),new A(Kr,0,er),new A(0,er,-Kr),new A(0,er,Kr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],ix=new A,Zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ix}=r;oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oh,ah,ch),this._renderer.xr.enabled=lh,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Nn,format:Pn,colorSpace:sn,depthBuffer:!1},s=lp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,rh)}_sceneToCubeUV(e,t,n,s,r){let c=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ap),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ut({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new $e(new yi,x),p=!1,z=e.background;z?z.isColor&&(x.color.copy(z),e.background=null,p=!0):(x.color.copy(ap),p=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(c.up.set(0,l[g],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[g],r.y,r.z)):y===1?(c.up.set(0,0,l[g]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[g],r.z)):(c.up.set(0,l[g],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[g]));let M=this._cubeSize;dl(s,y*M,g>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=z}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;dl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cp[(s-r-1)%cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*tr-1),x=r/_,m=isFinite(r)?1+Math.floor(u*x):tr;m>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let p=[],z=0;for(let b=0;b<tr;++b){let N=b/x,v=Math.exp(-N*N/2);p.push(v),b===0?z+=v:b<m&&(z+=2*v)}for(let b=0;b<p.length;b++)p[b]=p[b]/z;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=_,f.mipInt.value=g-n;let y=this._sizeLods[s],M=3*y*(s>g-Fr?s-g+Fr:0),O=4*(this._cubeSize-y);dl(t,M,O,3*y,2*y),c.setRenderTarget(t),c.render(h,rh)}};function sx(i){let e=[],t=[],n=[],s=i,r=i-Fr+1+op.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Fr?c=op[o-i+Fr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,x=3,m=2,p=1,z=new Float32Array(x*_*d),g=new Float32Array(m*_*d),y=new Float32Array(p*_*d);for(let O=0;O<d;O++){let b=O%3*2/3-1,N=O>2?0:-1,v=[b,N,0,b+2/3,N,0,b+2/3,N+1,0,b,N,0,b+2/3,N+1,0,b,N+1,0];z.set(v,x*_*O),g.set(f,m*_*O);let w=[O,O,O,O,O,O];y.set(w,p*_*O)}let M=new lt;M.setAttribute("position",new Mt(z,x)),M.setAttribute("uv",new Mt(g,m)),M.setAttribute("faceIndex",new Mt(y,p)),e.push(M),s>Fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lp(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rx(i,e,t){let n=new Float32Array(tr),s=new A(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function up(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hp(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function ox(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Rr||c===Nc,u=c===Qs||c===Ds;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Zr(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ax(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,_=h.attributes.position,x=0;if(d!==null){let z=d.array;x=d.version;for(let g=0,y=z.length;g<y;g+=3){let M=z[g+0],O=z[g+1],b=z[g+2];f.push(M,O,O,b,b,M)}}else if(_!==void 0){let z=_.array;x=_.version;for(let g=0,y=z.length/3-1;g<y;g+=3){let M=g+0,O=g+1,b=g+2;f.push(M,O,O,b,b,M)}}else return;let m=new(eh(f)?Co:bo)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function lx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function h(f,d,_,x){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,_);let p=0;for(let z=0;z<_;z++)p+=d[z]*x[z];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hx(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],z=a.morphAttributes.color||[],g=0;d===!0&&(g=1),_===!0&&(g=2),x===!0&&(g=3);let y=a.attributes.position.count*g,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let O=new Float32Array(y*M*4*h),b=new zo(O,y,M,h);b.type=Bn,b.needsUpdate=!0;let N=g*4;for(let w=0;w<h;w++){let E=m[w],q=p[w],j=z[w],F=y*M*4*w;for(let H=0;H<E.count;H++){let te=H*N;d===!0&&(s.fromBufferAttribute(E,H),O[F+te+0]=s.x,O[F+te+1]=s.y,O[F+te+2]=s.z,O[F+te+3]=0),_===!0&&(s.fromBufferAttribute(q,H),O[F+te+4]=s.x,O[F+te+5]=s.y,O[F+te+6]=s.z,O[F+te+7]=0),x===!0&&(s.fromBufferAttribute(j,H),O[F+te+8]=s.x,O[F+te+9]=s.y,O[F+te+10]=s.z,O[F+te+11]=j.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new qe(y,M)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ep=new Zt,fp=new Lo(1,1),Gp=new zo,Tp=new oc,Wp=new Eo,dp=[],pp=[],gp=new Float32Array(16),mp=new Float32Array(9),_p=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Qt(t,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),Dt(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Qt(t,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),Dt(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Qt(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),Dt(t,n)}}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fp.compareFunction=Ju,r=fp):r=Ep,t.setTexture2D(e||r,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tp,s)}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wp,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gp,s)}function Tx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return gx;case 35666:return mx;case 35674:return _x;case 35675:return yx;case 35676:return wx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return Ox;case 35669:case 35673:return Sx;case 5125:return Mx;case 36294:return zx;case 36295:return kx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(i,e){i.uniform1fv(this.addr,e)}function qx(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ux(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Lx(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rx(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vx(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ix(i,e){i.uniform1iv(this.addr,e)}function Px(i,e){i.uniform2iv(this.addr,e)}function jx(i,e){i.uniform3iv(this.addr,e)}function Xx(i,e){i.uniform4iv(this.addr,e)}function Kx(i,e){i.uniform1uiv(this.addr,e)}function Fx(i,e){i.uniform2uiv(this.addr,e)}function Yx(i,e){i.uniform3uiv(this.addr,e)}function Zx(i,e){i.uniform4uiv(this.addr,e)}function Qx(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ep,r[o])}function Dx(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tp,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wp,r[o])}function Bx(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gp,r[o])}function Hx(i){switch(i){case 5126:return Wx;case 35664:return qx;case 35665:return Ax;case 35666:return Ux;case 35674:return Lx;case 35675:return Rx;case 35676:return Vx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return jx;case 35669:case 35673:return Xx;case 5125:return Kx;case 36294:return Fx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Bx}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function yp(i,e){i.seq.push(e),i.map[e.id]=e}function $x(i,e,t){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yp(t,l===void 0?new hh(a,i,e):new fh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new dh(a),yp(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$x(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ev=37297,tv=0;function nv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xp=new He;function iv(i){at._getMatrix(xp,at.workingColorSpace,i);let e=`mat3( ${xp.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case So:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(e),a)}else return r}function sv(i,e){let t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rv(i,e){let t;switch(e){case Ld:t="Linear";break;case Rd:t="Reinhard";break;case Vd:t="Cineon";break;case Cc:t="ACESFilmic";break;case Pd:t="AgX";break;case jd:t="Neutral";break;case Id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new A;function ov(){at.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function Op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(uv,fv)}var hv=new Map;function fv(i,e){let t=et[e];if(t===void 0){let n=hv.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ph(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(i){return i.replace(dv,pv)}function pv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Do?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function mv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case Ds:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _v(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function yv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ad:e="ENVMAP_BLENDING_MIX";break;case Ud:e="ENVMAP_BLENDING_ADD";break}return e}function wv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=gv(t),l=mv(t),u=_v(t),h=yv(t),f=wv(t),d=av(t),_=cv(r),x=s.createProgram(),m,p,z=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(sa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(m=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?et.tonemapping_pars_fragment:"",t.toneMapping!==Ji?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=ph(o),o=Op(o,t),o=Sp(o,t),a=ph(a),a=Op(a,t),a=Sp(a,t),o=Mp(o),a=Mp(a),t.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=z+m+o,y=z+p+a,M=wp(s,s.VERTEX_SHADER,g),O=wp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,O),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x)||"",j=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(O)||"",H=q.trim(),te=j.trim(),ae=F.trim(),B=!0,me=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,O);else{let Oe=vp(s,M,"vertex"),Ge=vp(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+Oe+`
`+Ge)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(te===""||ae==="")&&(me=!1);me&&(E.diagnostics={runnable:B,programLog:H,vertexShader:{log:te,prefix:m},fragmentShader:{log:ae,prefix:p}})}s.deleteShader(M),s.deleteShader(O),N=new Yr(s,x),v=lv(s,x)}let N;this.getUniforms=function(){return N===void 0&&b(this),N};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,ev)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=O,this}var vv=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}};function Ov(i,e,t,n,s,r,o){let a=new ko,c=new gh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,E,q,j){let F=q.fog,H=j.geometry,te=v.isMeshStandardMaterial?q.environment:null,ae=(v.isMeshStandardMaterial?t:e).get(v.envMap||te),B=ae&&ae.mapping===Bo?ae.image.height:null,me=_[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ge=Oe!==void 0?Oe.length:0,Be=0;H.morphAttributes.position!==void 0&&(Be=1),H.morphAttributes.normal!==void 0&&(Be=2),H.morphAttributes.color!==void 0&&(Be=3);let pt,zt,ct,re;if(me){let ve=zi[me];pt=ve.vertexShader,zt=ve.fragmentShader}else pt=v.vertexShader,zt=v.fragmentShader,c.update(v),ct=c.getVertexShaderID(v),re=c.getFragmentShaderID(v);let ce=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Xe=j.isInstancedMesh===!0,xe=j.isBatchedMesh===!0,Ve=!!v.map,kt=!!v.matcap,W=!!ae,Ot=!!v.aoMap,Fe=!!v.lightMap,Ie=!!v.bumpMap,Ce=!!v.normalMap,St=!!v.displacementMap,Ne=!!v.emissiveMap,Qe=!!v.metalnessMap,Rt=!!v.roughnessMap,bt=v.anisotropy>0,G=v.clearcoat>0,S=v.dispersion>0,K=v.iridescence>0,ne=v.sheen>0,ue=v.transmission>0,$=bt&&!!v.anisotropyMap,Te=G&&!!v.clearcoatMap,de=G&&!!v.clearcoatNormalMap,ke=G&&!!v.clearcoatRoughnessMap,be=K&&!!v.iridescenceMap,T=K&&!!v.iridescenceThicknessMap,U=ne&&!!v.sheenColorMap,oe=ne&&!!v.sheenRoughnessMap,Z=!!v.specularMap,Y=!!v.specularColorMap,le=!!v.specularIntensityMap,C=ue&&!!v.transmissionMap,D=ue&&!!v.thicknessMap,X=!!v.gradientMap,se=!!v.alphaMap,V=v.alphaTest>0,I=!!v.alphaHash,ie=!!v.extensions,fe=Ji;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Se={shaderID:me,shaderType:v.type,shaderName:v.name,vertexShader:pt,fragmentShader:zt,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:xe,batchingColor:xe&&j._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&j.instanceColor!==null,instancingMorph:Xe&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:sn,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:kt,envMap:W,envMapMode:W&&ae.mapping,envMapCubeUVHeight:B,aoMap:Ot,lightMap:Fe,bumpMap:Ie,normalMap:Ce,displacementMap:f&&St,emissiveMap:Ne,normalMapObjectSpace:Ce&&v.normalMapType===Zd,normalMapTangentSpace:Ce&&v.normalMapType===Du,metalnessMap:Qe,roughnessMap:Rt,anisotropy:bt,anisotropyMap:$,clearcoat:G,clearcoatMap:Te,clearcoatNormalMap:de,clearcoatRoughnessMap:ke,dispersion:S,iridescence:K,iridescenceMap:be,iridescenceThicknessMap:T,sheen:ne,sheenColorMap:U,sheenRoughnessMap:oe,specularMap:Z,specularColorMap:Y,specularIntensityMap:le,transmission:ue,transmissionMap:C,thicknessMap:D,gradientMap:X,opaque:v.transparent===!1&&v.blending===As&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:V,alphaHash:I,combine:v.combine,mapUv:Ve&&x(v.map.channel),aoMapUv:Ot&&x(v.aoMap.channel),lightMapUv:Fe&&x(v.lightMap.channel),bumpMapUv:Ie&&x(v.bumpMap.channel),normalMapUv:Ce&&x(v.normalMap.channel),displacementMapUv:St&&x(v.displacementMap.channel),emissiveMapUv:Ne&&x(v.emissiveMap.channel),metalnessMapUv:Qe&&x(v.metalnessMap.channel),roughnessMapUv:Rt&&x(v.roughnessMap.channel),anisotropyMapUv:$&&x(v.anisotropyMap.channel),clearcoatMapUv:Te&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:T&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:U&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(v.sheenRoughnessMap.channel),specularMapUv:Z&&x(v.specularMap.channel),specularColorMapUv:Y&&x(v.specularColorMap.channel),specularIntensityMapUv:le&&x(v.specularIntensityMap.channel),transmissionMapUv:C&&x(v.transmissionMap.channel),thicknessMapUv:D&&x(v.thicknessMap.channel),alphaMapUv:se&&x(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ce||bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!H.attributes.uv&&(Ve||se),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ze,skinning:j.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:Be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hn,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)w.push(E),w.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(z(w,v),g(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function z(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let w=_[v.type],E;if(w){let q=zi[w];E=ia.clone(q.uniforms)}else E=v.uniforms;return E}function M(v,w){let E;for(let q=0,j=u.length;q<j;q++){let F=u[q];if(F.cacheKey===w){E=F,++E.usedTimes;break}}return E===void 0&&(E=new xv(i,w,v,r),u.push(E)),E}function O(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function b(v){c.remove(v)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:O,releaseShaderCache:b,programs:u,dispose:N}}function Sv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,_,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,_,x,m){let p=o(h,f,d,_,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,_,x,m){let p=o(h,f,d,_,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Mv),n.length>1&&n.sort(f||kp),s.length>1&&s.sort(f||kp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function zv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bp,i.set(n,[o])):s>=r.length?(o=new bp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new We};break;case"SpotLight":t={position:new A,direction:new A,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cv=0;function Nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ev(i){let e=new kv,t=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new Ze,o=new Ze;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,x=0,m=0,p=0,z=0,g=0,y=0,M=0,O=0,b=0;l.sort(Nv);for(let v=0,w=l.length;v<w;v++){let E=l[v],q=E.color,j=E.intensity,F=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=q.r*j,h+=q.g*j,f+=q.b*j;else if(E.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(E.sh.coefficients[te],j);b++}else if(E.isDirectionalLight){let te=e.get(E);if(te.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ae=E.shadow,B=t.get(E);B.shadowIntensity=ae.intensity,B.shadowBias=ae.bias,B.shadowNormalBias=ae.normalBias,B.shadowRadius=ae.radius,B.shadowMapSize=ae.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=E.shadow.matrix,z++}n.directional[d]=te,d++}else if(E.isSpotLight){let te=e.get(E);te.position.setFromMatrixPosition(E.matrixWorld),te.color.copy(q).multiplyScalar(j),te.distance=F,te.coneCos=Math.cos(E.angle),te.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),te.decay=E.decay,n.spot[x]=te;let ae=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,ae.updateMatrices(E),E.castShadow&&O++),n.spotLightMatrix[x]=ae.matrix,E.castShadow){let B=t.get(E);B.shadowIntensity=ae.intensity,B.shadowBias=ae.bias,B.shadowNormalBias=ae.normalBias,B.shadowRadius=ae.radius,B.shadowMapSize=ae.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=H,y++}x++}else if(E.isRectAreaLight){let te=e.get(E);te.color.copy(q).multiplyScalar(j),te.halfWidth.set(E.width*.5,0,0),te.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=te,m++}else if(E.isPointLight){let te=e.get(E);if(te.color.copy(E.color).multiplyScalar(E.intensity),te.distance=E.distance,te.decay=E.decay,E.castShadow){let ae=E.shadow,B=t.get(E);B.shadowIntensity=ae.intensity,B.shadowBias=ae.bias,B.shadowNormalBias=ae.normalBias,B.shadowRadius=ae.radius,B.shadowMapSize=ae.mapSize,B.shadowCameraNear=ae.camera.near,B.shadowCameraFar=ae.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=E.shadow.matrix,g++}n.point[_]=te,_++}else if(E.isHemisphereLight){let te=e.get(E);te.skyColor.copy(E.color).multiplyScalar(j),te.groundColor.copy(E.groundColor).multiplyScalar(j),n.hemi[p]=te,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==d||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==z||N.numPointShadows!==g||N.numSpotShadows!==y||N.numSpotMaps!==M||N.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=z,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=b,N.directionalLength=d,N.pointLength=_,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=z,N.numPointShadows=g,N.numSpotShadows=y,N.numSpotMaps=M,N.numLightProbes=b,n.version=Cv++)}function c(l,u){let h=0,f=0,d=0,_=0,x=0,m=u.matrixWorldInverse;for(let p=0,z=l.length;p<z;p++){let g=l[p];if(g.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(g.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(g.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(g.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),f++}else if(g.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Cp(i){let e=new Ev(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(i),e.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,e,t){let n=new qr,s=new qe,r=new qe,o=new ht,a=new fc({depthPacking:Yd}),c=new dc,l={},u=t.maxTextureSize,h={[ai]:rn,[rn]:ai,[hn]:hn},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Tv,fragmentShader:Wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new lt;_.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let p=this.type;this.render=function(O,b,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||O.length===0)return;let v=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Di),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let j=p!==Mi&&this.type===Mi,F=p===Mi&&this.type!==Mi;for(let H=0,te=O.length;H<te;H++){let ae=O[H],B=ae.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let me=B.getFrameExtents();if(s.multiply(me),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,B.mapSize.y=r.y)),B.map===null||j===!0||F===!0){let Ge=this.type!==Mi?{minFilter:nn,magFilter:nn}:{};B.map!==null&&B.map.dispose(),B.map=new $t(s.x,s.y,Ge),B.map.texture.name=ae.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Oe=B.getViewportCount();for(let Ge=0;Ge<Oe;Ge++){let Be=B.getViewport(Ge);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),q.viewport(o),B.updateMatrices(ae,Ge),n=B.getFrustum(),y(b,N,B.camera,ae,this.type)}B.isPointLightShadow!==!0&&this.type===Mi&&z(B,N),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,w,E)};function z(O,b){let N=e.update(x);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,d.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new $t(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(b,null,N,f,x,null),d.uniforms.shadow_pass.value=O.mapPass.texture,d.uniforms.resolution.value=O.mapSize,d.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(b,null,N,d,x,null)}function g(O,b,N,v){let w=null,E=N.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(E!==void 0)w=E;else if(w=N.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let q=w.uuid,j=b.uuid,F=l[q];F===void 0&&(F={},l[q]=F);let H=F[j];H===void 0&&(H=w.clone(),F[j]=H,b.addEventListener("dispose",M)),w=H}if(w.visible=b.visible,w.wireframe=b.wireframe,v===Mi?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:h[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let q=i.properties.get(w);q.light=N}return w}function y(O,b,N,v,w){if(O.visible===!1)return;if(O.layers.test(b.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&w===Mi)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,O.matrixWorld);let j=e.update(O),F=O.material;if(Array.isArray(F)){let H=j.groups;for(let te=0,ae=H.length;te<ae;te++){let B=H[te],me=F[B.materialIndex];if(me&&me.visible){let Oe=g(O,me,v,w);O.onBeforeShadow(i,O,b,N,j,Oe,B),i.renderBufferDirect(N,null,j,Oe,O,B),O.onAfterShadow(i,O,b,N,j,Oe,B)}}}else if(F.visible){let H=g(O,F,v,w);O.onBeforeShadow(i,O,b,N,j,H,null),i.renderBufferDirect(N,null,j,H,O,null),O.onAfterShadow(i,O,b,N,j,H,null)}}let q=O.children;for(let j=0,F=q.length;j<F;j++)y(q[j],b,N,v,w)}function M(O){O.target.removeEventListener("dispose",M);for(let N in l){let v=l[N],w=O.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}var Av={[vc]:Oc,[Sc]:kc,[Mc]:bc,[Us]:zc,[Oc]:vc,[kc]:Sc,[bc]:Mc,[zc]:Us};function Uv(i,e){function t(){let C=!1,D=new ht,X=null,se=new ht(0,0,0,0);return{setMask:function(V){X!==V&&!C&&(i.colorMask(V,V,V,V),X=V)},setLocked:function(V){C=V},setClear:function(V,I,ie,fe,Se){Se===!0&&(V*=fe,I*=fe,ie*=fe),D.set(V,I,ie,fe),se.equals(D)===!1&&(i.clearColor(V,I,ie,fe),se.copy(D))},reset:function(){C=!1,X=null,se.set(-1,0,0,0)}}}function n(){let C=!1,D=!1,X=null,se=null,V=null;return{setReversed:function(I){if(D!==I){let ie=e.get("EXT_clip_control");I?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),D=I;let fe=V;V=null,this.setClear(fe)}},getReversed:function(){return D},setTest:function(I){I?ce(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(I){X!==I&&!C&&(i.depthMask(I),X=I)},setFunc:function(I){if(D&&(I=Av[I]),se!==I){switch(I){case vc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=I}},setLocked:function(I){C=I},setClear:function(I){V!==I&&(D&&(I=1-I),i.clearDepth(I),V=I)},reset:function(){C=!1,X=null,se=null,V=null,D=!1}}}function s(){let C=!1,D=null,X=null,se=null,V=null,I=null,ie=null,fe=null,Se=null;return{setTest:function(ve){C||(ve?ce(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(ve){D!==ve&&!C&&(i.stencilMask(ve),D=ve)},setFunc:function(ve,tt,nt){(X!==ve||se!==tt||V!==nt)&&(i.stencilFunc(ve,tt,nt),X=ve,se=tt,V=nt)},setOp:function(ve,tt,nt){(I!==ve||ie!==tt||fe!==nt)&&(i.stencilOp(ve,tt,nt),I=ve,ie=tt,fe=nt)},setLocked:function(ve){C=ve},setClear:function(ve){Se!==ve&&(i.clearStencil(ve),Se=ve)},reset:function(){C=!1,D=null,X=null,se=null,V=null,I=null,ie=null,fe=null,Se=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,x=!1,m=null,p=null,z=null,g=null,y=null,M=null,O=null,b=new We(0,0,0),N=0,v=!1,w=null,E=null,q=null,j=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ae=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(B)[1]),te=ae>=1):B.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),te=ae>=2);let me=null,Oe={},Ge=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),pt=new ht().fromArray(Ge),zt=new ht().fromArray(Be);function ct(C,D,X,se){let V=new Uint8Array(4),I=i.createTexture();i.bindTexture(C,I),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<X;ie++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(D,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(D+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return I}let re={};re[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Us),Ie(!1),Ce(Lu),ce(i.CULL_FACE),Ot(Di);function ce(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function ze(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Xe(C,D){return h[C]!==D?(i.bindFramebuffer(C,D),h[C]=D,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=D),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=D),!0):!1}function xe(C,D){let X=d,se=!1;if(C){X=f.get(D),X===void 0&&(X=[],f.set(D,X));let V=C.textures;if(X.length!==V.length||X[0]!==i.COLOR_ATTACHMENT0){for(let I=0,ie=V.length;I<ie;I++)X[I]=i.COLOR_ATTACHMENT0+I;X.length=V.length,se=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,se=!0);se&&i.drawBuffers(X)}function Ve(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let kt={[ps]:i.FUNC_ADD,[yd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};kt[xd]=i.MIN,kt[vd]=i.MAX;let W={[Od]:i.ZERO,[Sd]:i.ONE,[Md]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(C,D,X,se,V,I,ie,fe,Se,ve){if(C===Di){x===!0&&(ze(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),C!==_d){if(C!==m||ve!==v){if((p!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),p=ps,y=ps),ve)switch(C){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}z=null,g=null,M=null,O=null,b.set(0,0,0),N=0,m=C,v=ve}return}V=V||D,I=I||X,ie=ie||se,(D!==p||V!==y)&&(i.blendEquationSeparate(kt[D],kt[V]),p=D,y=V),(X!==z||se!==g||I!==M||ie!==O)&&(i.blendFuncSeparate(W[X],W[se],W[I],W[ie]),z=X,g=se,M=I,O=ie),(fe.equals(b)===!1||Se!==N)&&(i.blendColor(fe.r,fe.g,fe.b,Se),b.copy(fe),N=Se),m=C,v=!1}function Fe(C,D){C.side===hn?ze(i.CULL_FACE):ce(i.CULL_FACE);let X=C.side===rn;D&&(X=!X),Ie(X),C.blending===As&&C.transparent===!1?Ot(Di):Ot(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let se=C.stencilWrite;a.setTest(se),se&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(C){w!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),w=C)}function Ce(C){C!==gd?(ce(i.CULL_FACE),C!==E&&(C===Lu?i.cullFace(i.BACK):C===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),E=C}function St(C){C!==q&&(te&&i.lineWidth(C),q=C)}function Ne(C,D,X){C?(ce(i.POLYGON_OFFSET_FILL),(j!==D||F!==X)&&(i.polygonOffset(D,X),j=D,F=X)):ze(i.POLYGON_OFFSET_FILL)}function Qe(C){C?ce(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Rt(C){C===void 0&&(C=i.TEXTURE0+H-1),me!==C&&(i.activeTexture(C),me=C)}function bt(C,D,X){X===void 0&&(me===null?X=i.TEXTURE0+H-1:X=me);let se=Oe[X];se===void 0&&(se={type:void 0,texture:void 0},Oe[X]=se),(se.type!==C||se.texture!==D)&&(me!==X&&(i.activeTexture(X),me=X),i.bindTexture(C,D||re[C]),se.type=C,se.texture=D)}function G(){let C=Oe[me];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ne(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ue(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function de(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ke(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function be(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function T(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function U(C){pt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),pt.copy(C))}function oe(C){zt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),zt.copy(C))}function Z(C,D){let X=l.get(D);X===void 0&&(X=new WeakMap,l.set(D,X));let se=X.get(C);se===void 0&&(se=i.getUniformBlockIndex(D,C.name),X.set(C,se))}function Y(C,D){let se=l.get(D).get(C);c.get(D)!==se&&(i.uniformBlockBinding(D,se,C.__bindingPointIndex),c.set(D,se))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,Oe={},h={},f=new WeakMap,d=[],_=null,x=!1,m=null,p=null,z=null,g=null,y=null,M=null,O=null,b=new We(0,0,0),N=0,v=!1,w=null,E=null,q=null,j=null,F=null,pt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:ze,bindFramebuffer:Xe,drawBuffers:xe,useProgram:Ve,setBlending:Ot,setMaterial:Fe,setFlipSided:Ie,setCullFace:Ce,setLineWidth:St,setPolygonOffset:Ne,setScissorTest:Qe,activeTexture:Rt,bindTexture:bt,unbindTexture:G,compressedTexImage2D:S,compressedTexImage3D:K,texImage2D:be,texImage3D:T,updateUBOMapping:Z,uniformBlockBinding:Y,texStorage2D:de,texStorage3D:ke,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:$,compressedTexSubImage3D:Te,scissor:U,viewport:oe,reset:le}}function Lv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(G,S){return d?new OffscreenCanvas(G,S):br("canvas")}function x(G,S,K){let ne=1,ue=bt(G);if((ue.width>K||ue.height>K)&&(ne=K/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let $=Math.floor(ne*ue.width),Te=Math.floor(ne*ue.height);h===void 0&&(h=_($,Te));let de=S?_($,Te):h;return de.width=$,de.height=Te,de.getContext("2d").drawImage(G,0,0,$,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+$+"x"+Te+")."),de}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),G;return G}function m(G){return G.generateMipmaps}function p(G){i.generateMipmap(G)}function z(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(G,S,K,ne,ue=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let $=S;if(S===i.RED&&(K===i.FLOAT&&($=i.R32F),K===i.HALF_FLOAT&&($=i.R16F),K===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&($=i.R8UI),K===i.UNSIGNED_SHORT&&($=i.R16UI),K===i.UNSIGNED_INT&&($=i.R32UI),K===i.BYTE&&($=i.R8I),K===i.SHORT&&($=i.R16I),K===i.INT&&($=i.R32I)),S===i.RG&&(K===i.FLOAT&&($=i.RG32F),K===i.HALF_FLOAT&&($=i.RG16F),K===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&($=i.RG8UI),K===i.UNSIGNED_SHORT&&($=i.RG16UI),K===i.UNSIGNED_INT&&($=i.RG32UI),K===i.BYTE&&($=i.RG8I),K===i.SHORT&&($=i.RG16I),K===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&($=i.RGB8UI),K===i.UNSIGNED_SHORT&&($=i.RGB16UI),K===i.UNSIGNED_INT&&($=i.RGB32UI),K===i.BYTE&&($=i.RGB8I),K===i.SHORT&&($=i.RGB16I),K===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&($=i.RGBA8UI),K===i.UNSIGNED_SHORT&&($=i.RGBA16UI),K===i.UNSIGNED_INT&&($=i.RGBA32UI),K===i.BYTE&&($=i.RGBA8I),K===i.SHORT&&($=i.RGBA16I),K===i.INT&&($=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let Te=ue?So:at.getTransfer(ne);K===i.FLOAT&&($=i.RGBA32F),K===i.HALF_FLOAT&&($=i.RGBA16F),K===i.UNSIGNED_BYTE&&($=Te===mt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(G,S){let K;return G?S===null||S===_s||S===Pr?K=i.DEPTH24_STENCIL8:S===Bn?K=i.DEPTH32F_STENCIL8:S===Ir&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_s||S===Pr?K=i.DEPTH_COMPONENT24:S===Bn?K=i.DEPTH_COMPONENT32F:S===Ir&&(K=i.DEPTH_COMPONENT16),K}function M(G,S){return m(G)===!0||G.isFramebufferTexture&&G.minFilter!==nn&&G.minFilter!==Yt?Math.log2(Math.max(S.width,S.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?S.mipmaps.length:1}function O(G){let S=G.target;S.removeEventListener("dispose",O),N(S),S.isVideoTexture&&u.delete(S)}function b(G){let S=G.target;S.removeEventListener("dispose",b),w(S)}function N(G){let S=n.get(G);if(S.__webglInit===void 0)return;let K=G.source,ne=f.get(K);if(ne){let ue=ne[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&v(G),Object.keys(ne).length===0&&f.delete(K)}n.remove(G)}function v(G){let S=n.get(G);i.deleteTexture(S.__webglTexture);let K=G.source,ne=f.get(K);delete ne[S.__cacheKey],o.memory.textures--}function w(G){let S=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let ue=0;ue<S.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[ne]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let K=G.textures;for(let ne=0,ue=K.length;ne<ue;ne++){let $=n.get(K[ne]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(K[ne])}n.remove(G)}let E=0;function q(){E=0}function j(){let G=E;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),E+=1,G}function F(G){let S=[];return S.push(G.wrapS),S.push(G.wrapT),S.push(G.wrapR||0),S.push(G.magFilter),S.push(G.minFilter),S.push(G.anisotropy),S.push(G.internalFormat),S.push(G.format),S.push(G.type),S.push(G.generateMipmaps),S.push(G.premultiplyAlpha),S.push(G.flipY),S.push(G.unpackAlignment),S.push(G.colorSpace),S.join()}function H(G,S){let K=n.get(G);if(G.isVideoTexture&&Qe(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&K.__version!==G.version){let ne=G.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(K,G,S);return}}else G.isExternalTexture&&(K.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function te(G,S){let K=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&K.__version!==G.version){re(K,G,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ae(G,S){let K=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&K.__version!==G.version){re(K,G,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function B(G,S){let K=n.get(G);if(G.version>0&&K.__version!==G.version){ce(K,G,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let me={[Mn]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},Oe={[nn]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Ge={[Qd]:i.NEVER,[ep]:i.ALWAYS,[Dd]:i.LESS,[Ju]:i.LEQUAL,[Jd]:i.EQUAL,[$d]:i.GEQUAL,[Bd]:i.GREATER,[Hd]:i.NOTEQUAL};function Be(G,S){if(S.type===Bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Yt||S.magFilter===Vr||S.magFilter===Js||S.magFilter===In||S.minFilter===Yt||S.minFilter===Vr||S.minFilter===Js||S.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,me[S.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,Oe[S.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,Oe[S.minFilter]),S.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,Ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==Js&&S.minFilter!==In||S.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pt(G,S){let K=!1;G.__webglInit===void 0&&(G.__webglInit=!0,S.addEventListener("dispose",O));let ne=S.source,ue=f.get(ne);ue===void 0&&(ue={},f.set(ne,ue));let $=F(S);if($!==G.__cacheKey){ue[$]===void 0&&(ue[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ue[$].usedTimes++;let Te=ue[G.__cacheKey];Te!==void 0&&(ue[G.__cacheKey].usedTimes--,Te.usedTimes===0&&v(S)),G.__cacheKey=$,G.__webglTexture=ue[$].texture}return K}function zt(G,S,K){return Math.floor(Math.floor(G/K)/S)}function ct(G,S,K,ne){let $=G.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,ne,S.data);else{$.sort((T,U)=>T.start-U.start);let Te=0;for(let T=1;T<$.length;T++){let U=$[Te],oe=$[T],Z=U.start+U.count,Y=zt(oe.start,S.width,4),le=zt(U.start,S.width,4);oe.start<=Z+1&&Y===le&&zt(oe.start+oe.count-1,S.width,4)===Y?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++Te,$[Te]=oe)}$.length=Te+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let T=0,U=$.length;T<U;T++){let oe=$[T],Z=Math.floor(oe.start/4),Y=Math.ceil(oe.count/4),le=Z%S.width,C=Math.floor(Z/S.width),D=Y,X=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,le,C,D,X,K,ne,S.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function re(G,S,K){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);let ue=pt(G,S),$=S.source;t.bindTexture(ne,G.__webglTexture,i.TEXTURE0+K);let Te=n.get($);if($.version!==Te.__version||ue===!0){t.activeTexture(i.TEXTURE0+K);let de=at.getPrimaries(at.workingColorSpace),ke=S.colorSpace===li?null:at.getPrimaries(S.colorSpace),be=S.colorSpace===li||de===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let T=x(S.image,!1,s.maxTextureSize);T=Rt(S,T);let U=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),Z=g(S.internalFormat,U,oe,S.colorSpace,S.isVideoTexture);Be(ne,S);let Y,le=S.mipmaps,C=S.isVideoTexture!==!0,D=Te.__version===void 0||ue===!0,X=$.dataReady,se=M(S,T);if(S.isDepthTexture)Z=y(S.format===jr,S.type),D&&(C?t.texStorage2D(i.TEXTURE_2D,1,Z,T.width,T.height):t.texImage2D(i.TEXTURE_2D,0,Z,T.width,T.height,0,U,oe,null));else if(S.isDataTexture)if(le.length>0){C&&D&&t.texStorage2D(i.TEXTURE_2D,se,Z,le[0].width,le[0].height);for(let V=0,I=le.length;V<I;V++)Y=le[V],C?X&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Y.width,Y.height,U,oe,Y.data):t.texImage2D(i.TEXTURE_2D,V,Z,Y.width,Y.height,0,U,oe,Y.data);S.generateMipmaps=!1}else C?(D&&t.texStorage2D(i.TEXTURE_2D,se,Z,T.width,T.height),X&&ct(S,T,U,oe)):t.texImage2D(i.TEXTURE_2D,0,Z,T.width,T.height,0,U,oe,T.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){C&&D&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Z,le[0].width,le[0].height,T.depth);for(let V=0,I=le.length;V<I;V++)if(Y=le[V],S.format!==Pn)if(U!==null)if(C){if(X)if(S.layerUpdates.size>0){let ie=sh(Y.width,Y.height,S.format,S.type);for(let fe of S.layerUpdates){let Se=Y.data.subarray(fe*ie/Y.data.BYTES_PER_ELEMENT,(fe+1)*ie/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,fe,Y.width,Y.height,1,U,Se)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Y.width,Y.height,T.depth,U,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Z,Y.width,Y.height,T.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Y.width,Y.height,T.depth,U,oe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Z,Y.width,Y.height,T.depth,0,U,oe,Y.data)}else{C&&D&&t.texStorage2D(i.TEXTURE_2D,se,Z,le[0].width,le[0].height);for(let V=0,I=le.length;V<I;V++)Y=le[V],S.format!==Pn?U!==null?C?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,Y.width,Y.height,U,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Z,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?X&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Y.width,Y.height,U,oe,Y.data):t.texImage2D(i.TEXTURE_2D,V,Z,Y.width,Y.height,0,U,oe,Y.data)}else if(S.isDataArrayTexture)if(C){if(D&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Z,T.width,T.height,T.depth),X)if(S.layerUpdates.size>0){let V=sh(T.width,T.height,S.format,S.type);for(let I of S.layerUpdates){let ie=T.data.subarray(I*V/T.data.BYTES_PER_ELEMENT,(I+1)*V/T.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,I,T.width,T.height,1,U,oe,ie)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,U,oe,T.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,T.width,T.height,T.depth,0,U,oe,T.data);else if(S.isData3DTexture)C?(D&&t.texStorage3D(i.TEXTURE_3D,se,Z,T.width,T.height,T.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,U,oe,T.data)):t.texImage3D(i.TEXTURE_3D,0,Z,T.width,T.height,T.depth,0,U,oe,T.data);else if(S.isFramebufferTexture){if(D)if(C)t.texStorage2D(i.TEXTURE_2D,se,Z,T.width,T.height);else{let V=T.width,I=T.height;for(let ie=0;ie<se;ie++)t.texImage2D(i.TEXTURE_2D,ie,Z,V,I,0,U,oe,null),V>>=1,I>>=1}}else if(le.length>0){if(C&&D){let V=bt(le[0]);t.texStorage2D(i.TEXTURE_2D,se,Z,V.width,V.height)}for(let V=0,I=le.length;V<I;V++)Y=le[V],C?X&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,U,oe,Y):t.texImage2D(i.TEXTURE_2D,V,Z,U,oe,Y);S.generateMipmaps=!1}else if(C){if(D){let V=bt(T);t.texStorage2D(i.TEXTURE_2D,se,Z,V.width,V.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,oe,T)}else t.texImage2D(i.TEXTURE_2D,0,Z,U,oe,T);m(S)&&p(ne),Te.__version=$.version,S.onUpdate&&S.onUpdate(S)}G.__version=S.version}function ce(G,S,K){if(S.image.length!==6)return;let ne=pt(G,S),ue=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+K);let $=n.get(ue);if(ue.version!==$.__version||ne===!0){t.activeTexture(i.TEXTURE0+K);let Te=at.getPrimaries(at.workingColorSpace),de=S.colorSpace===li?null:at.getPrimaries(S.colorSpace),ke=S.colorSpace===li||Te===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,T=S.image[0]&&S.image[0].isDataTexture,U=[];for(let I=0;I<6;I++)!be&&!T?U[I]=x(S.image[I],!0,s.maxCubemapSize):U[I]=T?S.image[I].image:S.image[I],U[I]=Rt(S,U[I]);let oe=U[0],Z=r.convert(S.format,S.colorSpace),Y=r.convert(S.type),le=g(S.internalFormat,Z,Y,S.colorSpace),C=S.isVideoTexture!==!0,D=$.__version===void 0||ne===!0,X=ue.dataReady,se=M(S,oe);Be(i.TEXTURE_CUBE_MAP,S);let V;if(be){C&&D&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,le,oe.width,oe.height);for(let I=0;I<6;I++){V=U[I].mipmaps;for(let ie=0;ie<V.length;ie++){let fe=V[ie];S.format!==Pn?Z!==null?C?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,0,0,fe.width,fe.height,Z,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,le,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,0,0,fe.width,fe.height,Z,Y,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,le,fe.width,fe.height,0,Z,Y,fe.data)}}}else{if(V=S.mipmaps,C&&D){V.length>0&&se++;let I=bt(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,le,I.width,I.height)}for(let I=0;I<6;I++)if(T){C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,U[I].width,U[I].height,Z,Y,U[I].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,le,U[I].width,U[I].height,0,Z,Y,U[I].data);for(let ie=0;ie<V.length;ie++){let Se=V[ie].image[I].image;C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,0,0,Se.width,Se.height,Z,Y,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,le,Se.width,Se.height,0,Z,Y,Se.data)}}else{C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,Z,Y,U[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,le,Z,Y,U[I]);for(let ie=0;ie<V.length;ie++){let fe=V[ie];C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,0,0,Z,Y,fe.image[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,le,Z,Y,fe.image[I])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),$.__version=ue.version,S.onUpdate&&S.onUpdate(S)}G.__version=S.version}function ze(G,S,K,ne,ue,$){let Te=r.convert(K.format,K.colorSpace),de=r.convert(K.type),ke=g(K.internalFormat,Te,de,K.colorSpace),be=n.get(S),T=n.get(K);if(T.__renderTarget=S,!be.__hasExternalTextures){let U=Math.max(1,S.width>>$),oe=Math.max(1,S.height>>$);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,$,ke,U,oe,S.depth,0,Te,de,null):t.texImage2D(ue,$,ke,U,oe,0,Te,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ue,T.__webglTexture,0,St(S)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ue,T.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(G,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,G),S.depthBuffer){let ne=S.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,$=y(S.stencilBuffer,ue),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=St(S);Ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,$,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,G)}else{let ne=S.textures;for(let ue=0;ue<ne.length;ue++){let $=ne[ue],Te=r.convert($.format,$.colorSpace),de=r.convert($.type),ke=g($.internalFormat,Te,de,$.colorSpace),be=St(S);K&&Ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ke,S.width,S.height):Ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ke,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ke,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(G,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let ue=ne.__webglTexture,$=St(S);if(S.depthTexture.format===kr)Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(S.depthTexture.format===jr)Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ve(G){let S=n.get(G),K=G.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==G.depthTexture){let ne=G.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let ue=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),S.__depthDisposeCallback=ue}S.__boundDepthTexture=ne}if(G.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ne=G.texture.mipmaps;ne&&ne.length>0?xe(S.__webglFramebuffer[0],G):xe(S.__webglFramebuffer,G)}else if(K){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),Xe(S.__webglDepthbuffer[ne],G,!1);else{let ue=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,$)}}else{let ne=G.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xe(S.__webglDepthbuffer,G,!1);else{let ue=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(G,S,K){let ne=n.get(G);S!==void 0&&ze(ne.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ve(G)}function W(G){let S=G.texture,K=n.get(G),ne=n.get(S);G.addEventListener("dispose",b);let ue=G.textures,$=G.isWebGLCubeRenderTarget===!0,Te=ue.length>1;if(Te||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,o.memory.textures++),$){K.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[de]=[];for(let ke=0;ke<S.mipmaps.length;ke++)K.__webglFramebuffer[de][ke]=i.createFramebuffer()}else K.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)K.__webglFramebuffer[de]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Te)for(let de=0,ke=ue.length;de<ke;de++){let be=n.get(ue[de]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&Ne(G)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let ke=ue[de];K.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[de]);let be=r.convert(ke.format,ke.colorSpace),T=r.convert(ke.type),U=g(ke.internalFormat,be,T,ke.colorSpace,G.isXRRenderTarget===!0),oe=St(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,U,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,K.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(K.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Be(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ze(K.__webglFramebuffer[de][ke],G,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke);else ze(K.__webglFramebuffer[de],G,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let de=0,ke=ue.length;de<ke;de++){let be=ue[de],T=n.get(be),U=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(U=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,T.__webglTexture),Be(U,be),ze(K.__webglFramebuffer,G,be,i.COLOR_ATTACHMENT0+de,U,0),m(be)&&p(U)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(de=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),Be(de,S),S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ze(K.__webglFramebuffer[ke],G,S,i.COLOR_ATTACHMENT0,de,ke);else ze(K.__webglFramebuffer,G,S,i.COLOR_ATTACHMENT0,de,0);m(S)&&p(de),t.unbindTexture()}G.depthBuffer&&Ve(G)}function Ot(G){let S=G.textures;for(let K=0,ne=S.length;K<ne;K++){let ue=S[K];if(m(ue)){let $=z(G),Te=n.get(ue).__webglTexture;t.bindTexture($,Te),p($),t.unbindTexture()}}}let Fe=[],Ie=[];function Ce(G){if(G.samples>0){if(Ne(G)===!1){let S=G.textures,K=G.width,ne=G.height,ue=i.COLOR_BUFFER_BIT,$=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(G),de=S.length>1;if(de)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ke=G.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<S.length;be++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let T=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,K,ne,0,0,K,ne,ue,i.NEAREST),c===!0&&(Fe.length=0,Ie.length=0,Fe.push(i.COLOR_ATTACHMENT0+be),G.depthBuffer&&G.resolveDepthBuffer===!1&&(Fe.push($),Ie.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let T=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){let S=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function St(G){return Math.min(s.maxSamples,G.samples)}function Ne(G){let S=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(G){let S=o.render.frame;u.get(G)!==S&&(u.set(G,S),G.update())}function Rt(G,S){let K=G.colorSpace,ne=G.format,ue=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||K!==sn&&K!==li&&(at.getTransfer(K)===mt?(ne!==Pn||ue!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}function bt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.setTexture2D=H,this.setTexture2DArray=te,this.setTexture3D=ae,this.setTextureCube=B,this.rebindTextures=kt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ne}function Rv(i,e){function t(n,s=li){let r,o=at.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return i.BYTE;if(n===ju)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Pn)return i.RGBA;if(n===kr)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Zu)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Ho||n===$o||n===ea||n===ta)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Vc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Xc||n===Kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Xc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Yc||n===Zc||n===Qc||n===Dc||n===Jc||n===Bc||n===Hc||n===$c||n===el||n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===ol||n===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===ll||n===ul||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:Vv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null,x=typeof XRWebGLBinding<"u",m=new _h,p={},z=t.getContextAttributes(),g=null,y=null,M=[],O=[],b=new qe,N=null,v=new Xt;v.viewport=new ht;let w=new Xt;w.viewport=new ht;let E=[v,w],q=new xc,j=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=M[re];return ce===void 0&&(ce=new Er,M[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=M[re];return ce===void 0&&(ce=new Er,M[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=M[re];return ce===void 0&&(ce=new Er,M[re]=ce),ce.getHandSpace()};function H(re){let ce=O.indexOf(re.inputSource);if(ce===-1)return;let ze=M[ce];ze!==void 0&&(ze.update(re.inputSource,re.frame,l||o),ze.dispatchEvent({type:re.type,data:re.inputSource}))}function te(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ae);for(let re=0;re<M.length;re++){let ce=O[re];ce!==null&&(O[re]=null,M[re].disconnect(ce))}j=null,F=null,m.reset();for(let re in p)delete p[re];e.setRenderTarget(g),d=null,f=null,h=null,s=null,y=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ae),z.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Xe=null,xe=null;z.depth&&(xe=z.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=z.stencil?jr:kr,Xe=z.stencil?Pr:_s);let Ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new $t(f.textureWidth,f.textureHeight,{format:Pn,type:ci,depthTexture:new Lo(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ze={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new $t(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(re){for(let ce=0;ce<re.removed.length;ce++){let ze=re.removed[ce],Xe=O.indexOf(ze);Xe>=0&&(O[Xe]=null,M[Xe].disconnect(ze))}for(let ce=0;ce<re.added.length;ce++){let ze=re.added[ce],Xe=O.indexOf(ze);if(Xe===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=O.length){O.push(ze),Xe=Ve;break}else if(O[Ve]===null){O[Ve]=ze,Xe=Ve;break}if(Xe===-1)break}let xe=M[Xe];xe&&xe.connect(ze)}}let B=new A,me=new A;function Oe(re,ce,ze){B.setFromMatrixPosition(ce.matrixWorld),me.setFromMatrixPosition(ze.matrixWorld);let Xe=B.distanceTo(me),xe=ce.projectionMatrix.elements,Ve=ze.projectionMatrix.elements,kt=xe[14]/(xe[10]-1),W=xe[14]/(xe[10]+1),Ot=(xe[9]+1)/xe[5],Fe=(xe[9]-1)/xe[5],Ie=(xe[8]-1)/xe[0],Ce=(Ve[8]+1)/Ve[0],St=kt*Ie,Ne=kt*Ce,Qe=Xe/(-Ie+Ce),Rt=Qe*-Ie;if(ce.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Rt),re.translateZ(Qe),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),xe[10]===-1)re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let bt=kt+Qe,G=W+Qe,S=St-Rt,K=Ne+(Xe-Rt),ne=Ot*W/G*bt,ue=Fe*W/G*bt;re.projectionMatrix.makePerspective(S,K,ne,ue,bt,G),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Ge(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let ce=re.near,ze=re.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ze=m.depthFar)),q.near=w.near=v.near=ce,q.far=w.far=v.far=ze,(j!==q.near||F!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),j=q.near,F=q.far),q.layers.mask=re.layers.mask|6,v.layers.mask=q.layers.mask&3,w.layers.mask=q.layers.mask&5;let Xe=re.parent,xe=q.cameras;Ge(q,Xe);for(let Ve=0;Ve<xe.length;Ve++)Ge(xe[Ve],Xe);xe.length===2?Oe(q,v,w):q.projectionMatrix.copy(v.projectionMatrix),Be(re,q,Xe)};function Be(re,ce,ze){ze===null?re.matrix.copy(ce.matrixWorld):(re.matrix.copy(ze.matrixWorld),re.matrix.invert(),re.matrix.multiply(ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Vs*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(re){return p[re]};let pt=null;function zt(re,ce){if(u=ce.getViewerPose(l||o),_=ce,u!==null){let ze=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Xe=!1;ze.length!==q.cameras.length&&(q.cameras.length=0,Xe=!0);for(let W=0;W<ze.length;W++){let Ot=ze[W],Fe=null;if(d!==null)Fe=d.getViewport(Ot);else{let Ce=h.getViewSubImage(f,Ot);Fe=Ce.viewport,W===0&&(e.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(y))}let Ie=E[W];Ie===void 0&&(Ie=new Xt,Ie.layers.enable(W),Ie.viewport=new ht,E[W]=Ie),Ie.matrix.fromArray(Ot.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ot.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),W===0&&(q.matrix.copy(Ie.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Xe===!0&&q.cameras.push(Ie)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let W=h.getDepthInformation(ze[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let W=0;W<ze.length;W++){let Ot=ze[W].camera;if(Ot){let Fe=p[Ot];Fe||(Fe=new Ro,p[Ot]=Fe);let Ie=h.getCameraImage(Ot);Fe.sourceTexture=Ie}}}}for(let ze=0;ze<M.length;ze++){let Xe=O[ze],xe=M[ze];Xe!==null&&xe!==void 0&&xe.update(Xe,ce,l||o)}pt&&pt(re,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let ct=new Np;ct.setAnimationLoop(zt),this.setAnimationLoop=function(re){pt=re},this.dispose=function(){}}},$s=new Rn,Pv=new Ze;function jv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,z,g,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,z,g):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let z=e.get(p),g=z.envMap,y=z.envMapRotation;g&&(m.envMap.value=g,$s.copy(y),$s.x*=-1,$s.y*=-1,$s.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler($s)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,z,g){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*z,m.scale.value=g*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,z){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=z.texture,m.transmissionSamplerSize.value.set(z.width,z.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let z=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(z.matrixWorld),m.nearDistance.value=z.shadow.camera.near,m.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(z,g){let y=g.program;n.uniformBlockBinding(z,y)}function l(z,g){let y=s[z.id];y===void 0&&(_(z),y=u(z),s[z.id]=y,z.addEventListener("dispose",m));let M=g.program;n.updateUBOMapping(z,M);let O=e.render.frame;r[z.id]!==O&&(f(z),r[z.id]=O)}function u(z){let g=h();z.__bindingPointIndex=g;let y=i.createBuffer(),M=z.__size,O=z.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function h(){for(let z=0;z<a;z++)if(o.indexOf(z)===-1)return o.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(z){let g=s[z.id],y=z.uniforms,M=z.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let O=0,b=y.length;O<b;O++){let N=Array.isArray(y[O])?y[O]:[y[O]];for(let v=0,w=N.length;v<w;v++){let E=N[v];if(d(E,O,v,M)===!0){let q=E.__offset,j=Array.isArray(E.value)?E.value:[E.value],F=0;for(let H=0;H<j.length;H++){let te=j[H],ae=x(te);typeof te=="number"||typeof te=="boolean"?(E.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,q+F,E.__data)):te.isMatrix3?(E.__data[0]=te.elements[0],E.__data[1]=te.elements[1],E.__data[2]=te.elements[2],E.__data[3]=0,E.__data[4]=te.elements[3],E.__data[5]=te.elements[4],E.__data[6]=te.elements[5],E.__data[7]=0,E.__data[8]=te.elements[6],E.__data[9]=te.elements[7],E.__data[10]=te.elements[8],E.__data[11]=0):(te.toArray(E.__data,F),F+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(z,g,y,M){let O=z.value,b=g+"_"+y;if(M[b]===void 0)return typeof O=="number"||typeof O=="boolean"?M[b]=O:M[b]=O.clone(),!0;{let N=M[b];if(typeof O=="number"||typeof O=="boolean"){if(N!==O)return M[b]=O,!0}else if(N.equals(O)===!1)return N.copy(O),!0}return!1}function _(z){let g=z.uniforms,y=0,M=16;for(let b=0,N=g.length;b<N;b++){let v=Array.isArray(g[b])?g[b]:[g[b]];for(let w=0,E=v.length;w<E;w++){let q=v[w],j=Array.isArray(q.value)?q.value:[q.value];for(let F=0,H=j.length;F<H;F++){let te=j[F],ae=x(te),B=y%M,me=B%ae.boundary,Oe=B+me;y+=me,Oe!==0&&M-Oe<ae.storage&&(y+=M-Oe),q.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=ae.storage}}}let O=y%M;return O>0&&(y+=M-O),z.__size=y,z.__cache={},this}function x(z){let g={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(g.boundary=4,g.storage=4):z.isVector2?(g.boundary=8,g.storage=8):z.isVector3||z.isColor?(g.boundary=16,g.storage=12):z.isVector4?(g.boundary=16,g.storage=16):z.isMatrix3?(g.boundary=48,g.storage=48):z.isMatrix4?(g.boundary=64,g.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),g}function m(z){let g=z.target;g.removeEventListener("dispose",m);let y=o.indexOf(g.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function p(){for(let z in s)i.deleteBuffer(s[z]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var gl=class{constructor(e={}){let{canvas:t=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,z=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Nt;let O=0,b=0,N=null,v=-1,w=null,E=new ht,q=new ht,j=null,F=new We(0),H=0,te=t.width,ae=t.height,B=1,me=null,Oe=null,Ge=new ht(0,0,te,ae),Be=new ht(0,0,te,ae),pt=!1,zt=new qr,ct=!1,re=!1,ce=new Ze,ze=new A,Xe=new ht,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function kt(){return N===null?B:1}let W=n;function Ot(k,L){return t.getContext(k,L)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",V,!1),W===null){let L="webgl2";if(W=Ot(L,k),W===null)throw Ot(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Fe,Ie,Ce,St,Ne,Qe,Rt,bt,G,S,K,ne,ue,$,Te,de,ke,be,T,U,oe,Z,Y,le;function C(){Fe=new ax(W),Fe.init(),Z=new Rv(W,Fe),Ie=new ex(W,Fe,e,Z),Ce=new Uv(W,Fe),Ie.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),St=new ux(W),Ne=new Sv,Qe=new Lv(W,Fe,Ce,Ne,Ie,Z,St),Rt=new nx(y),bt=new ox(y),G=new m_(W),Y=new Hw(W,G),S=new cx(W,G,St,Y),K=new fx(W,S,G,St),T=new hx(W,Ie,Qe),de=new tx(Ne),ne=new Ov(y,Rt,bt,Fe,Ie,Y,de),ue=new jv(y,Ne),$=new zv,Te=new Gv(Fe),be=new Bw(y,Rt,bt,Ce,K,d,c),ke=new qv(y,K,Ie),le=new Xv(W,St,Ie,Ce),U=new $w(W,Fe,St),oe=new lx(W,Fe,St),St.programs=ne.programs,y.capabilities=Ie,y.extensions=Fe,y.properties=Ne,y.renderLists=$,y.shadowMap=ke,y.state=Ce,y.info=St}C();let D=new yh(y,W);this.xr=D,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let k=Fe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Fe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(k){k!==void 0&&(B=k,this.setSize(te,ae,!1))},this.getSize=function(k){return k.set(te,ae)},this.setSize=function(k,L,Q=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=k,ae=L,t.width=Math.floor(k*B),t.height=Math.floor(L*B),Q===!0&&(t.style.width=k+"px",t.style.height=L+"px"),this.setViewport(0,0,k,L)},this.getDrawingBufferSize=function(k){return k.set(te*B,ae*B).floor()},this.setDrawingBufferSize=function(k,L,Q){te=k,ae=L,B=Q,t.width=Math.floor(k*Q),t.height=Math.floor(L*Q),this.setViewport(0,0,k,L)},this.getCurrentViewport=function(k){return k.copy(E)},this.getViewport=function(k){return k.copy(Ge)},this.setViewport=function(k,L,Q,J){k.isVector4?Ge.set(k.x,k.y,k.z,k.w):Ge.set(k,L,Q,J),Ce.viewport(E.copy(Ge).multiplyScalar(B).round())},this.getScissor=function(k){return k.copy(Be)},this.setScissor=function(k,L,Q,J){k.isVector4?Be.set(k.x,k.y,k.z,k.w):Be.set(k,L,Q,J),Ce.scissor(q.copy(Be).multiplyScalar(B).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(k){Ce.setScissorTest(pt=k)},this.setOpaqueSort=function(k){me=k},this.setTransparentSort=function(k){Oe=k},this.getClearColor=function(k){return k.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(k=!0,L=!0,Q=!0){let J=0;if(k){let R=!1;if(N!==null){let he=N.texture.format;R=he===Lc||he===Uc||he===Ac}if(R){let he=N.texture.type,we=he===ci||he===_s||he===Ir||he===Pr||he===Tc||he===Wc,Ee=be.getClearColor(),Me=be.getClearAlpha(),Pe=Ee.r,Ke=Ee.g,Ue=Ee.b;we?(_[0]=Pe,_[1]=Ke,_[2]=Ue,_[3]=Me,W.clearBufferuiv(W.COLOR,0,_)):(x[0]=Pe,x[1]=Ke,x[2]=Ue,x[3]=Me,W.clearBufferiv(W.COLOR,0,x))}else J|=W.COLOR_BUFFER_BIT}L&&(J|=W.DEPTH_BUFFER_BIT),Q&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",V,!1),be.dispose(),$.dispose(),Te.dispose(),Ne.dispose(),Rt.dispose(),bt.dispose(),K.dispose(),Y.dispose(),le.dispose(),ne.dispose(),D.dispose(),D.removeEventListener("sessionstart",nt),D.removeEventListener("sessionend",De),wt.stop()};function X(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let k=St.autoReset,L=ke.enabled,Q=ke.autoUpdate,J=ke.needsUpdate,R=ke.type;C(),St.autoReset=k,ke.enabled=L,ke.autoUpdate=Q,ke.needsUpdate=J,ke.type=R}function V(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function I(k){let L=k.target;L.removeEventListener("dispose",I),ie(L)}function ie(k){fe(k),Ne.remove(k)}function fe(k){let L=Ne.get(k).programs;L!==void 0&&(L.forEach(function(Q){ne.releaseProgram(Q)}),k.isShaderMaterial&&ne.releaseShaderCache(k))}this.renderBufferDirect=function(k,L,Q,J,R,he){L===null&&(L=xe);let we=R.isMesh&&R.matrixWorld.determinant()<0,Ee=um(k,L,Q,J,R);Ce.setMaterial(J,we);let Me=Q.index,Pe=1;if(J.wireframe===!0){if(Me=S.getWireframeAttribute(Q),Me===void 0)return;Pe=2}let Ke=Q.drawRange,Ue=Q.attributes.position,ot=Ke.start*Pe,_t=(Ke.start+Ke.count)*Pe;he!==null&&(ot=Math.max(ot,he.start*Pe),_t=Math.min(_t,(he.start+he.count)*Pe)),Me!==null?(ot=Math.max(ot,0),_t=Math.min(_t,Me.count)):Ue!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,Ue.count));let Vt=_t-ot;if(Vt<0||Vt===1/0)return;Y.setup(R,J,Ee,Q,Me);let Ct,xt=U;if(Me!==null&&(Ct=G.get(Me),xt=oe,xt.setIndex(Ct)),R.isMesh)J.wireframe===!0?(Ce.setLineWidth(J.wireframeLinewidth*kt()),xt.setMode(W.LINES)):xt.setMode(W.TRIANGLES);else if(R.isLine){let Le=J.linewidth;Le===void 0&&(Le=1),Ce.setLineWidth(Le*kt()),R.isLineSegments?xt.setMode(W.LINES):R.isLineLoop?xt.setMode(W.LINE_LOOP):xt.setMode(W.LINE_STRIP)}else R.isPoints?xt.setMode(W.POINTS):R.isSprite&&xt.setMode(W.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))xt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Le=R._multiDrawStarts,qt=R._multiDrawCounts,ut=R._multiDrawCount,Wn=Me?G.get(Me).bytesPerElement:1,lr=Ne.get(J).currentProgram.getUniforms();for(let qn=0;qn<ut;qn++)lr.setValue(W,"_gl_DrawID",qn),xt.render(Le[qn]/Wn,qt[qn])}else if(R.isInstancedMesh)xt.renderInstances(ot,Vt,R.count);else if(Q.isInstancedBufferGeometry){let Le=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,qt=Math.min(Q.instanceCount,Le);xt.renderInstances(ot,Vt,qt)}else xt.render(ot,Vt)};function Se(k,L,Q){k.transparent===!0&&k.side===hn&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,Na(k,L,Q),k.side=ai,k.needsUpdate=!0,Na(k,L,Q),k.side=hn):Na(k,L,Q)}this.compile=function(k,L,Q=null){Q===null&&(Q=k),p=Te.get(Q),p.init(L),g.push(p),Q.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(p.pushLight(R),R.castShadow&&p.pushShadow(R))}),k!==Q&&k.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(p.pushLight(R),R.castShadow&&p.pushShadow(R))}),p.setupLights();let J=new Set;return k.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let he=R.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let Ee=he[we];Se(Ee,Q,R),J.add(Ee)}else Se(he,Q,R),J.add(he)}),p=g.pop(),J},this.compileAsync=function(k,L,Q=null){let J=this.compile(k,L,Q);return new Promise(R=>{function he(){if(J.forEach(function(we){Ne.get(we).currentProgram.isReady()&&J.delete(we)}),J.size===0){R(k);return}setTimeout(he,10)}Fe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ve=null;function tt(k){ve&&ve(k)}function nt(){wt.stop()}function De(){wt.start()}let wt=new Np;wt.setAnimationLoop(tt),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(k){ve=k,D.setAnimationLoop(k),k===null?wt.stop():wt.start()},D.addEventListener("sessionstart",nt),D.addEventListener("sessionend",De),this.render=function(k,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(L),L=D.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,L,N),p=Te.get(k,g.length),p.init(L),g.push(p),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),zt.setFromProjectionMatrix(ce,ri,L.reversedDepth),re=this.localClippingEnabled,ct=de.init(this.clippingPlanes,re),m=$.get(k,z.length),m.init(),z.push(m),D.enabled===!0&&D.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Wt(he,L,-1/0,y.sortObjects)}Wt(k,L,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(me,Oe),Ve=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,Ve&&be.addToRenderList(m,k),this.info.render.frame++,ct===!0&&de.beginShadows();let Q=p.state.shadowsArray;ke.render(Q,k,L),ct===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,R=m.transmissive;if(p.setupLights(),L.isArrayCamera){let he=L.cameras;if(R.length>0)for(let we=0,Ee=he.length;we<Ee;we++){let Me=he[we];uo(J,R,k,Me)}Ve&&be.render(k);for(let we=0,Ee=he.length;we<Ee;we++){let Me=he[we];lo(m,k,Me,Me.viewport)}}else R.length>0&&uo(J,R,k,L),Ve&&be.render(k),lo(m,k,L);N!==null&&b===0&&(Qe.updateMultisampleRenderTarget(N),Qe.updateRenderTargetMipmap(N)),k.isScene===!0&&k.onAfterRender(y,k,L),Y.resetDefaultState(),v=-1,w=null,g.pop(),g.length>0?(p=g[g.length-1],ct===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,z.pop(),z.length>0?m=z[z.length-1]:m=null};function Wt(k,L,Q,J){if(k.visible===!1)return;if(k.layers.test(L.layers)){if(k.isGroup)Q=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(L);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||zt.intersectsSprite(k)){J&&Xe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ce);let we=K.update(k),Ee=k.material;Ee.visible&&m.push(k,we,Ee,Q,Xe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||zt.intersectsObject(k))){let we=K.update(k),Ee=k.material;if(J&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Xe.copy(k.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Xe.copy(we.boundingSphere.center)),Xe.applyMatrix4(k.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){let Me=we.groups;for(let Pe=0,Ke=Me.length;Pe<Ke;Pe++){let Ue=Me[Pe],ot=Ee[Ue.materialIndex];ot&&ot.visible&&m.push(k,we,ot,Q,Xe.z,Ue)}}else Ee.visible&&m.push(k,we,Ee,Q,Xe.z,null)}}let he=k.children;for(let we=0,Ee=he.length;we<Ee;we++)Wt(he[we],L,Q,J)}function lo(k,L,Q,J){let R=k.opaque,he=k.transmissive,we=k.transparent;p.setupLightsView(Q),ct===!0&&de.setGlobalState(y.clippingPlanes,Q),J&&Ce.viewport(E.copy(J)),R.length>0&&Cs(R,L,Q),he.length>0&&Cs(he,L,Q),we.length>0&&Cs(we,L,Q),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function uo(k,L,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new $t(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Nn:ci,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let he=p.state.transmissionRenderTarget[J.id],we=J.viewport||E;he.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(F),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&be.render(Q);let Ke=y.toneMapping;y.toneMapping=Ji;let Ue=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ct===!0&&de.setGlobalState(y.clippingPlanes,J),Cs(k,Q,J),Qe.updateMultisampleRenderTarget(he),Qe.updateRenderTargetMipmap(he),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,Vt=L.length;_t<Vt;_t++){let Ct=L[_t],xt=Ct.object,Le=Ct.geometry,qt=Ct.material,ut=Ct.group;if(qt.side===hn&&xt.layers.test(J.layers)){let Wn=qt.side;qt.side=rn,qt.needsUpdate=!0,Ef(xt,Q,J,Le,qt,ut),qt.side=Wn,qt.needsUpdate=!0,ot=!0}}ot===!0&&(Qe.updateMultisampleRenderTarget(he),Qe.updateRenderTargetMipmap(he))}y.setRenderTarget(Ee,Me,Pe),y.setClearColor(F,H),Ue!==void 0&&(J.viewport=Ue),y.toneMapping=Ke}function Cs(k,L,Q){let J=L.isScene===!0?L.overrideMaterial:null;for(let R=0,he=k.length;R<he;R++){let we=k[R],Ee=we.object,Me=we.geometry,Pe=we.group,Ke=we.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),Ee.layers.test(Q.layers)&&Ef(Ee,L,Q,Me,Ke,Pe)}}function Ef(k,L,Q,J,R,he){k.onBeforeRender(y,L,Q,J,R,he),k.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),R.onBeforeRender(y,L,Q,J,k,he),R.transparent===!0&&R.side===hn&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,y.renderBufferDirect(Q,L,J,R,k,he),R.side=ai,R.needsUpdate=!0,y.renderBufferDirect(Q,L,J,R,k,he),R.side=hn):y.renderBufferDirect(Q,L,J,R,k,he),k.onAfterRender(y,L,Q,J,R,he)}function Na(k,L,Q){L.isScene!==!0&&(L=xe);let J=Ne.get(k),R=p.state.lights,he=p.state.shadowsArray,we=R.state.version,Ee=ne.getParameters(k,R.state,he,L,Q),Me=ne.getProgramCacheKey(Ee),Pe=J.programs;J.environment=k.isMeshStandardMaterial?L.environment:null,J.fog=L.fog,J.envMap=(k.isMeshStandardMaterial?bt:Rt).get(k.envMap||J.environment),J.envMapRotation=J.environment!==null&&k.envMap===null?L.environmentRotation:k.envMapRotation,Pe===void 0&&(k.addEventListener("dispose",I),Pe=new Map,J.programs=Pe);let Ke=Pe.get(Me);if(Ke!==void 0){if(J.currentProgram===Ke&&J.lightsStateVersion===we)return Tf(k,Ee),Ke}else Ee.uniforms=ne.getUniforms(k),k.onBeforeCompile(Ee,y),Ke=ne.acquireProgram(Ee,Me),Pe.set(Me,Ke),J.uniforms=Ee.uniforms;let Ue=J.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ue.clippingPlanes=de.uniform),Tf(k,Ee),J.needsLights=fm(k),J.lightsStateVersion=we,J.needsLights&&(Ue.ambientLightColor.value=R.state.ambient,Ue.lightProbe.value=R.state.probe,Ue.directionalLights.value=R.state.directional,Ue.directionalLightShadows.value=R.state.directionalShadow,Ue.spotLights.value=R.state.spot,Ue.spotLightShadows.value=R.state.spotShadow,Ue.rectAreaLights.value=R.state.rectArea,Ue.ltc_1.value=R.state.rectAreaLTC1,Ue.ltc_2.value=R.state.rectAreaLTC2,Ue.pointLights.value=R.state.point,Ue.pointLightShadows.value=R.state.pointShadow,Ue.hemisphereLights.value=R.state.hemi,Ue.directionalShadowMap.value=R.state.directionalShadowMap,Ue.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ue.spotShadowMap.value=R.state.spotShadowMap,Ue.spotLightMatrix.value=R.state.spotLightMatrix,Ue.spotLightMap.value=R.state.spotLightMap,Ue.pointShadowMap.value=R.state.pointShadowMap,Ue.pointShadowMatrix.value=R.state.pointShadowMatrix),J.currentProgram=Ke,J.uniformsList=null,Ke}function Gf(k){if(k.uniformsList===null){let L=k.currentProgram.getUniforms();k.uniformsList=Yr.seqWithValue(L.seq,k.uniforms)}return k.uniformsList}function Tf(k,L){let Q=Ne.get(k);Q.outputColorSpace=L.outputColorSpace,Q.batching=L.batching,Q.batchingColor=L.batchingColor,Q.instancing=L.instancing,Q.instancingColor=L.instancingColor,Q.instancingMorph=L.instancingMorph,Q.skinning=L.skinning,Q.morphTargets=L.morphTargets,Q.morphNormals=L.morphNormals,Q.morphColors=L.morphColors,Q.morphTargetsCount=L.morphTargetsCount,Q.numClippingPlanes=L.numClippingPlanes,Q.numIntersection=L.numClipIntersection,Q.vertexAlphas=L.vertexAlphas,Q.vertexTangents=L.vertexTangents,Q.toneMapping=L.toneMapping}function um(k,L,Q,J,R){L.isScene!==!0&&(L=xe),Qe.resetTextureUnits();let he=L.fog,we=J.isMeshStandardMaterial?L.environment:null,Ee=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:sn,Me=(J.isMeshStandardMaterial?bt:Rt).get(J.envMap||we),Pe=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ue=!!Q.morphAttributes.position,ot=!!Q.morphAttributes.normal,_t=!!Q.morphAttributes.color,Vt=Ji;J.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Vt=y.toneMapping);let Ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=Ct!==void 0?Ct.length:0,Le=Ne.get(J),qt=p.state.lights;if(ct===!0&&(re===!0||k!==w)){let pn=k===w&&J.id===v;de.setState(J,k,pn)}let ut=!1;J.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==qt.state.version||Le.outputColorSpace!==Ee||R.isBatchedMesh&&Le.batching===!1||!R.isBatchedMesh&&Le.batching===!0||R.isBatchedMesh&&Le.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Le.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Le.instancing===!1||!R.isInstancedMesh&&Le.instancing===!0||R.isSkinnedMesh&&Le.skinning===!1||!R.isSkinnedMesh&&Le.skinning===!0||R.isInstancedMesh&&Le.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Le.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Le.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Le.instancingMorph===!1&&R.morphTexture!==null||Le.envMap!==Me||J.fog===!0&&Le.fog!==he||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==de.numPlanes||Le.numIntersection!==de.numIntersection)||Le.vertexAlphas!==Pe||Le.vertexTangents!==Ke||Le.morphTargets!==Ue||Le.morphNormals!==ot||Le.morphColors!==_t||Le.toneMapping!==Vt||Le.morphTargetsCount!==xt)&&(ut=!0):(ut=!0,Le.__version=J.version);let Wn=Le.currentProgram;ut===!0&&(Wn=Na(J,L,R));let lr=!1,qn=!1,ho=!1,At=Wn.getUniforms(),Zn=Le.uniforms;if(Ce.useProgram(Wn.program)&&(lr=!0,qn=!0,ho=!0),J.id!==v&&(v=J.id,qn=!0),lr||w!==k){Ce.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),At.setValue(W,"projectionMatrix",k.projectionMatrix),At.setValue(W,"viewMatrix",k.matrixWorldInverse);let Sn=At.map.cameraPosition;Sn!==void 0&&Sn.setValue(W,ze.setFromMatrixPosition(k.matrixWorld)),Ie.logarithmicDepthBuffer&&At.setValue(W,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&At.setValue(W,"isOrthographic",k.isOrthographicCamera===!0),w!==k&&(w=k,qn=!0,ho=!0)}if(R.isSkinnedMesh){At.setOptional(W,R,"bindMatrix"),At.setOptional(W,R,"bindMatrixInverse");let pn=R.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),At.setValue(W,"boneTexture",pn.boneTexture,Qe))}R.isBatchedMesh&&(At.setOptional(W,R,"batchingTexture"),At.setValue(W,"batchingTexture",R._matricesTexture,Qe),At.setOptional(W,R,"batchingIdTexture"),At.setValue(W,"batchingIdTexture",R._indirectTexture,Qe),At.setOptional(W,R,"batchingColorTexture"),R._colorsTexture!==null&&At.setValue(W,"batchingColorTexture",R._colorsTexture,Qe));let Qn=Q.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&T.update(R,Q,Wn),(qn||Le.receiveShadow!==R.receiveShadow)&&(Le.receiveShadow=R.receiveShadow,At.setValue(W,"receiveShadow",R.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Zn.envMap.value=Me,Zn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&L.environment!==null&&(Zn.envMapIntensity.value=L.environmentIntensity),qn&&(At.setValue(W,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&hm(Zn,ho),he&&J.fog===!0&&ue.refreshFogUniforms(Zn,he),ue.refreshMaterialUniforms(Zn,J,B,ae,p.state.transmissionRenderTarget[k.id]),Yr.upload(W,Gf(Le),Zn,Qe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Yr.upload(W,Gf(Le),Zn,Qe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&At.setValue(W,"center",R.center),At.setValue(W,"modelViewMatrix",R.modelViewMatrix),At.setValue(W,"normalMatrix",R.normalMatrix),At.setValue(W,"modelMatrix",R.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let pn=J.uniformsGroups;for(let Sn=0,Hl=pn.length;Sn<Hl;Sn++){let Ns=pn[Sn];le.update(Ns,Wn),le.bind(Ns,Wn)}}return Wn}function hm(k,L){k.ambientLightColor.needsUpdate=L,k.lightProbe.needsUpdate=L,k.directionalLights.needsUpdate=L,k.directionalLightShadows.needsUpdate=L,k.pointLights.needsUpdate=L,k.pointLightShadows.needsUpdate=L,k.spotLights.needsUpdate=L,k.spotLightShadows.needsUpdate=L,k.rectAreaLights.needsUpdate=L,k.hemisphereLights.needsUpdate=L}function fm(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(k,L,Q){let J=Ne.get(k);J.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ne.get(k.texture).__webglTexture=L,Ne.get(k.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,L){let Q=Ne.get(k);Q.__webglFramebuffer=L,Q.__useDefaultFramebuffer=L===void 0};let dm=W.createFramebuffer();this.setRenderTarget=function(k,L=0,Q=0){N=k,O=L,b=Q;let J=!0,R=null,he=!1,we=!1;if(k){let Me=Ne.get(k);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(W.FRAMEBUFFER,null),J=!1;else if(Me.__webglFramebuffer===void 0)Qe.setupRenderTarget(k);else if(Me.__hasExternalTextures)Qe.rebindTextures(k,Ne.get(k.texture).__webglTexture,Ne.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ue=k.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&Ne.has(Ue)&&(k.width!==Ue.image.width||k.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(k)}}let Pe=k.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let Ke=Ne.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ke[L])?R=Ke[L][Q]:R=Ke[L],he=!0):k.samples>0&&Qe.useMultisampledRTT(k)===!1?R=Ne.get(k).__webglMultisampledFramebuffer:Array.isArray(Ke)?R=Ke[Q]:R=Ke,E.copy(k.viewport),q.copy(k.scissor),j=k.scissorTest}else E.copy(Ge).multiplyScalar(B).floor(),q.copy(Be).multiplyScalar(B).floor(),j=pt;if(Q!==0&&(R=dm),Ce.bindFramebuffer(W.FRAMEBUFFER,R)&&J&&Ce.drawBuffers(k,R),Ce.viewport(E),Ce.scissor(q),Ce.setScissorTest(j),he){let Me=Ne.get(k.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,Q)}else if(we){let Me=L;for(let Pe=0;Pe<k.textures.length;Pe++){let Ke=Ne.get(k.textures[Pe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Pe,Ke.__webglTexture,Q,Me)}}else if(k!==null&&Q!==0){let Me=Ne.get(k.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Me.__webglTexture,Q)}v=-1},this.readRenderTargetPixels=function(k,L,Q,J,R,he,we,Ee=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Me){Ce.bindFramebuffer(W.FRAMEBUFFER,Me);try{let Pe=k.textures[Ee],Ke=Pe.format,Ue=Pe.type;if(!Ie.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=k.width-J&&Q>=0&&Q<=k.height-R&&(k.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee),W.readPixels(L,Q,J,R,Z.convert(Ke),Z.convert(Ue),he))}finally{let Pe=N!==null?Ne.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(k,L,Q,J,R,he,we,Ee=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Me)if(L>=0&&L<=k.width-J&&Q>=0&&Q<=k.height-R){Ce.bindFramebuffer(W.FRAMEBUFFER,Me);let Pe=k.textures[Ee],Ke=Pe.format,Ue=Pe.type;if(!Ie.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ot),W.bufferData(W.PIXEL_PACK_BUFFER,he.byteLength,W.STREAM_READ),k.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee),W.readPixels(L,Q,J,R,Z.convert(Ke),Z.convert(Ue),0);let _t=N!==null?Ne.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,_t);let Vt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await np(W,Vt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ot),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,he),W.deleteBuffer(ot),W.deleteSync(Vt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,L=null,Q=0){let J=Math.pow(2,-Q),R=Math.floor(k.image.width*J),he=Math.floor(k.image.height*J),we=L!==null?L.x:0,Ee=L!==null?L.y:0;Qe.setTexture2D(k,0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,we,Ee,R,he),Ce.unbindTexture()};let pm=W.createFramebuffer(),gm=W.createFramebuffer();this.copyTextureToTexture=function(k,L,Q=null,J=null,R=0,he=null){he===null&&(R!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=R,R=0):he=0);let we,Ee,Me,Pe,Ke,Ue,ot,_t,Vt,Ct=k.isCompressedTexture?k.mipmaps[he]:k.image;if(Q!==null)we=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Me=Q.isBox3?Q.max.z-Q.min.z:1,Pe=Q.min.x,Ke=Q.min.y,Ue=Q.isBox3?Q.min.z:0;else{let Qn=Math.pow(2,-R);we=Math.floor(Ct.width*Qn),Ee=Math.floor(Ct.height*Qn),k.isDataArrayTexture?Me=Ct.depth:k.isData3DTexture?Me=Math.floor(Ct.depth*Qn):Me=1,Pe=0,Ke=0,Ue=0}J!==null?(ot=J.x,_t=J.y,Vt=J.z):(ot=0,_t=0,Vt=0);let xt=Z.convert(L.format),Le=Z.convert(L.type),qt;L.isData3DTexture?(Qe.setTexture3D(L,0),qt=W.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Qe.setTexture2DArray(L,0),qt=W.TEXTURE_2D_ARRAY):(Qe.setTexture2D(L,0),qt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,L.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,L.unpackAlignment);let ut=W.getParameter(W.UNPACK_ROW_LENGTH),Wn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),lr=W.getParameter(W.UNPACK_SKIP_PIXELS),qn=W.getParameter(W.UNPACK_SKIP_ROWS),ho=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ct.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ct.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Pe),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ke),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ue);let At=k.isDataArrayTexture||k.isData3DTexture,Zn=L.isDataArrayTexture||L.isData3DTexture;if(k.isDepthTexture){let Qn=Ne.get(k),pn=Ne.get(L),Sn=Ne.get(Qn.__renderTarget),Hl=Ne.get(pn.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,Hl.__webglFramebuffer);for(let Ns=0;Ns<Me;Ns++)At&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,R,Ue+Ns),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,he,Vt+Ns)),W.blitFramebuffer(Pe,Ke,we,Ee,ot,_t,we,Ee,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(R!==0||k.isRenderTargetTexture||Ne.has(k)){let Qn=Ne.get(k),pn=Ne.get(L);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,pm),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,gm);for(let Sn=0;Sn<Me;Sn++)At?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qn.__webglTexture,R,Ue+Sn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Qn.__webglTexture,R),Zn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pn.__webglTexture,he,Vt+Sn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pn.__webglTexture,he),R!==0?W.blitFramebuffer(Pe,Ke,we,Ee,ot,_t,we,Ee,W.COLOR_BUFFER_BIT,W.NEAREST):Zn?W.copyTexSubImage3D(qt,he,ot,_t,Vt+Sn,Pe,Ke,we,Ee):W.copyTexSubImage2D(qt,he,ot,_t,Pe,Ke,we,Ee);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Zn?k.isDataTexture||k.isData3DTexture?W.texSubImage3D(qt,he,ot,_t,Vt,we,Ee,Me,xt,Le,Ct.data):L.isCompressedArrayTexture?W.compressedTexSubImage3D(qt,he,ot,_t,Vt,we,Ee,Me,xt,Ct.data):W.texSubImage3D(qt,he,ot,_t,Vt,we,Ee,Me,xt,Le,Ct):k.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,he,ot,_t,we,Ee,xt,Le,Ct.data):k.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,he,ot,_t,Ct.width,Ct.height,xt,Ct.data):W.texSubImage2D(W.TEXTURE_2D,he,ot,_t,we,Ee,xt,Le,Ct);W.pixelStorei(W.UNPACK_ROW_LENGTH,ut),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Wn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,lr),W.pixelStorei(W.UNPACK_SKIP_ROWS,qn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ho),he===0&&L.generateMipmaps&&W.generateMipmap(qt),Ce.unbindTexture()},this.initRenderTarget=function(k){Ne.get(k).__webglFramebuffer===void 0&&Qe.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Qe.setTextureCube(k,0):k.isData3DTexture?Qe.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Qe.setTexture2DArray(k,0):Qe.setTexture2D(k,0),Ce.unbindTexture()},this.resetState=function(){O=0,b=0,N=null,Ce.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var mn=[{id:"pass",name:"Mountain Pass",env:"desert",laps:0,out:635.1,stars:0,pts:[[0,0,20],[0,250,20],[87,480,24],[319,640,32],[609,700,40],[870,820,46],[928,1020,44],[783,1200,38],[551,1330,36],[493,1520,42],[667,1700,50],[986,1760,52],[1276,1860,44],[1392,2060,34],[1305,2280,28],[1276,2520,26],[1305,2760,26],[1350,3010,26],[1420,3230,26]]},{id:"pine",name:"Pine Valley",env:"forest",laps:2,stars:2,pts:[[0,0,10],[0,220,10],[-20,420,14],[-130,560,20],[-300,590,26],[-420,490,28],[-460,320,24],[-570,200,18],[-720,120,14],[-760,-40,12],[-650,-170,10],[-470,-170,9],[-320,-120,9],[-170,-200,8],[-30,-180,8]]},{id:"coast",name:"Sunset Coast",env:"coast",laps:0,out:622.8,stars:5,pts:[[0,0,14],[0,260,14],[-88,500,18],[-315,680,26],[-420,880,32],[-280,1080,30],[-35,1220,22],[70,1420,14],[-70,1620,12],[-385,1740,16],[-665,1880,24],[-735,2090,30],[-595,2290,26],[-350,2450,16],[-280,2660,10],[-315,2900,9],[-332,3100,9],[-360,3340,9],[-430,3560,9]]},{id:"neon",name:"Neon Harbour",env:"city",laps:2,stars:9,pts:[[0,0,6],[0,300,6],[30,480,6],[170,570,6],[380,570,6],[520,480,6],[560,320,6],[680,210,6],[860,180,6],[950,60,6],[900,-100,6],[740,-170,6],[520,-160,6],[370,-220,6],[190,-270,6],[40,-200,6]]},{id:"snow",name:"Snow Summit",env:"snow",laps:0,out:618.8,stars:13,pts:[[0,0,30],[0,240,30],[108,440,38],[324,560,50],[594,560,62],[796,660,72],[810,850,80],[621,980,86],[364,1020,92],[202,1160,96],[243,1350,92],[459,1460,82],[729,1480,70],[945,1580,58],[999,1780,48],[878,1970,42],[756,2150,38],[756,2380,36],[756,2600,36],[770,2840,36],[830,3060,36]]},{id:"storm",name:"Storm Ridge",env:"storm",laps:2,stars:18,pts:[[0,0,40],[0,260,42],[60,450,50],[230,540,60],[410,480,66],[520,330,64],[690,260,58],[860,340,50],[1010,240,44],[1020,50,40],[880,-80,38],[690,-60,40],[540,-160,44],[380,-260,44],[180,-270,42],[40,-180,40]]}],je=(i,e,t)=>i<e?e:i>t?t:i,Ye=(i,e,t)=>i+(e-i)*t,En=(i,e,t)=>(t=je((t-i)/(e-i),0,1),t*t*(3-2*t));function _n(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Kv(i,e){let t=i.length,n=[],s=r=>e?i[(r+t)%t]:r<0?i[0].map((o,a)=>2*o-i[1][a]):r>=t?i[t-1].map((o,a)=>2*o-i[t-2][a]):i[r];for(let r=0;r<(e?t:t-1);r++){let o=[s(r-1),s(r),s(r+1),s(r+2)],a=[0];for(let c=1;c<4;c++)a[c]=a[c-1]+Math.sqrt(Math.hypot(o[c][0]-o[c-1][0],o[c][1]-o[c-1][1]));for(let c=0;c<60;c++){let l=Ye(a[1],a[2],c/60),u=(_,x,m,p)=>_.map((z,g)=>z+(x[g]-z)*(l-a[m])/(a[p]-a[m])),h=u(o[0],o[1],0,1),f=u(o[1],o[2],1,2),d=u(o[2],o[3],2,3);n.push(u(u(h,f,0,2),u(f,d,1,3),1,2))}}return n.push(e?n[0]:i[t-1]),n}function qp(i){let e=i.laps>0,t=Kv(i.pts,e),n=[0];for(let O=1;O<t.length;O++)n[O]=n[O-1]+Math.hypot(t[O][0]-t[O-1][0],t[O][1]-t[O-1][1]);let s=Math.round(n.at(-1)/2),r=n.at(-1)/s,o=e?s:s+1,a=new Float64Array(o),c=new Float64Array(o),l=new Float64Array(o);for(let O=0,b=0;O<o;O++){let N=O*r;for(;b<n.length-2&&n[b+1]<N;)b++;let v=(N-n[b])/(n[b+1]-n[b]||1);a[O]=Ye(t[b][0],t[b+1][0],v),c[O]=-Ye(t[b][1],t[b+1][1],v),l[O]=Ye(t[b][2],t[b+1][2],v)}let u=O=>e?(O%o+o)%o:je(O,0,o-1),h=(O,b,N)=>{for(let v=0;v<N;v++){let w=new Float64Array(o),E=0;for(let q=-b;q<=b;q++)E+=O[u(q)];for(let q=0;q<o;q++)w[q]=E/(2*b+1),E+=O[u(q+b+1)]-O[u(q-b)];O=w}return O},f=[a[0],c[0],a[o-1],c[o-1]];a=h(a,6,2),c=h(c,6,2),l=h(l,22,2),e||(a[0]=f[0],c[0]=f[1],a[o-1]=f[2],c[o-1]=f[3]);let d=new Float64Array(o),_=0;for(let O=0;O<o;O++){let b=u(O-1),N=u(O+1),v=Math.atan2(-(a[N]-a[b]),-(c[N]-c[b]));for(;v-_>Math.PI;)v-=2*Math.PI;for(;v-_<-Math.PI;)v+=2*Math.PI;d[O]=_=v}let x=new Float64Array(o),m=new Float64Array(o);for(let O=0;O<o;O++){let b=u(O-1),N=u(O+1),v=Math.hypot(a[N]-a[b],c[N]-c[b])||1,w=d[N]-d[b];w=Math.atan2(Math.sin(w),Math.cos(w)),x[O]=-w/v,m[O]=(l[N]-l[b])/v}x=h(x,7,2);let p=Float64Array.from(x,O=>je(O*9,-.085,.085)),z=s*r,g={def:i,id:i.id,closed:e,N:o,ds:r,len:z,X:a,Y:l,Z:c,H:d,K:x,G:m,B:p,start:e?0:70,wrap:O=>e?(O%z+z)%z:je(O,0,z-.01),at(O,b={}){O=g.wrap(O)/r;let N=Math.min(Math.floor(O),o-1),v=u(N+1),w=O-N;b.x=Ye(a[N],a[v],w),b.y=Ye(l[N],l[v],w),b.z=Ye(c[N],c[v],w);let E=d[v]-d[N];return E>3&&(E-=2*Math.PI),E<-3&&(E+=2*Math.PI),b.h=d[N]+E*w,b.k=Ye(x[N],x[v],w),b.g=Ye(m[N],m[v],w),b.b=Ye(p[N],p[v],w),b},point(O,b,N={}){return g.at(O,N),N.x+=Math.cos(N.h)*b,N.z-=Math.sin(N.h)*b,N.y-=b*N.b,N},k:O=>x[Math.min(Math.floor(g.wrap(O)/r),o-1)]};g.total=e?z*i.laps:z-g.start-i.out;let y=48,M=new Map;for(let O=0;O<o;O+=2){let b=Math.floor(a[O]/y)+","+Math.floor(c[O]/y);(M.get(b)||M.set(b,[]).get(b)).push(O)}return g.near=(O,b,N=6)=>{let v=Math.floor(O/y),w=Math.floor(b/y),E=1e12,q=-1;for(let F=0;F<=N;F++){for(let H=-F;H<=F;H++)for(let te=-F;te<=F;te++){if(Math.max(Math.abs(H),Math.abs(te))!==F)continue;let ae=M.get(v+H+","+(w+te));if(ae)for(let B of ae){let me=(a[B]-O)**2+(c[B]-b)**2;me<E&&(E=me,q=B)}}if(q>=0&&E<(F*y)**2)break}if(q<0)return null;let j=(O-a[q])*Math.cos(d[q])-(b-c[q])*Math.sin(d[q]);return{i:q,d:Math.sqrt(E),a:j,s:q*r}},g}var ra=1/120,vh=[{top:78,acc:15,grip:25,nitro:3.2},{top:84,acc:19.8,grip:25.2,nitro:3.4},{top:95,acc:21.8,grip:30,nitro:4.8}],yl=4.6,xh=2.02,Fv=300,Yv=12,Oh=[{top:76.5,acc:14.6,grip:24.6,nitro:3,skill:.9},{top:84,acc:17,grip:26.6,nitro:3.2,skill:.92},{top:93,acc:20,grip:29,nitro:3.6,skill:.95}],nr={hit:.1,scrape:5,drag:.19,wait:.05,chase:.085,self:3.1,easy:.6};function Dr(i,e={}){return{spec:i,s:0,prog:0,a:0,v:0,psi:0,st:0,slip:0,nitro:1,boost:!1,drift:!1,driftT:0,touch:0,hit:0,bump:0,air:0,draft:!1,brake:!1,thr:0,fin:0,rank:1,...e}}var Zv=(i,e)=>je((i.k(e+30)+i.k(e+65))*.5*620,-5.2,5.2);function Qv(i,e,t,n){let s=200;for(let r=0;r<230;r+=14){let o=Math.abs(i.k(e+r))+1e-5;s=Math.min(s,Math.sqrt(t/o+2*n*r))}return s}function Sh(i,e,t,{skill:n=1,seed:s=1,easy:r=nr.easy,duel:o=""}={}){let a=_n(s),c=[e,...t],l=c.length;c.forEach((g,y)=>{let M=o?y<2?4:y-2:g===e?l-1:y-1;g.prog=-7-M*8.5,g.a=o&&y<2?y===0==(o==="host")?-3.3:3.3:M%2?3.3:-3.3,g.remote=!!o&&(y===1||y>1&&o==="guest"),g.s=i.start+g.prog,g.lane=(a()-.5)*3.4,g.ph=a()*9,g.pace=n*(1+(.018*(l-2-(y-1))-.03)),g.fin=0});let u={T:i,cars:c,player:e,duel:o,t:-3.2,over:!1,events:[],near:0};u.order=[...c].sort((g,y)=>y.prog-g.prog),u.order.forEach((g,y)=>g.rank=y+1);let h=(g,y,M)=>{y===e&&u.events.push({type:g,x:M})};function f(g,y){let M=Math.sign(g.a);if(Math.abs(g.a)<8.75){g.touch=Math.max(0,g.touch-y*4);return}let O=Math.max(0,g.v*Math.sin(g.psi*M));g.a=M*8.75,g.touch<=0&&O>1.2?(g.v-=Math.min(O*.8+g.v*nr.hit,g.v*.25),g.hit=Math.min(1,O/16),h("rail",g,g.hit)):g.v>12&&(g.v-=y*(nr.scrape+g.v*nr.drag)),g.touch=.3,g.psi=M*Math.min(g.psi*M,0)-M*Math.min(.05,O*.004),g.v=Math.max(g.v,6*(g.thr>0))}function d(g,y,M){let O=g.spec,b=i.at(g.s),N=y.drift&&Math.abs(g.st)>.25&&g.v>17;g.thr=y.gas,g.brake=y.brake>0,g.st+=je(y.steer-g.st,-M*(y.steer?5.5:8),M*(y.steer?5.5:8)),g.boost=!!(y.nitro&&g.nitro>.01&&g.v>4&&!y.brake),N?(g.drift||(g.driftSide=Math.sign(g.st)),g.driftT+=M):g.drift&&(g.driftT>.8&&(g.nitro=Math.min(1,g.nitro+.06),h("driftEnd",g,g.driftT)),g.driftT=0),g.drift=N,g.nitro=je(g.nitro+M*(g.boost?-1/O.nitro:N?.13:g.draft?.06:.022),0,1);let v=O.top*(g.boost?1.2:1)*(g.draft?1.045:1),w=y.brake?-36:y.gas?O.acc*(1-(g.v/v)**1.7)+(g.boost?13*(1-(g.v/v)**4):0):-4-g.v*.05;g.v>v&&(w=Math.min(w,-9)),w-=b.g*6,N&&(w-=3.6),g.v=Math.max(0,g.v+w*M);let E=b.k*g.v,q=O.grip*(N?1.42:1)*(y.brake?.9:1)/Math.max(g.v,9),j=E*r+g.st*Math.min(1.25,.34+19/Math.max(g.v,10))*(N?1.25:1);j=je(j,-q,q);let F=Math.max(0,Math.abs(E)-q),H=j-E;Math.abs(g.st)<.12&&(H-=g.psi*nr.self),g.psi=je(g.psi+H*M,-.5,.5),g.slide=F,g.slip=Ye(g.slip,N?g.st*.52:g.st*.05*Math.min(1,g.v/30)+je(F*2,0,.1)*Math.sign(b.k),1-Math.exp(-M*(N?5:7))),g.a+=g.v*Math.sin(g.psi)*M,g.prog+=g.v*Math.cos(g.psi)/(1-je(g.a*b.k,-.4,.4))*M}function _(g,y){let M=g.spec,O=i.at(g.s),b=(o?Math.max(e.prog,c[1].prog):e.prog)-g.prog,N=je(b/420,-nr.wait,nr.chase),v=Math.min(M.top*g.pace*(1+N),Qv(i,g.s,M.grip*1.12*g.pace*(1+N*.6),24)),w=Zv(i,g.s)+g.lane+Math.sin(u.t*.35+g.ph)*.7;for(let j of c)if(j!==g){let F=j.prog-g.prog;F>0&&F<9+g.v*.35&&Math.abs(j.a-g.a)<2.7&&j.v<g.v+2&&(w=j.a+(j.a>0?-3.3:3.3),F<yl+2.2&&(v=Math.min(v,j.v-.5)))}g.boost=g.nitro>.3&&b>25&&Math.abs(O.k)<.002||g.boost&&g.nitro>.02&&b>5,g.nitro=je(g.nitro+y*(g.boost?-1/M.nitro:.04),0,1),g.boost&&(v*=1.08);let E=v-g.v;g.brake=E<-3,g.v+=je(E*3,-27,M.acc*(1-(g.v/(M.top*1.25))**2)+(g.boost?6:0))*y,g.v=Math.max(0,g.v),w=je(w,-7.6,7.6);let q=je((w-g.a)*.9,-1,1)*Math.min(5.5,g.v*.16);g.lat=Ye(g.lat||0,q,1-Math.exp(-y*3)),g.a+=g.lat*y,g.psi=g.v>3?Math.atan2(g.lat,g.v):0,g.st=je(O.k*90+g.psi*3,-1,1),g.slip=Ye(g.slip,je(O.k*g.v*g.v/M.grip,-1,1)*.06,y*4),g.prog+=g.v*Math.cos(g.psi)/(1-je(g.a*O.k,-.4,.4))*y}let x=g=>{let y=c.indexOf(g);return o==="guest"&&y<2?1-y:y};function m(g,y){let M=0;for(let E of c)E!==g&&E.fin&&(E.fin<g.fin||E.fin===g.fin&&x(E)<x(g))&&M++;g.home||(g.home=!0,g.lat=g.v*Math.sin(g.psi));let O=i.at(g.s),b=i.total+Fv-M*Yv-g.prog,N=Math.sqrt(Math.max(0,b)*26),v=g.v;g.v=v>N?Math.max(N,v-34*y):v>42?v-8*y:Math.min(N,v+9*y,Math.max(v,42)),b<.05&&g.v<1&&(g.v=0),g.thr=g.v>v?.5:0,g.brake=g.v<v-10*y,g.boost=g.drift=!1,g.driftT=0;let w=je(((M%2?3.4:-3.4)-g.a)*.9,-1,1)*Math.min(4.5,g.v*.12);g.lat=je(Ye(g.lat,w,1-Math.exp(-y*3)),-g.v*.2,g.v*.2),g.a+=g.lat*y,g.v>.5&&(g.psi=Math.atan2(g.lat,g.v)),g.st=je(O.k*90+g.psi*3,-1,1),g.slip=Ye(g.slip,0,1-Math.exp(-y*5)),g.prog+=Math.min(g.v*Math.cos(g.psi)/(1-je(g.a*O.k,-.4,.4))*y,Math.max(0,b)||g.v*y)}function p(g,y){let M=g.net;if(!M)return;let O=u.t-M.t,b=je(O,0,1),N=Math.min(b,.25);O>1&&(M.v=Math.max(0,M.v-22*y)),g.v=Ye(g.v,Math.max(0,M.v+M.acc*N),1-Math.exp(-y*14)),g.psi=Ye(g.psi,M.psi,1-Math.exp(-y*12)),g.slip=Ye(g.slip,M.slip,1-Math.exp(-y*12)),g.st=Ye(g.st,M.st,1-Math.exp(-y*12));let v=1-Math.exp(-y*7),w=M.prog+M.v*b+M.acc*N*N*.5-g.prog,E=je(M.a+M.v*Math.sin(M.psi)*N,-8.75,8.75);g.prog+=Math.abs(w)>30?w:g.v*y+w*v,g.a=je(g.a+g.v*Math.sin(g.psi)*y+(E-g.a)*v,-8.75,8.75),g.lat=g.v*Math.sin(g.psi)}u.report=(g,y,M)=>{if(!g||!g.remote||!Array.isArray(M)||M.length<8||![y,...M].every(Number.isFinite))return;let O=g.net;if(O&&y<=O.t)return;let b=je(M[2],0,140);g.net={t:Math.min(y,u.t+.5),prog:je(M[0],-80,i.total+900),a:je(M[1],-8.75,8.75),v:b,psi:je(M[3],-.5,.5),slip:je(M[4],-1,1),st:je(M[5],-1,1),acc:O?je((b-O.v)/Math.max(y-O.t,.02),-36,22):0},g.brake=!!(M[6]&1),g.boost=!!(M[6]&2),g.drift=!!(M[6]&4),g.thr=M[6]&8?1:0,M[7]>0&&!g.fin&&(g.fin=M[7])},u.pack=g=>[+g.prog.toFixed(2),+g.a.toFixed(2),+g.v.toFixed(2),+g.psi.toFixed(3),+g.slip.toFixed(3),+g.st.toFixed(2),(g.brake?1:0)|(g.boost?2:0)|(g.drift?4:0)|(g.thr?8:0),+g.fin.toFixed(3)],u.adopt=()=>{for(let g of c)g.remote=!1};function z(){for(let g=0;g<l;g++)for(let y=g+1;y<l;y++){let M=c[g],O=c[y],b=O.prog-M.prog,N=O.a-M.a;if(!(Math.abs(b)>=yl||Math.abs(N)>=xh)){if(yl-Math.abs(b)<(xh-Math.abs(N))*1.4){let[v,w]=b>0?[M,O]:[O,M],E=v.v-w.v,q=yl-Math.abs(b);if(v.remote||(v.prog-=q*.7),w.remote||(w.prog+=q*.3),E>0){v.remote||(v.v-=E*.72),w.remote||(w.v+=E*.34);let j=je(E/22,0,1);if(j>.06)for(let F of[v,w])F.bump=j,h("bump",F,j)}}else{let v=(xh-Math.abs(N))/2+.01,w=Math.sign(N)||1;M.remote||(M.a-=w*v),O.remote||(O.a+=w*v);for(let[E,q]of[[M,-w],[O,w]])E.remote||(E.psi+=q*.012,E.lat!==void 0&&(E.lat=q*2.6),E===e&&!E.bump&&(E.bump=.25,h("bump",E,.25)));M.v*=.9995,O.v*=.9995}for(let v of[M,O])v.a=je(v.a,-8.75,8.75)}}}return u.step=(g,y=ra)=>{if(u.t+=y,u.t<0)return;for(let O of c)O.remote?p(O,y):O.fin?m(O,y):O===e?d(O,g,y):_(O,y),O.remote||f(O,y),O.hit=Math.max(0,O.hit-y*2.6),O.bump=Math.max(0,O.bump-y*3);if(z(),e.draft=!1,!e.fin){for(let O of c)if(O!==e){let b=O.prog-e.prog;b>5&&b<26&&Math.abs(O.a-e.a)<1.7&&e.v>30&&(e.draft=!0);let N=O.gap;O.gap=b,N>0&&b<=0&&Math.abs(O.a-e.a)<2.9&&e.v>O.v+2&&e.v>35&&(u.near++,e.nitro=Math.min(1,e.nitro+.07),h("pass",e,1))}}for(let O of c)O.s=i.wrap(i.start+O.prog),!O.fin&&!O.remote&&O.prog>=i.total&&(O.fin=u.t,O===e&&u.events.push({type:"finish"}));let M=[...c].sort((O,b)=>(O.fin||1e9)-(b.fin||1e9)||b.prog-O.prog);M.forEach((O,b)=>O.rank=b+1),u.order=M,u.over=!!e.fin},u.lap=()=>i.closed?je(Math.floor(e.prog/i.len)+1,1,i.def.laps):0,u}var yn=()=>performance.now(),Ap=()=>{var e;let i=(e=document.querySelector("meta[name=race-server]"))==null?void 0:e.content;return i?new URL(i,location.href).href.replace(/^http/,"ws"):""},kh=()=>!!Ap(),bh=i=>{let e=document.querySelector("meta[name=race-server]");return e?(e.dataset.page||location.origin+location.pathname)+"?room="+i:""},_e={host:!1,code:"",peer:null,rtt:0,off:0,round:0,free:!0,swap:24e4},Gn=null,Bi={},oa=[],vl=0,Up=0,It=null,ys=[],Lp=0,Ch=0,xl=0,wl=0,Mh=new Set,Rp=0,Ol=0,Nh=0,bi=!1,Vp=i=>{Bi=i},Ip=["s","p","q","rtt","ok"],aa=i=>{(Gn==null?void 0:Gn.readyState)===1&&Gn.send(JSON.stringify(i))},jn=i=>{if(_e.peer!==null){if(Ip.includes(i.k))return aa(i);ys.length>60||(i={...i,i:Ch,n:++Lp},ys.push(i),aa(i))}};function Dv(i){if(i.i!==xl){if(i.n!==1||Mh.has(i.i))return!1;Mh.add(xl=i.i),wl=0}let e=i.n===wl+1;return e&&wl++,aa({k:"ok",i:xl,n:wl}),e}var Pp=()=>yn()+_e.off;function Jv(){clearInterval(vl),clearInterval(Up),Object.assign(_e,{host:!1,code:"",peer:null,rtt:0,off:0,free:!0}),oa=[],ys=[],xl=0,Mh.clear(),It=null,bi=!1}function ui(i,e){if(i){i.onopen=i.onclose=i.onmessage=i.onerror=null;try{e&&i.readyState===1&&i.send("!bye"),i.close()}catch{}}}function la(){let i=Gn;Gn=null,Jv(),ui(i,!0)}var ca=i=>{la(),Bi.fail(i)};function Eh(){_e.peer=null,_e.free=!0,clearInterval(vl),Nh=yn(),_e.host||la(),Bi.left()}var jp=i=>new Promise(e=>setTimeout(e,i)),Gh=()=>new Promise((i,e)=>{let t,n=()=>{clearTimeout(s),ui(t),e(["no","offline"])},s=setTimeout(n,9e3);try{t=new WebSocket(Ap())}catch{return n()}t.onopen=()=>{clearTimeout(s),i(t)},t.onclose=n}),Sl=(i,e)=>new Promise(t=>{let n=r=>{clearTimeout(s),t(r)},s=setTimeout(()=>n(["no","offline"]),9e3);i.onclose=()=>n(["no","offline"]),i.onmessage=r=>{let o=String(r.data).slice(1).split(" ");["room","joined","again"].includes(o[0])?i.onmessage=a=>{It&&$v(String(a.data),i)}:i.onmessage=null,n(o)},i.send(e)});async function Xp(i,e,t){let n=yn()+e;for(let s=2;;s=Math.min(s+2,6)){let r=Array.from({length:s},async()=>{let o=await Gh(),a=await Sl(o,"!find "+i);if(a[0]==="here")return o;throw ui(o),a});try{let o=await Promise.any(r);for(let a of r)a.then(c=>{c!==o&&ui(c)},()=>{});return o}catch(o){let a=o.errors;if(a.some(c=>c[2]==="sure"))throw"none";if(yn()>n||!t())throw a.every(c=>c[1]==="offline")?"offline":"none"}await jp(250)}}var zh=!1;function Kp(i){Th(i),zh&&_e.peer===null?Wh(It.me):!zh&&_e.peer!==null&&Eh()}function Th(i){Gn=i,Rp=yn(),i.onclose=()=>{Gn===i&&(Gn=null,Yp())},ys.forEach(aa)}async function Fp(i,e){let t=await Xp(_e.code,e,()=>It===i);if(It!==i)throw ui(t),"gone";let n=await Sl(t,`!back ${_e.code} ${i.side} ${i.key}`);if(n[0]!=="again"||It!==i)throw ui(t),n[1]==="offline"?"offline":"gone";return zh=n[1]==="1",t}async function Yp(){let i=It,e=yn()+11e3;if(!(!i||bi)){for(bi=!0;It===i&&!Gn;)try{let t=await Fp(i,Math.max(0,e-yn()-1500));return bi=!1,Kp(t)}catch(t){if(It!==i)return;if(t==="gone"||yn()>e-600)break;await jp(300)}if(It===i){if(_e.host&&_e.peer===null)try{let t=await Gh(),n=await Sl(t,"!new "+_e.code);if(It===i&&n[0]==="room")return i.key=n[2],_e.code=n[1],bi=!1,Th(t),Bi.room();ui(t,!0)}catch{}It===i&&(bi=!1,ca("lost"))}}}async function Bv(){let i=It,e=Gn;bi=!0;try{let t=await Fp(i,8e3);bi=!1,Kp(t),e&&(e.onclose=null,setTimeout(()=>ui(e),3e3))}catch{if(It!==i)return;bi=!1,Gn||Yp()}}function Hv(){let i=yn();if(It){if(_e.peer!==null&&ys.forEach(aa),_e.peer!==null){if(i-Ol>(_e.free?15e4:25e3))return Eh()}else if(i-Nh>20*6e4)return ca("idle");Gn&&!bi&&i-Rp>_e.swap*(_e.host?1:.8)&&Bv()}}var Wh=i=>{_e.peer={},Ol=yn(),ys=[],Lp=0,Ch=1+Math.floor(Math.random()*1e9),jn({k:"hi",v:1,...i})};async function qh(i,e){la();let t={side:i?"g":"h",key:"",me:e};_e.host=!i,It=t;try{let n=i?await Xp(i,14e3,()=>It===t):await Gh();if(It!==t)return ui(n);let s=await Sl(n,i?"!join "+i:"!new");if(It!==t)return ui(n,!0);if(s[0]==="no")return ui(n),ca(s[1]);t.key=s[2],_e.code=s[1],Nh=Ol=yn(),Th(n),Up=setInterval(Hv,700),_e.host?Bi.room():Wh(e)}catch(n){It===t&&ca(Array.isArray(n)?n[1]:String(n))}}function $v(i,e){if(i[0]==="!"){if(e!==Gn)return;i==="!peer"?Wh(It.me):i==="!left"&&(_e.peer!==null||!_e.host)&&Eh();return}let t;try{t=JSON.parse(i)}catch{return}if(!(!t||typeof t!="object"||_e.peer===null)){if(Ol=yn(),t.k==="ok"){t.i===Ch&&(ys=ys.filter(n=>n.n>t.n));return}if(!(!Ip.includes(t.k)&&!Dv(t)))if(t.k==="hi"){if(t.v!==1)return ca("version");if(_e.peer={car:t.car|0,paint:t.paint|0},!_e.host){clearInterval(vl);let n=()=>jn({k:"p",a:yn()});n(),vl=setInterval(n,1e3);for(let s=1;s<5;s++)setTimeout(n,s*150)}Bi.peer()}else if(t.k==="p")jn({k:"q",a:t.a,b:yn()});else if(t.k==="q"){let n=yn(),s=n-t.a;if(!(s>=0&&s<9e3&&Number.isFinite(t.b)))return;oa.push([s,t.b-(t.a+n)/2]),oa.length>12&&oa.shift();let r=[...oa].sort((o,a)=>o[0]-a[0])[0];_e.rtt=r[0],_e.off=r[1],jn({k:"rtt",v:Math.round(r[0])}),Bi.ping()}else t.k==="rtt"?(_e.rtt=Math.min(9999,Math.max(0,+t.v||0)),Bi.ping()):Bi.msg(t)}}var Zp={desert:{sky:{top:2845880,mid:9420772,hor:15784120,low:11897954,sun:[-.55,.42,-.72],sunCol:16773328,sunSize:1,cloud:.42,cloudCol:16777215,cloudDark:11121860,ridge:[.085,11041372],stars:0},fog:[14929328,.00125],sun:[16769720,3.5],hemi:[13624319,11105354,.75],envI:.75,exp:1.02,soil:[14727564,.9],rock:[16763296,1.05],steep:[.16,.34],road:[12763325,.84],wall:38,wallW:16,bias:.25,drop:26,hills:34,strata:7.5,line:16760362,props:{cactus:5,rock:7,bush:16}},forest:{sky:{top:3900105,mid:11129580,hor:15397350,low:7309922,sun:[.5,.55,-.66],sunCol:16775910,sunSize:1,cloud:.52,cloudCol:16777215,cloudDark:10729158,ridge:[.07,7180166],stars:0},fog:[13623519,.00155],sun:[16773586,3.3],hemi:[13953535,5861436,.8],envI:.7,exp:1,soil:[8823372,.5],rock:[12170150,.45],steep:[.24,.42],road:[11909049,.86],wall:10,wallW:34,bias:.1,drop:10,hills:52,line:16777215,props:{pine:30,leaf:12,rock:3,tuft:60},kerb:1},coast:{sky:{top:3105453,mid:10335439,hor:16764820,low:6258572,sun:[.8,.2,-.58],sunCol:16765066,sunSize:1.7,cloud:.46,cloudCol:16769988,cloudDark:11111068,ridge:[.03,10841962],stars:0},fog:[15123362,85e-5],sun:[16763278,3.5],hemi:[12900080,8220501,.95],envI:.8,exp:1.04,soil:[11117160,.55],rock:[14205862,.5],steep:[.2,.38],road:[12235952,.8],wall:26,wallW:20,bias:.45,drop:0,hills:40,sea:1,line:16777215,props:{palm:7,rock:5,bush:12,tuft:26,lamp:1}},city:{sky:{top:330004,mid:1055288,hor:3877468,low:658712,sun:[-.4,.5,-.75],sunCol:11126015,sunSize:.9,cloud:.35,cloudCol:4867698,cloudDark:1184810,ridge:[0,0],stars:.8,skyline:1},fog:[2301762,.0019],sun:[10334975,.9],hemi:[7635148,3812424,1.5],envI:1.5,exp:1.3,soil:[3816774,.1],rock:[5593702,.1],steep:[.9,.99],road:[9278371,.34],wall:0,wallW:10,bias:0,drop:0,hills:0,flat:1,night:1,wet:.75,line:16777215,props:{building:1,lamp:1,box:1},kerb:1,concrete:1},snow:{sky:{top:5210040,mid:11849702,hor:15985897,low:13621732,sun:[-.62,.3,-.72],sunCol:16773340,sunSize:1.3,cloud:.55,cloudCol:16777215,cloudDark:10465992,ridge:[.11,11124436],stars:0},fog:[14543090,.0018],sun:[16771535,3],hemi:[14083839,11123148,1],envI:.7,exp:.95,soil:[16054527,.05],rock:[11120827,.25],steep:[.3,.44],road:[12831443,.66],snow:1,wall:26,wallW:24,bias:.1,drop:36,hills:80,line:16760362,props:{pineS:22,rock:4},fall:"snow"},storm:{sky:{top:1317412,mid:2897476,hor:5661035,low:1843494,sun:[.35,.5,-.8],sunCol:9413821,sunSize:.2,cloud:.95,cloudCol:6122362,cloudDark:1514790,ridge:[.1,2831421],stars:0},fog:[4937570,.0025],sun:[11847388,1.3],hemi:[9677250,4474428,1.5],envI:1.2,exp:1.22,soil:[6713420,.4],rock:[9277330,.3],steep:[.2,.38],road:[9146519,.3],wall:34,wallW:16,bias:.15,drop:44,hills:60,night:.6,wet:.9,line:16777215,props:{pine:14,rock:6,tuft:30,lamp:.34},fall:"rain",kerb:1}};var Tt=i=>new We(i),dn=A;et.opaque_fragment+=`
if(!(gl_FragColor.r<1e4&&gl_FragColor.g<1e4&&gl_FragColor.b<1e4))gl_FragColor.rgb=vec3(0.);
`;var ua=new Uint8Array(512);{let i=_n(77),e=[...Array(256).keys()];for(let t=255;t;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let t=0;t<512;t++)ua[t]=e[t&255]}function Hi(i,e){let t=Math.floor(i),n=Math.floor(e);i-=t,e-=n,i=i*i*(3-2*i),e=e*e*(3-2*e);let s=(r,o)=>ua[ua[t+r&255]+(n+o&255)]/255;return Ye(Ye(s(0,0),s(1,0),i),Ye(s(0,1),s(1,1),i),e)}var Qp=(i,e,t=4)=>{let n=0,s=.5,r=0;for(let o=0;o<t;o++)n+=s*Hi(i,e),r+=s,i=i*2.03+17,e=e*2.03+9,s*=.5;return n/r},hi;function Hp(){if(hi)return hi;let i=256,e=new Uint8Array(i*i*4),t=(n,s,r,o)=>ua[ua[(n%r+r)%r+o]+(s%r+r)%r]/255;for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=0,o=.5,a=0;for(let l=8,u=0;l<=128;l*=2,u++){let h=s/i*l,f=n/i*l,d=Math.floor(h),_=Math.floor(f),x=h-d,m=f-_;x=x*x*(3-2*x),m=m*m*(3-2*m),r+=o*Ye(Ye(t(d,_,l,u),t(d+1,_,l,u),x),Ye(t(d,_+1,l,u),t(d+1,_+1,l,u),x),m),a+=o,o*=.5}let c=(n*i+s)*4;e[c]=e[c+1]=e[c+2]=je((r/a-.5)*1.5+.5,0,1)*255,e[c+3]=255}return hi=new Ps(e,i,i),hi.wrapS=hi.wrapT=Mn,hi.magFilter=Yt,hi.minFilter=In,hi.generateMipmaps=!0,hi.anisotropy=4,hi.needsUpdate=!0,hi}var eO=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.07+vec2(13.1,7.7);a*=.5;}return s;}`;function tO(i,e){let t=new $t(2048,1024,{type:Nn,magFilter:Yt,minFilter:Yt});t.texture.mapping=Rr,t.texture.wrapS=Mn;let n=h=>({value:h}),s=new dn(...e.sun).normalize(),r=new Lt({depthTest:!1,uniforms:{top:n(Tt(e.top)),mid:n(Tt(e.mid)),hor:n(Tt(e.hor)),low:n(Tt(e.low)),sun:n(s),sc:n(Tt(e.sunCol)),ss:n(e.sunSize),cl:n(e.cloud),cc:n(Tt(e.cloudCol)),cd:n(Tt(e.cloudDark)),rh:n(e.ridge[0]),rc:n(Tt(e.ridge[1])),st:n(e.stars),sl:n(e.skyline||0)},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 top,mid,hor,low,sun,sc,cc,cd,rc;uniform float ss,cl,rh,st,sl;${eO}
  float ridge(float a,float f,float o){vec2 c=vec2(cos(a),sin(a))*f+o;return fb(c)*.9+.35*abs(vn(c*3.1)-.5);}
  void main(){float az=(u.x-.5)*6.2831853,el=(u.y-.5)*3.14159265;vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));
  float y=max(d.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.20,y));c=mix(c,top,smoothstep(.12,.75,y));
  float sd=max(dot(d,sun),0.);c+=sc*(pow(sd,9.)*.16*ss+pow(sd,70.)*.32*ss+pow(sd,900.)*2.2);
  if(st>0.){vec2 g=vec2(az*90.,el*90.);float s=h1(floor(g));vec2 q=fract(g)-.5;c+=st*step(.985,s)*smoothstep(.22,.0,length(q))*(.4+h1(floor(g)+3.))*smoothstep(.06,.4,y);}
  vec2 p=d.xz/(y+.16)*1.15;float n=fb(p+2.3*vec2(fb(p*.6),fb(p*.6+4.1)));float w=smoothstep(1.-cl*.92,1.28-cl*.62,n+.22);float n2=fb(p*1.02+sun.xz*.22+2.3*vec2(fb(p*.6),fb(p*.6+4.1)));
  float lit=clamp(.62+(n-n2)*3.2,0.,1.);vec3 cloud=mix(cd,cc,lit)+sc*pow(sd,8.)*.35*ss;c=mix(c,cloud,w*smoothstep(.01,.16,y)*.94);
  c+=sc*smoothstep(.99955,.9998,dot(d,sun))*9.*step(.5,ss)*(1.-w*.8);
  if(rh>0.)for(int i=2;i>=0;i--){float f=float(i),r=rh*(.35+.42*f)*(.35+1.25*ridge(az,1.7+f*.9,f*7.+3.));float e=smoothstep(r+.0022,r-.0022,d.y);vec3 k=mix(rc,hor,.30+.24*f);k*=.86+.28*fb(vec2(az*26.,el*60.)+f);c=mix(c,k,e);}
  if(sl>0.){for(int i=2;i>=0;i--){float f=float(i),q=az*(26.+f*13.)+f*3.3,id=floor(q),hh=(.018+.11*pow(h1(vec2(id,f)),2.2))*(.55+.3*f);if(d.y<hh&&d.y>-.02){vec3 b=mix(vec3(.012,.016,.035),hor*.55,.25+.25*f);vec2 w2=vec2(fract(q)*7.,d.y*330.);float l=step(.62,h1(floor(w2)+id*1.7+f))*step(.25,fract(w2.x))*step(.35,fract(w2.y));vec3 wc=mix(vec3(1.,.72,.38),vec3(.45,.8,1.),step(.6,h1(vec2(id,2.))));c=b+l*wc*(.55-.13*f);}}}
  c=mix(c,low,smoothstep(.0,-.05,d.y));gl_FragColor=vec4(c,1.);}`}),o=new $e(new un(2,2),r),a=new Vn(-1,1,1,-1,0,1),c=i.getRenderTarget();i.setRenderTarget(t),i.render(o,a),i.setRenderTarget(c),r.dispose(),o.geometry.dispose();let l=new Zr(i),u=l.fromEquirectangular(t.texture);return l.dispose(),{rt:t,env:u,sun:s}}function Dp(i,e,t){let n=new Et({roughness:e.wet?.72:.95,metalness:0,envMapIntensity:e.night?.5:.45});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:Hp()},tS:{value:i.soil},tR:{value:i.rock},cS:{value:Tt(e.soil[0])},cR:{value:Tt(e.rock[0])},sat:{value:new qe(e.soil[1],e.rock[1])},steep:{value:new qe(...t?[-2,-1]:e.steep)},snow:{value:e.snow||0}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;`).replace("#include <project_vertex>",`#include <project_vertex>
    vec4 w_=vec4(transformed,1.);vec3 n_=objectNormal;
    #ifdef USE_INSTANCING
    w_=instanceMatrix*w_;n_=mat3(instanceMatrix)*n_;
    #endif
    wP=(modelMatrix*w_).xyz;wN=mat3(modelMatrix)*n_+vec3(0.,1e-5,0.);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
    #define BUMP ${i.bump?"1.":"0."}
    varying vec3 wP,wN;uniform sampler2D tS,tR;uniform vec3 cS,cR;uniform vec2 sat,steep;uniform float snow;float gK;
    float hh(vec3 p,vec3 n,float k){vec3 a=abs(n);vec2 q=a.y>max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy;return k>.5?texture2D(tR,q*.055).g*3.2:texture2D(tS,q*.115).g*.8;}
    uniform sampler2D tN;vec3 tone(vec3 c,float s){return mix(vec3(dot(c,vec3(.3,.6,.1))),c,s);}`).replace("#include <map_fragment>",`vec3 gn=wN*inversesqrt(max(dot(wN,wN),1e-12));float big=texture2D(tN,wP.xz*.0023).r,mid_=texture2D(tN,wP.zx*.017).r;
    float k=smoothstep(steep.x,steep.y,1.-gn.y+(big-.5)*.14+(mid_-.5)*.12);vec3 sc_=vec3(0.),rc_=vec3(0.);float gs=0.,gr=0.;vec2 dx1=dFdx(wP.xz),dy1=dFdy(wP.xz);
    if(k<.995){vec3 so=textureGrad(tS,wP.xz*.115,dx1*.115,dy1*.115).rgb*1.12;gs=so.g;sc_=tone(so,sat.x)*cS*(.62+.5*big+.5*mid_);if(snow>0.)sc_=mix(vec3(.80,.86,.95),vec3(1.),so.g)*cS*(.84+.14*mid_);}
    if(k>.005){vec3 dx=dFdx(wP),dy=dFdy(wP);float wx=smoothstep(.35,.65,abs(gn.x)/(abs(gn.x)+abs(gn.z)+1e-4));if(gn.y>.8)wx=step(.5,wx);vec3 ro=vec3(0.);const float q=.055;
      if(wx>.01)ro+=textureGrad(tR,wP.zy*q,dx.zy*q,dy.zy*q).rgb*wx;if(wx<.99)ro+=textureGrad(tR,wP.xy*q,dx.xy*q,dy.xy*q).rgb*(1.-wx);if(gn.y>.8)ro=textureGrad(tR,wP.xz*q,dx.xz*q,dy.xz*q).rgb;gr=ro.g;rc_=tone(ro,sat.y)*cR*(1.0+.75*mid_+.5*(big-.5));}
    diffuseColor.rgb=mix(sc_,rc_,k);gK=k;`).replace("#include <normal_fragment_maps>","float far=BUMP*clamp(1.-length(vViewPosition)/90.,0.,1.);if(far>0.){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float h0=hh(wP,wN,gK),bx=hh(wP+dFdx(wP),wN,gK)-h0,by=hh(wP+dFdy(wP),wN,gK)-h0;vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);    vec3 nn=abs(det)*normal-sign(det)*(bx*r1+by*r2)*.42*far;float l2=dot(nn,nn);if(l2>1e-24)normal=nn*inversesqrt(l2);}")},n.customProgramCacheKey=()=>"ground"+!!i.bump,n}function nO(i,e){let t=new Et({map:i.road,normalMap:i.roadN,normalScale:new qe(.35,.35),roughness:e.road[1],color:e.road[0],envMapIntensity:e.wet?1.5:.8});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tN:{value:Hp()},line:{value:Tt(e.line)},wet:{value:e.wet||0},kerb:{value:e.kerb||0},snow:{value:e.snow||0}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rd;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rd;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
    varying vec3 vR;uniform vec3 line;uniform float wet,kerb,snow;float pud,paint;uniform sampler2D tN;float fb(vec2 p){return texture2D(tN,p*.125).r;}
    float band(float x,float c,float w){float a=fwidth(x)+.0001;return smoothstep(w+a,w-a*.3,abs(x-c));}`).replace("#include <map_fragment>",`#include <map_fragment>
    float la=vR.x,sd=vR.y,ab=abs(la);float wear=.55+.45*smoothstep(.05,.28,diffuseColor.g+.12*texture2D(tN,vR.xy*vec2(.12,.03)).r);
    float big=fb(vec2(la*.09,sd*.03));diffuseColor.rgb*=.78+.5*big;diffuseColor.rgb*=1.-.16*(band(ab,2.9,.55)+band(ab,6.2,.6));
    float a2=fwidth(sd)+.001;float dash=smoothstep(0.,a2,mod(sd,12.))*smoothstep(4.2+a2,4.2,mod(sd,12.));
    float edge=band(ab,9.15,.075),mid=band(ab,.16,.06),das=band(ab,4.7,.07)*dash;vec3 lc=mix(line,vec3(1.,.99,.93),step(.5,das+edge*0.));
    paint=clamp(edge+mid+das,0.,1.)*wear;diffuseColor.rgb=mix(diffuseColor.rgb,lc*.86,paint);
    if(kerb>0.){float kk=smoothstep(.0042,.006,abs(vR.z))*smoothstep(9.25,9.3,ab);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.72,.07,.04),vec3(.85),step(.5,fract(sd/3.))),kk);paint=max(paint,kk);}
    if(snow>0.){float sn=smoothstep(.42,.75,fb(vec2(la*.22,sd*.06))+smoothstep(6.,10.,ab)*.42);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.97),sn*.66);}
    pud=wet*smoothstep(.36,.62,fb(vec2(la*.16,sd*.05)+9.));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.045,pud);roughnessFactor=mix(roughnessFactor,.5,paint*.6);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,pud*.94));`)},t.customProgramCacheKey=()=>"road",t}function Jr(i){let e=[],t=[],n=[],s=new We;for(let[o,a,c]of i)if(o=o.index?o.toNonIndexed():o,c&&o.applyMatrix4(c),o.attributes.normal||o.computeVertexNormals(),e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),o.attributes.color)n.push(...o.attributes.color.array);else{s.set(a);for(let l=0;l<o.attributes.position.count;l++)n.push(s.r,s.g,s.b)}let r=new lt;return r.setAttribute("position",new Re(e,3)),r.setAttribute("normal",new Re(t,3)),r.setAttribute("color",new Re(n,3)),r}var on=(i,e,t,n=0,s=0,r=0,o=1)=>new Ze().compose(new dn(i,e,t),new zn().setFromEuler(new Rn(n,s,r)),typeof o=="number"?new dn(o,o,o):new dn(...o)),Xn=(i,e,t)=>new yi(i,e,t),ir=(i,e,t,n=6,s=!1)=>new Ur(i,e,t,n,1,s);function Jp(i,e){let t=_n(e),n=[[ir(.1,.2,2.4,5),4929576,on(0,1.2,0)]],s=6,r=12;for(let o=0;o<s;o++){let a=o/s,c=(1.75*(1-a)+.25)*(.9+t()*.2),l=1.1+a*6.2,u=2*(1-a*.45),h=[],f=[],d=new dn(0,l+u,0),_=t()*6,x=[...Array(r)].map((y,M)=>{let O=_+M/r*6.2832,b=c*(M%2?.66:1)*(.86+t()*.28);return new dn(Math.cos(O)*b,l-(M%2?0:.32)+t()*.16,Math.sin(O)*b)}),m=Tt(i?3099196:1915424),p=Tt(i?15923199:5208629),z=Tt(i?12899554:3498026);for(let y=0;y<r;y++){let M=x[y],O=x[(y+1)%r];h.push(d.x,d.y,d.z,O.x,O.y,O.z,M.x,M.y,M.z),f.push(m.r,m.g,m.b,...(y%2?[p,z]:[z,p]).flatMap(b=>[b.r,b.g,b.b]))}let g=new lt;g.setAttribute("position",new Re(h,3)),g.setAttribute("color",new Re(f,3)),g.computeVertexNormals(),n.push([g])}return Jr(n)}function Bp(i,e,t,n,s,r){let o=[],a=[],c=[],l=[],u=Tt(s),h=Tt(r),f=new dn,d=new dn,_=new dn,x=new dn,m=new dn(0,1,0);for(let[z,g,y,M]of e)for(let O=0;O<t;O++){let b=i()*2-1,N=i()*6.283,v=Math.sqrt(1-b*b),w=.72+i()*.3;_.set(v*Math.cos(N),b,v*Math.sin(N)),x.set(z,g,y).addScaledVector(_,M*w),f.crossVectors(m,_).normalize().applyAxisAngle(_,i()*6.3),d.crossVectors(_,f),_.y+=.35,_.normalize();let E=n*(.75+i()*.5),q=je(.5+(x.y-g)/M*.45+(i()-.5)*.3,0,1);for(let[j,F]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(x.x+(f.x*j+d.x*F)*E,x.y+(f.y*j+d.y*F)*E,x.z+(f.z*j+d.z*F)*E),a.push(_.x,_.y,_.z),c.push(j/2+.5,F/2+.5),l.push(Ye(u.r,h.r,q),Ye(u.g,h.g,q),Ye(u.b,h.b,q))}let p=new lt;for(let[z,g,y]of[["position",o,3],["normal",a,3],["uv",c,2],["color",l,3]])p.setAttribute(z,new Re(g,y));return p}var iO=()=>fi(128,128,i=>{let e=_n(8);for(let t=0;t<120;t++){let n=e()*6.3,s=Math.sqrt(e())*50,r=150+e()*105|0;i.save(),i.translate(64+Math.cos(n)*s,64+Math.sin(n)*s),i.rotate(e()*6.3),i.fillStyle=`rgb(${r},${r},${r*.92|0})`,i.beginPath(),i.ellipse(0,0,8.5,3.6,0,0,7),i.fill(),i.restore()}}),sO=i=>Jr([[ir(.12,.27,4.2,6),5521452,on(0,2.1,0)],[ir(.05,.1,2,4),5521452,on(.6,3.3,.2,.2,0,-.7)],[ir(.05,.1,2,4),5521452,on(-.6,3.4,-.2,-.2,0,.7)]]);function rO(i){let e=_n(i),t=[],n=0,s=0;for(let r=0;r<7;r++){let o=n+.05+r*.035;t.push([ir(.15-r*.01,.19-r*.011,1.15,6),r%2?8414538:7164988,on((n+o)/2,s+.52,0,0,0,-Math.atan2(o-n,1.05))]),n=o,s+=1.05}for(let r=0;r<11;r++){let o=r/11*6.283+e()*.3,a=2.9+e()*.7,c=.5+e()*.5,l=[],u=[],h=6,f=Tt(3099934),d=Tt(9085511),_=null;for(let m=0;m<=h;m++){let p=m/h,z=a*p,g=c*z*.75-z*z*.31,y=.42*Math.sin(Math.min(1,p*1.25+.12)*3)*(1-p*.55)+.02,M=Math.cos(o),O=Math.sin(o),b=[new dn(n+M*z-O*y,s+g-.16*y*2,O*z+M*y),new dn(n+M*z,s+g+.1,O*z),new dn(n+M*z+O*y,s+g-.16*y*2,O*z-M*y)];if(_)for(let[N,v]of[[0,1],[1,2]]){for(let w of[_[N],_[v],b[v],_[N],b[v],b[N]])l.push(w.x,w.y,w.z);for(let w=0;w<6;w++){let E=f.clone().lerp(d,p*.8+(v-1)*.15);u.push(E.r,E.g,E.b)}}_=b}let x=new lt;x.setAttribute("position",new Re(l,3)),x.setAttribute("color",new Re(u,3)),x.computeVertexNormals(),t.push([x])}return Jr(t)}var oO=()=>Jr([[new Xi(.24,2.6,3,9),6257987,on(0,1.5,0)],[new Xi(.15,.8,3,8),5797184,on(.62,1.95,0)],[new Xi(.14,.35,3,8),5797184,on(.4,1.5,0,0,0,1.5)],[new Xi(.14,.6,3,8),6718281,on(-.55,1.6,.1)],[new Xi(.13,.28,3,8),5797184,on(-.33,1.28,.05,0,0,1.5)]]);function aO(i,e){let t=_n(5),n=[],s=[],r=Tt(i),o=Tt(e);for(let c=0;c<9;c++){let l=t()*6.3,u=t()*.22,h=Math.cos(l)*u,f=Math.sin(l)*u,d=.045,_=.35+t()*.4,x=.25*t(),m=t()*6.3;n.push(h-d*Math.cos(m),0,f-d*Math.sin(m),h+d*Math.cos(m),0,f+d*Math.sin(m),h+Math.cos(l)*x,_,f+Math.sin(l)*x),s.push(r.r,r.g,r.b,r.r,r.g,r.b,o.r,o.g,o.b)}let a=new lt;return a.setAttribute("position",new Re(n,3)),a.setAttribute("color",new Re(s,3)),a.setAttribute("normal",new Re(n.map((c,l)=>l%3===1?1:0),3)),a}function fi(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Uo(s);return r.colorSpace=Nt,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Mn),r}var cO=()=>fi(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffff88"),e.addColorStop(1,"#ffffff00"),i.fillStyle=e,i.fillRect(0,0,64,64)}),lO=(i,e,t,n=512,s=128,r="900 italic 84px Display")=>fi(n,s,o=>{o.fillStyle=e,o.fillRect(0,0,n,s),o.fillStyle=t,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,n/2,s/2+4,n-40)});function $p(i,e,t,n){let s=Zp[e.def.env],r=new Ft,o=_n(e.id.length*977+e.N),a=[],c=tO(i,s.sky),l=T=>(a.push(T),T),u=l(Dp(t,s)),h=l(Dp(t,s,!0)),f=l(nO(t,s)),d=l(new Et({vertexColors:!0,roughness:.9,side:hn,envMapIntensity:.5})),_=l(new Et({color:12172994,metalness:.65,roughness:.42,envMapIntensity:1.1,side:hn})),x=l(new Et({vertexColors:!0,roughness:.6,metalness:.1})),m=0,p=[];for(let T=0;T<e.N;T+=14)p.push([e.X[T],e.Z[T],e.Y[T]]);let z=(T,U)=>{let oe=0,Z=0;for(let[Y,le,C]of p){let D=(Y-T)**2+(le-U)**2+300,X=1/(D*D);oe+=C*X,Z+=X}return oe/Z};function g(T,U,oe){let Z=oe.i,Y=oe.d,le=oe.a>0?1:-1,C=e.Y[Z]-je(oe.a,-11,11)*e.B[Z];if(Y<10.6)return C-.3;if(s.flat)return C-.04;let D=En(10.6,13,Y),X=(Hi(T*.0105+37,U*.0105+5)-.5)*2.4+s.bias,se=En(34,120,Y),V=se>0?Ye(C,z(T,U),se):C;if(s.sea){if(le>0){let nt=En(15,62,Y);return Ye(C,-9+Hi(T*.05,U*.05)*3,nt)-.3+D*.3+Hi(T*.11,U*.11)*2.2*En(15,24,Y)*(1-nt)}X=Math.max(X,.3)}let I=Math.abs(Hi(T*.021+4,U*.021)-.5)*2,ie=Qp(T*.017,U*.017,4),fe=Math.max(0,X),Se=Math.max(0,-X-.1),ve=fe*s.wall*En(12.2,12.2+s.wallW,Y)*(.45+.8*ie+.35*I)+fe*s.wall*.9*En(12.2+s.wallW*.8,90,Y)*ie,tt=fe*En(13,17,Y);if(ve+=tt*((Hi(T*.13+7,U*.13)-.5)*6+(Hi(T*.33,U*.33)-.5)*2.4),s.strata){let nt=ve/s.strata,De=Math.floor(nt),wt=nt-De;ve=Ye(ve,(De+En(.55,.95,wt))*s.strata,.72*Math.min(1,tt*1.6))}return ve-=Se*s.drop*En(14,64,Y)*(.7+.5*ie),ve+=s.hills*(Qp(T*.0048+9,U*.0048,5)-.36)*En(20,170,Y)*1.5,ve+=(Hi(T*.16,U*.16)-.5)*1.1*En(12,20,Y)*(s.snow?.5:1),ve=Ye(C-.3,V+ve-.05,D),s.sea?Ye(ve,-9,En(120,230,Y)):ve}let y=1e9,M=-1e9,O=1e9,b=-1e9;for(let T=0;T<e.N;T++)y=Math.min(y,e.X[T]),M=Math.max(M,e.X[T]),O=Math.min(O,e.Z[T]),b=Math.max(b,e.Z[T]);let N=s.flat?190:290,v=s.flat?18:11,w=Math.ceil((M-y+2*N)/v)+1,E=Math.ceil((b-O+2*N)/v)+1,q=y-N,j=O-N,F=new Float32Array(w*E).fill(1e9),H=new Int32Array(w*E).fill(-1),te=Math.ceil(N/v);for(let T=0;T<e.N;T+=4){let U=Math.round((e.X[T]-q)/v),oe=Math.round((e.Z[T]-j)/v);for(let Z=Math.max(0,oe-te);Z<=Math.min(E-1,oe+te);Z++){let Y=(j+Z*v-e.Z[T])**2;for(let le=Math.max(0,U-te),C=Z*w+le;le<=Math.min(w-1,U+te);le++,C++){let D=q+le*v-e.X[T],X=D*D+Y;X<F[C]&&(F[C]=X,H[C]=T)}}}let ae=new Float32Array(w*E),B={};for(let T=0;T<E;T++)for(let U=0;U<w;U++){let oe=T*w+U,Z=H[oe];if(Z<0||F[oe]>N*N){H[oe]=-1;continue}let Y=q+U*v,le=j+T*v,C=F[oe];for(let D=-3;D<=3;D++){let X=e.closed?(Z+D+e.N)%e.N:je(Z+D,0,e.N-1),se=(e.X[X]-Y)**2+(e.Z[X]-le)**2;se<C&&(C=se,H[oe]=X)}Z=H[oe],B.i=Z,B.d=Math.sqrt(C),B.a=(Y-e.X[Z])*Math.cos(e.H[Z])-(le-e.Z[Z])*Math.sin(e.H[Z]),ae[oe]=g(Y,le,B)-(B.d<16?3.2:Ye(2.6,0,En(22,34,B.d)))}let me=(T,U)=>{let oe=(Y,le)=>(Y=je(Y,0,w-1),le=je(le,0,E-1),H[le*w+Y]<0?ae[U*w+T]:ae[le*w+Y]);return new dn(oe(T-1,U)-oe(T+1,U),2*v,oe(T,U-1)-oe(T,U+1)).normalize()},Oe=(T,U)=>{let oe=(T-q)/v,Z=(U-j)/v,Y=Math.floor(oe),le=Math.floor(Z);if(le<0||Y<0||le>E-2||Y>w-2)return null;let C=le*w+Y;if(H[C]<0||H[C+1]<0||H[C+w]<0||H[C+w+1]<0)return null;let D=oe-Y,X=Z-le;return D+X<1?ae[C]+(ae[C+1]-ae[C])*D+(ae[C+w]-ae[C])*X:ae[C+w+1]+(ae[C+w]-ae[C+w+1])*(1-D)+(ae[C+1]-ae[C+w+1])*(1-X)},Ge=24;for(let T=0;T<E-1;T+=Ge)for(let U=0;U<w-1;U+=Ge){let oe=[],Z=[],Y=[],le=Math.min(Ge,w-1-U),C=Math.min(Ge,E-1-T);for(let se=0;se<=C;se++)for(let V=0;V<=le;V++){let I=(T+se)*w+U+V;oe.push(q+(U+V)*v,ae[I],j+(T+se)*v);let ie=H[I]<0?{x:0,y:1,z:0}:me(U+V,T+se);if(Z.push(ie.x,ie.y,ie.z),V<le&&se<C&&H[I]>=0&&H[I+1]>=0&&H[I+w]>=0&&H[I+w+1]>=0){let fe=se*(le+1)+V;Y.push(fe,fe+le+1,fe+1,fe+1,fe+le+1,fe+le+2)}}if(!Y.length)continue;let D=new lt;D.setAttribute("position",new Re(oe,3)),D.setAttribute("normal",new Re(Z,3)),D.setIndex(Y);let X=new $e(D,u);X.receiveShadow=!0,r.add(X)}if(s.sea){let T=fi(256,256,(oe,Z,Y)=>{let le=oe.createImageData(Z,Y),C=(D,X)=>{let se=0;for(let V=1;V<7;V++)se+=Math.sin((D*[1,2,3,-2,5,-4][V-1]+X*[2,-1,3,4,-3,5][V-1])/Z*6.2832+V*1.9)/V**.7;return se};for(let D=0;D<Y;D++)for(let X=0;X<Z;X++){let se=C(X-1,D)-C(X+1,D),V=C(X,D-1)-C(X,D+1),I=(D*Z+X)*4;le.data[I]=128+se*190,le.data[I+1]=128+V*190,le.data[I+2]=235,le.data[I+3]=255}oe.putImageData(le,0,0)},!0);T.colorSpace=li,T.repeat.set(330,330);let U=new $e(new un(9e3,9e3),l(new Et({color:879238,roughness:.16,metalness:0,normalMap:T,normalScale:new qe(.32,.32),envMapIntensity:1.1})));U.rotation.x=-Math.PI/2,U.position.set((y+M)/2,m,(O+b)/2),r.add(U),r.userData.water=T}let Be=60,pt=[],zt=[];function ct(T,U,oe,Z,Y,le,C){let D=[],X=[],se=[],V=[],I=[],ie=Z.length,fe={};for(let tt=U;tt<=oe;tt++){let nt=e.closed?tt%e.N:Math.min(tt,e.N-1);for(let De=0;De<ie;De++){e.point(nt*e.ds+1e-4,Z[De],fe);let wt=le?le(fe,Z[De],nt,De):fe.y;if(D.push(fe.x,wt,fe.z),se.push((Z[De]+10)/7.3,tt*e.ds/7.3),V.push(Z[De],tt*e.ds,e.K[nt]),tt>U&&De){let Wt=(tt-U)*ie+De;I.push(Wt-ie-1,Wt-ie,Wt,Wt-ie-1,Wt,Wt-1)}}}let Se=new lt;Se.setAttribute("position",new Re(D,3)),Se.setAttribute("uv",new Re(se,2)),C&&Se.setAttribute("rd",new Re(V,3)),Se.setIndex(I),Se.computeVertexNormals();let ve=new $e(Se,Y);return ve.receiveShadow=!0,T.add(ve),ve}let re=[[0,.4],[.07,.46],[.07,.53],[0,.59],[0,.63],[.07,.69],[.07,.76],[0,.82]],ce=[[0,0],[-.34,.02],[-.26,.3],[-.1,.86],[.1,.86],[.16,0]];function ze(T,U,oe,Z,Y,le,C){let D=[],X=[],se=[],V=le.length,I={};for(let Se=U;Se<=oe;Se++){let ve=e.closed?Se%e.N:Math.min(Se,e.N-1),tt=ve*e.ds+1e-4;for(let nt=0;nt<V;nt++){if(e.point(tt,Z*(Y-le[nt][0]*(le===ce?-1:1)),I),D.push(I.x,I.y+le[nt][1],I.z),le===ce){let De=Math.floor(Se/3)%2;se.push(...nt>1&&nt<5&&De?[.62,.05,.05]:nt>1&&nt<5?[.78,.78,.8]:[.3,.3,.33])}if(Se>U&&nt){let De=(Se-U)*V+nt;Z>0?X.push(De-V-1,De-V,De,De-V-1,De,De-1):X.push(De-V-1,De,De-V,De-V-1,De-1,De)}}}let ie=new lt;ie.setAttribute("position",new Re(D,3)),se.length&&ie.setAttribute("color",new Re(se,3)),ie.setIndex(X),ie.computeVertexNormals();let fe=new $e(ie,C);fe.castShadow=!!n.shadows,fe.receiveShadow=!0,T.add(fe)}let Xe=l(new Et({map:l(iO()),alphaTest:.42,vertexColors:!0,side:hn,roughness:.85,envMapIntensity:.5})),xe={post:[Jr([[Xn(.1,.86,.14),9146516,on(0,.34,0)],[Xn(.07,.16,.05),16774096,on(0,.9,0)],[Xn(.075,.07,.055),16747039,on(0,.9,0)]]),x]},Ve=s.props,kt=T=>[0,1,2].map(T);Ve.pine&&kt(T=>xe["pine"+T]=[Jp(0,T+3),d]),Ve.pineS&&kt(T=>xe["pineS"+T]=[Jp(1,T+3),d]),Ve.leaf&&kt(T=>{let U=_n(T+40);xe["leaf"+T]=[sO(),d],xe["leafC"+T]=[Bp(U,[[0,5,0,1.75],[1.25+U()*.4,4,.5,1.25],[-1.2,4.2,-.6,1.2],[.2,3.9,-1.2,1.1]],30,.62,1914130,[8824890,7839804,10135612][T]),Xe]}),Ve.palm&&kt(T=>xe["palm"+T]=[rO(T+2),d]),Ve.cactus&&kt(T=>xe["cactus"+T]=[oO(),d]),Ve.rock&&kt(T=>{let U=new Io(1,1),oe=U.attributes.position,Z=new dn;for(let Y=0;Y<oe.count;Y++)Z.fromBufferAttribute(oe,Y),Z.multiplyScalar(.55+.95*Hi(Z.x*1.7+T*9.3+Z.y*1.3,Z.z*1.7+T*4.1)),oe.setXYZ(Y,Z.x*1.15,Z.y*.85,Z.z);U.computeVertexNormals(),xe["rock"+T]=[U,h]}),Ve.bush&&kt(T=>xe["bush"+T]=[Bp(_n(T+9),[[0,.3,0,.5],[.45,.22,.2,.36]],15,.26,s.sea?2898456:6179882,s.sea?9083472:12756840),Xe]),Ve.tuft&&kt(T=>xe["tuft"+T]=[aO(s.sea?7234104:4151842,s.sea?13809779:10466634),d]);let W=l(new Ut({color:s.night?Tt(16767392).multiplyScalar(5):16118504}));Ve.lamp&&(xe.lamp=[Jr([[ir(.07,.12,7.6,6),4870232,on(0,3.8,0)],[Xn(2.5,.09,.12),4870232,on(-1.2,7.55,0,0,0,-.05)],[Xn(.8,.12,.3),3817286,on(-2.4,7.6,0)]]),x],xe.lampH=[Xn(.7,.05,.24).translate(-2.4,7.51,0),W]);let Ot=l(new Ut({map:l(fi(128,128,T=>{let U=T.createRadialGradient(64,64,0,64,64,63);for(let oe=0;oe<=10;oe++)U.addColorStop(oe/10,`rgba(255,255,255,${(Math.cos(oe/10*Math.PI)*.5+.5)**1.6})`);T.fillStyle=U,T.fillRect(0,0,128,128)})),color:Tt(16764826).multiplyScalar(s.flat?.26:.3),blending:Jn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Ve.lamp&&s.night&&(xe.pool=[new un(19,20).rotateX(-Math.PI/2),Ot]);let Fe=[1,-1].map(T=>l(new Et({map:l(fi(128,128,U=>{U.fillStyle="#f5b700",U.fillRect(0,0,128,128),U.translate(64,64),U.scale(T,1),U.lineWidth=28,U.strokeStyle="#15181b",U.beginPath(),U.moveTo(-32,-70),U.lineTo(28,0),U.lineTo(-32,70),U.stroke()})),roughness:.5,emissive:16777215,emissiveIntensity:s.night?.5:.08})));Fe.forEach(T=>{T.emissiveMap=T.map}),xe.chevR=[Xn(1.3,1.3,.06).translate(0,1.65,0),Fe[0]],xe.chevL=[Xn(1.3,1.3,.06).translate(0,1.65,0),Fe[1]];let Ie=s.flat&&[0,1,2].map(T=>l(fi(128,256,(U,oe,Z)=>{U.fillStyle="#000",U.fillRect(0,0,oe,Z);let Y=_n(T+4);for(let le=0;le<16;le++)for(let C=0;C<8;C++)Y()<.42&&(U.fillStyle=[["#ffd59a","#ffc06a","#fff1d6"],["#9fd4ff","#d6ecff","#6fb7ff"],["#ffd0f0","#ffb36b","#a5e7ff"]][T][Math.floor(Y()*3)],U.globalAlpha=.35+Y()*.65,U.fillRect(C*16+3,le*16+4,10,8),U.globalAlpha=1)},!0))),Ce=Ie&&Ie.map(T=>l(new Et({color:1712176,roughness:.35,metalness:.4,emissive:16777215,emissiveMap:T,emissiveIntensity:1.5}))),St=[16723320,1692671,16756768,9067519,3014576],Ne=s.flat&&St.map(T=>l(new Ut({color:Tt(T).multiplyScalar(3.2)}))),Qe=s.flat&&[10827820,2973583,3963472,12159533,7106936].map(T=>l(new Et({color:T,roughness:.7}))),Rt=["APEX RUSH","PIPKIN MOTORS","NITRO HOUR","TIDELINE GT","RIDGE RADIO"].map((T,U)=>l(new Et({map:l(lO(T,["#d8321c","#f5b700","#15181b","#0f5a46","#fffdf2"][U],["#fffdf2","#15181b","#f5b700","#fffdf2","#15181b"][U])),roughness:.6,emissive:16777215,emissiveIntensity:s.night?.75:0})));Rt.forEach(T=>T.emissiveMap=T.map);let bt=[],G=new Ze,S=n.props,K=Math.ceil((e.N-(e.closed?0:1))/Be);for(let T=0;T<K;T++){let U=new Ft,oe=new Ft,Z=T*Be,Y=Math.min(Z+Be,e.closed?e.N:e.N-1),le={},C={};U.add(oe),r.add(U);{let X=e.at((Z+Be/2)*e.ds);pt.push([oe,X.x,X.z])}let D=(X,se,V,I,ie,fe=1,Se=0,ve=0)=>(le[X]||(le[X]=[])).push(on(se,V,I,Se,ie,ve,fe).clone());ct(U,Z,Y,[-10.02,-9.3,-5,0,5,9.3,10.02],f,null,1);for(let X of[-1,1]){let se=[9.98,11,12.3,13.4,14.6,16,17.6,19.5,22,25,28.5,33].map(V=>V*X);X<0&&se.reverse(),ct(U,Z,Y,se,u,(V,I,ie,fe)=>{let Se=Math.abs(I);if(Se<11.5)return e.Y[ie]-I*e.B[ie]-(Se<10?.02:.03);let ve=e.near(V.x,V.z,1);return ve?ve.d<Se-4?g(V.x,V.z,ve)-3:g(V.x,V.z,{i:ie,d:Se,a:I})-(Se>30?1.6:0):V.y-4}),s.concrete?ze(U,Z,Y,X,9.95,ce,x):ze(U,Z,Y,X,9.86,re,_)}for(let X=Z;X<Y;X++){let se=X*e.ds;if(!s.concrete&&X%2===0)for(let I of[-1,1])e.point(se,I*9.98,C),D("post",C.x,C.y,C.z,C.h);let V=e.K[X%e.N];if(X%9===0&&Math.abs(V)>.0052){let I=-Math.sign(V);e.point(se,I*11.3,C),D(V>0?"chevR":"chevL",C.x,C.y-.1,C.z,C.h)}if(Ve.lamp&&X%Math.round(17/Ve.lamp)===0){let I=X/Math.round(17/Ve.lamp)%2?1:-1;e.point(se,I*11.2,C);let ie=C.h+(I<0?Math.PI:0);D("lamp",C.x,C.y-.1,C.z,ie),D("lampH",C.x,C.y-.1,C.z,ie),s.night&&(e.point(se,I*8.4,C),bt.push(C.x,C.y+7.4,C.z),e.point(se,I*6,C),D("pool",C.x,C.y+.05,C.z,C.h,1,0,0))}}for(let[X,se]of Object.entries(Ve)){if(["lamp","building","box"].includes(X))continue;let V=X==="tuft"||X==="bush";for(let I=0;I<se*2*S;I++){let ie=(Z+o()*(Y-Z))*e.ds,fe=o()<.5?-1:1,Se=fe*(V?11.6+o()*o()*26:14+o()**1.5*(X==="rock"?60:110));e.point(ie,Se,C);let ve=e.near(C.x,C.z,3);if(!ve||ve.d<(V?11.4:13.5))continue;let tt=g(C.x,C.z,ve);if(ve.d>33&&(tt=Oe(C.x,C.z),tt===null))continue;let nt=g(C.x+1.2,C.z,ve),De=g(C.x,C.z+1.2,ve),wt=Math.hypot(nt-tt,De-tt)/1.2;if(wt>(X==="rock"?.55:X.startsWith("pine")?1.1:.75)||s.sea&&tt<2)continue;let Wt=V?.7+o()*.9:X==="rock"?.5+o()*o()*3.4:X==="palm"?.8+o()*.5:.75+o()*.75,lo=Math.floor(o()*3),uo=o()*6.3,Cs=tt-(X==="rock"?(.3+wt*.7)*Wt:.12);D(X+lo,C.x,Cs,C.z,uo,Wt),X==="leaf"&&D("leafC"+lo,C.x,Cs,C.z,uo,Wt)}}if(Ve.building)for(let X of[-1,1])for(let se=Z;se<Y;se+=10+Math.floor(o()*5)){let V=X*(25+o()*9),I=13+o()*9,ie=16+o()**2*72+(o()<.1?40:0),fe=12+o()*10;e.point(se*e.ds,V+X*I*.3,C);let Se=e.near(C.x,C.z,3);if(!Se||Se.d<11.5+Math.hypot(I,fe)/2)continue;if(o()<.22){let De=Qe[Math.floor(o()*5)];for(let wt=0;wt<5;wt++){let Wt=new $e(new yi(6,2.5,2.4),Qe[Math.floor(o()*5)]);Wt.position.set(C.x+Math.cos(C.h)*0,C.y+1.25+2.5*(wt%3),C.z+(wt>2?2.6:0)),Wt.rotation.y=C.h+1.57,U.add(Wt)}continue}let ve=new yi(I,ie,fe),tt=ve.attributes.uv;for(let De=0;De<tt.count;De++){let wt=Math.floor(De/4),Wt=wt<2?fe:I;wt===2||wt===3?tt.setXY(De,.01,.01):tt.setXY(De,tt.getX(De)*Math.round(Wt/3.2)/8,tt.getY(De)*Math.round(ie/3.4)/16)}let nt=new $e(ve,Ce[Math.floor(o()*3)]);if(nt.position.set(C.x,C.y+ie/2-.2,C.z),nt.rotation.y=C.h,U.add(nt),o()<.55){let De=Ne[Math.floor(o()*5)],wt=o()<.5,Wt=new $e(wt?Xn(.35,ie*.7,.35):Xn(.3,.45,fe*.92),De);Wt.position.set(-X*(I/2+.1),wt?0:ie*(.05+o()*.35)-ie*.15,wt?fe/2*(o()<.5?1:-1):0),nt.add(Wt)}}if(T%3===1){let X=o()<.5?-1:1,se=(Z+20)*e.ds;e.point(se,X*15.5,C);let V=e.near(C.x,C.z,2);if(V&&V.d>14){let I=Math.max(g(C.x,C.z,V),C.y-1),ie=new $e(Xn(9,2.6,.18),[_,_,_,_,Rt[Math.floor(T/3)%5],Rt[Math.floor(T/3+2)%5]]);ie.position.set(C.x,I+3.6,C.z),ie.rotation.y=C.h+X*-.32,ie.castShadow=!!n.shadows,U.add(ie);for(let fe of[-3.4,3.4]){let Se=new $e(ir(.085,.085,4.4),_);Se.position.set(fe,-3.4,0),ie.add(Se)}}}for(let[X,se]of Object.entries(le)){let[V,I]=xe[X],ie=new js(V,I,se.length);se.forEach((fe,Se)=>ie.setMatrixAt(Se,fe)),ie.computeBoundingSphere(),ie.castShadow=!!n.shadows&&!/tuft|pool|lampH|post/.test(X),ie.receiveShadow=!/pool|lampH/.test(X),X==="pool"&&(ie.renderOrder=1),(/post|lampH|pool|chev/.test(X)?U:oe).add(ie)}}if(bt.length){let T=new lt;T.setAttribute("position",new Re(bt,3));let U=new wi(T,l(new ms({map:l(cO()),size:6.5,color:Tt(16763276).multiplyScalar(.75),blending:Jn,transparent:!0,depthWrite:!1})));U.frustumCulled=!1,r.add(U)}function ne(T,U,oe,Z,Y){let le=e.point(T,0),C=new Ft;C.position.set(le.x,le.y,le.z),C.rotation.y=le.h;let D=l(fi(1024,128,(V,I,ie)=>{if(V.fillStyle=oe,V.fillRect(0,0,I,ie),Y)for(let fe=0;fe<I/32;fe++)for(let Se=0;Se<4;Se++)fe>7&&fe<24||(V.fillStyle=(fe+Se)%2?"#fffdf2":"#15181b",V.fillRect(fe*32,Se*32,32,32));V.fillStyle=Z,V.font="900 italic 104px Display",V.textAlign="center",V.textBaseline="middle",V.fillText(U,I/2,ie/2+6)})),X=l(new Et({map:D,roughness:.6,emissive:16777215,emissiveMap:D,emissiveIntensity:s.night?.8:.05})),se=new $e(Xn(23,2.5,.5),[_,_,_,_,X,X]);se.position.y=6.9,C.add(se);for(let V of[-11.1,11.1])for(let I of[-.5,.5]){let ie=new $e(Xn(.28,8.2,.28),_);ie.position.set(V,4.05,I),C.add(ie)}if(C.traverse(V=>{V.castShadow=!!n.shadows}),r.add(C),Y){let V=l(fi(512,64,(ie,fe,Se)=>{for(let ve=0;ve<32;ve++)for(let tt=0;tt<4;tt++)ie.fillStyle=(ve+tt)%2?"#f4f2ea":"#17191b",ie.fillRect(ve*16,tt*16,16,16)})),I=ue(T,V);r.add(I)}}function ue(T,U){let oe=new un(18.4,2.4).rotateX(-Math.PI/2),Z=e.at(T),Y=new $e(oe,l(new Et({map:U,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2})));return Y.position.set(Z.x,Z.y+.02,Z.z),Y.rotation.set(Math.atan(Z.g),Z.h,-Z.b,"YXZ"),Y}e.closed?ne(2,e.name||"APEX RUSH","#15181b","#f5b700",!0):(ne(e.start+4,"START","#0f5a46","#fffdf2"),ne(e.start+e.total,"FINISH","#15181b","#fffdf2",!0));let $=new Zs(s.sun[0],s.sun[1]),Te=new Ko(...s.hemi);if(r.add($,$.target,Te),n.shadows){$.castShadow=!0,$.shadow.mapSize.set(n.shadows,n.shadows);let T=$.shadow.camera;T.left=T.bottom=-58,T.right=T.top=58,T.near=10,T.far=420,$.shadow.bias=-6e-4,$.shadow.normalBias=.12}let de=l(new Ut({map:c.rt.texture,side:rn,fog:!1,depthWrite:!1})),ke=new $e(new Po(1e3,48,32),de);de.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 dr;`).replace("#include <begin_vertex>",`#include <begin_vertex>
dr=position;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 dr;`).replace("#include <map_fragment>","{vec3 d=normalize(dr);vec2 k=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);diffuseColor.rgb=textureGrad(map,k,vec2(0.),vec2(0.)).rgb;}")},ke.renderOrder=-10,ke.frustumCulled=!1,r.add(ke);let be=c.sun.clone();return be.y<.22&&(be.y=.26),be.normalize(),{root:r,e:s,envMap:c.env.texture,sun:$,hemi:Te,height:g,dir:be,update(T,U,oe,Z){for(let[Y,le,C]of pt)Y.visible=(le-U.position.x)**2+(C-U.position.z)**2<n.far*n.far;ke.position.copy(U.position),$.target.position.copy(oe),$.position.copy(oe).addScaledVector(be,180),r.userData.water&&r.userData.water.offset.set(Z*.012,Z*.007)},dispose(){var T,U,oe;r.traverse(Z=>{var Y;(Y=Z.geometry)==null||Y.dispose(),Z.isInstancedMesh&&Z.dispose()});for(let Z of a)(T=Z.map)!=null&&T.isCanvasTexture&&Z.map.dispose(),Z.dispose();c.rt.dispose(),c.env.dispose(),(oe=(U=$.shadow)==null?void 0:U.map)==null||oe.dispose()}}}function Ah(i,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===na){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ml=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Qi.extractUrlBase(e);o=Qi.resolveURL(l,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Lr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===sg){try{o[rt.KHR_BINARY_GLTF]=new sf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new Ih;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new rf(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new of;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new af;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function uO(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vh=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new We(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],sn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yo(u),l.distance=h;break;case"spot":l=new Ys(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ih=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(a,a)}return Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},$h=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ef=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},tf=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},nf=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let _ of h){let x=new Ze,m=new A,p=new zn,z=new A(1,1,1),g=new js(_.geometry,_.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&z.fromBufferAttribute(c.SCALE,y),g.setMatrixAt(y,x.compose(m,p,z));for(let y in c)if(y==="_COLOR_0"){let M=c[y];g.instanceColor=new gs(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,c[y]);Gt.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),d.push(g)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},sg="glTF",ha=12,eg={JSON:1313821514,BIN:5130562},sf=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ha,r=new DataView(e,ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===eg.JSON){let l=new Uint8Array(e,ha+o,a);this.content=n.decode(l)}else if(c===eg.BIN){let l=ha+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=lf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=lf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Br[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let _ in d.attributes){let x=d.attributes[_],m=c[_];m!==void 0&&(x.normalized=m)}h(d)},a,l,sn,f)})})}},of=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},af=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},zl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,_=e*l,x=_-l,m=-2*d+3*f,p=d-f,z=1-m,g=p-f+h;for(let y=0;y!==a;y++){let M=o[x+y+a],O=o[x+y+c]*u,b=o[_+y+a],N=o[_+y]*u;r[y]=z*M+g*O+m*b+p*N}return r}},hO=new zn,cf=class extends zl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return hO.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tg={9728:nn,9729:Yt,9984:Ec,9985:Vr,9986:Js,9987:In},ng={33071:mi,33648:zr,10497:Mn},Uh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fO={CUBICSPLINE:void 0,LINEAR:Rs,STEP:Ls},Lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dO(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pO(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function gO(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mO(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rh(t.attributes):e=i.indices+":"+Rh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Rh(i.targets[n]);return e}function Rh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _O(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yO=new Ze,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uO,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Zi(this.options.manager):this.textureLoader=new Zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return sr(r,a,s),Ci(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Uh[s.type],a=Br[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Mt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Uh[s.type],l=Br[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),z="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,g=t.cache.get(z);g||(x=new l(a,p*d,s.count*d/u),g=new Gr(x,d/u),t.cache.add(z,g)),m=new Tr(g,c,f%d/u,_)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Mt(x,c,_);if(s.sparse!==void 0){let p=Uh.SCALAR,z=Br[s.sparse.indices.componentType],g=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,M=new z(o[1],g,s.sparse.count*p),O=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,N=M.length;b<N;b++){let v=M[b];if(m.setX(v,O[b*c]),c>=2&&m.setY(v,O[b*c+1]),c>=3&&m.setZ(v,O[b*c+2]),c>=4&&m.setW(v,O[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=tg[f.magFilter]||Yt,u.minFilter=tg[f.minFilter]||In,u.wrapS=ng[f.wrapS]||Mn,u.wrapT=ng[f.wrapT]||Mn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(x){let m=new Zt(x);m.needsUpdate=!0,f(m)}),t.load(Qi.resolveURL(h,r.path),_,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ci(h,o),h.userData.mimeType=o.mimeType||_O(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ms,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ar,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],sn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Nt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=hn);let u=r.alphaMode||Lh.OPAQUE;if(u===Lh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Lh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ut){let h=r.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&o!==Ut&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&sr(s,h,r),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ig(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=mO(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ig(new lt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?dO(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,_=u.length;d<_;d++){let x=u[d],m=o[d],p,z=l[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Wo(x,z):new $e(x,z),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Ah(p.geometry,na):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Ah(p.geometry,Xr));else if(m.mode===Hn.LINES)p=new Ks(x,z);else if(m.mode===Hn.LINE_STRIP)p=new Xs(x,z);else if(m.mode===Hn.LINE_LOOP)p=new Ao(x,z);else if(m.mode===Hn.POINTS)p=new wi(x,z);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&gO(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),m.extensions&&sr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&sr(s,h[0],r),h[0];let f=new Ft;r.extensions&&sr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt($u.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],_=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,z=s.parameters!==void 0?s.parameters[_.output]:_.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",z)),l.push(_),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],_=h[2],x=h[3],m=h[4],p=[];for(let g=0,y=f.length;g<y;g++){let M=f[g],O=d[g],b=_[g],N=x[g],v=m[g];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,O,b,N,v);if(w)for(let E=0;E<w.length;E++)p.push(w[E])}let z=new Xo(r,void 0,p);return Ci(z,s),z})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,yO)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Wr:l.length>1?u=new Ft:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ci(u,r),r.extensions&&sr(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ft;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&sr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof bn||f instanceof Zt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ws[r.path]===ws.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ws[r.path]){case ws.weights:l=xi;break;case ws.rotation:l=vi;break;case ws.translation:case ws.scale:l=Oi;break;default:switch(n.itemSize){case 1:l=xi;break;case 2:case 3:default:l=Oi;break}break}let u=s.interpolation!==void 0?fO[s.interpolation]:Rs,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let _=new l(c[f]+"."+ws[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof vi?cf:zl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wO(i,e,t){let n=e.attributes,s=new Ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){let u=uf(Br[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,c=new A;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){let x=uf(Br[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ig(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=lf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ci(i,e),wO(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?pO(i,e.targets,t):i})}var rg="./a/apex-hi-KZAYDHTR.gz";var og="./a/apex-lo-DBJSGS5X.gz";var ag="./a/apex-sh-DAK2ST4L.png";var cg="./a/pipkin-hi-XXV7J7MF.gz";var lg="./a/pipkin-lo-MVLXQK3N.gz";var ug="./a/pipkin-sh-O35DQV6C.png";var hg="./a/bulwark-hi-IECUI2CQ.gz";var fg="./a/bulwark-lo-Y5H4CWB7.gz";var dg="./a/bulwark-sh-IEF45P4N.png";var pg="./a/tideline-hi-TDK7PDCS.gz";var gg="./a/tideline-lo-AURKHDYG.gz";var mg="./a/tideline-sh-GTECZ7KG.png";var _g="./a/nyx-hi-TFROKVCR.gz";var yg="./a/nyx-lo-2PM6W3AN.gz";var wg="./a/nyx-sh-IRTRDQUM.png";var xg="./a/road-WCXRCND5.webp";var vg="./a/roadN-DPJIWLCE.webp";var Og="./a/soil-IV5B7G3C.webp";var Sg="./a/rock-JS5LNG6O.webp";var fa={road:xg,roadN:vg,soil:Og,rock:Sg},kl={apex:{hi:rg,lo:og,sh:ag,meta:{length:4.551,width:1.989,height:1.161,wheelRadiusF:.35,wheelRadiusR:.362,exhausts:[[.105,.455,2.21],[-.105,.455,2.21]],plate:[0,.6,2.182,.38,.1],plateTilt:0,shadow:[2.9,5.5],headlights:[[.63,.59,-1.93],[-.63,.59,-1.93]]}},pipkin:{hi:cg,lo:lg,sh:ug,meta:{length:3.75,width:1.771,height:1.451,wheelRadiusF:.318,wheelRadiusR:.318,exhausts:[[.4,.285,1.872],[-.4,.285,1.872]],plate:[0,.65,1.778,.44,.1],plateTilt:0,shadow:[2.7,4.7],headlights:[[.57,.66,-1.7],[-.57,.66,-1.7]]}},bulwark:{hi:hg,lo:fg,sh:dg,meta:{length:4.825,width:2.068,height:1.3,wheelRadiusF:.358,wheelRadiusR:.378,exhausts:[[.58,.285,2.3],[-.58,.285,2.3]],plate:[0,.768,2.242,.42,.105],plateTilt:0,shadow:[3,5.8],headlights:[[.68,.62,-2.22],[-.68,.62,-2.22]]}},tideline:{hi:pg,lo:gg,sh:mg,meta:{length:4.776,width:1.928,height:1.235,wheelRadiusF:.362,wheelRadiusR:.368,exhausts:[[.45,.335,2.262],[.6,.335,2.211],[-.45,.335,2.262],[-.6,.335,2.211]],plate:[0,.565,2.36,.44,.1],plateTilt:0,shadow:[2.85,5.75],headlights:[[.63,.575,-1.98],[-.63,.575,-1.98]]}},nyx:{hi:_g,lo:yg,sh:wg,meta:{length:5.012,width:2.027,height:1.165,wheelRadiusF:.342,wheelRadiusR:.358,exhausts:[[.078,.645,2.375],[-.078,.645,2.375]],plate:[0,.4,2.352,.4,.09],plateTilt:0,shadow:[3,5.9],headlights:[[.72,.5,-2.1],[-.72,.5,-2.1]]}}};var Jt=[{id:"apex",name:"Apex 01",note:"Balanced mid-engine coupe",price:0,top:78,acc:15,grip:25,nitro:3.2},{id:"pipkin",name:"Pipkin",note:"Small, light, sticks in every corner",price:2500,top:75,acc:16.5,grip:28.6,nitro:3},{id:"bulwark",name:"Bulwark",note:"Huge punch, needs a firm hand",price:6e3,top:82,acc:19,grip:24,nitro:3},{id:"tideline",name:"Tideline GT",note:"Built for long fast bends",price:14e3,top:87,acc:17,grip:26.5,nitro:3.8},{id:"nyx",name:"Nyx 9",note:"The fastest thing on the mountain",price:3e4,top:94,acc:20.5,grip:29,nitro:4.3}],$i=[["Azure",485080],["Signal red",13638162],["Chevron yellow",15902976],["Pearl",15328989],["Graphite",2303790],["Pine",875068],["Violet",5906368],["Copper",11685916]],bg=[["engine","Engine"],["tyres","Tyres"],["nitro","Nitro"]],ff=(i,e)=>Math.round((500+i.price*.07)*(e+1)/50)*50,df=(i,e={})=>({top:i.top*(1+.02*(e.engine||0)),acc:i.acc*(1+.055*(e.engine||0)),grip:i.grip*(1+.04*(e.tyres||0)),nitro:i.nitro*(1+.13*(e.nitro||0))}),VO=new Ml,Mg={};async function IO(i){let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);let t=await e.arrayBuffer(),n=new Uint8Array(t,0,2);return n[0]===31&&n[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),(await VO.parseAsync(t,"")).scene}function bl(i,e){let t=i+(e?"-lo":"");return Mg[t]||(Mg[t]=IO(kl[i][e?"lo":"hi"]))}var zg={},PO=i=>zg[i]||(zg[i]=Object.assign(new Zi().load(kl[i].sh),{colorSpace:Nt})),Hr=i=>new Et({vertexColors:!0,...i});P=i=>new en({vertexColors:!0,...i});var kg;function jO(i){return kg??={glass:new en({color:921878,metalness:.35,roughness:.07,clearcoat:1,envMapIntensity:1.5,vertexColors:!0}),plastic:P({color:1118481,roughness:.66,specularIntensity:.25}),carbon:P({color:1645084,roughness:.42,specularIntensity:.45}),tire:Hr({color:1315860,roughness:.86}),rim:Hr({color:11382446,roughness:.26,metalness:.85,envMapIntensity:1.6}),chrome:Hr({color:12961221,roughness:.16,metalness:1,envMapIntensity:1.6}),brake:Hr({color:7895160,roughness:.4,metalness:.8}),caliper:Hr({color:15105570,roughness:.45}),accent:Hr({color:15855590,roughness:.3,metalness:.1}),lights_white:new Et({color:15267071,emissive:13624319,emissiveIntensity:1,roughness:.2})},{...kg,body:new en({color:i,metalness:.34,roughness:.27,clearcoat:.9,clearcoatRoughness:.07,envMapIntensity:1.15,vertexColors:!0}),lights_red:new Et({color:9045520,emissive:16711698,emissiveIntensity:.5,roughness:.2})}}var XO=new Vo(.055,1,10,1,!0).translate(0,.5,0).rotateX(Math.PI/2);async function da(i,e,t,n){let s=kl[i].meta,r=await bl(i,t<2),o=new Ft,a=r.clone(!0),c=jO(e),l=[];a.traverse(_=>{if(/^wheel_/.test(_.name)&&(_.rotation.order="YXZ",_.userData.front=_.name[6]==="f",_.userData.r=_.userData.front?s.wheelRadiusF:s.wheelRadiusR,l.push(_)),_.isMesh){let x=_.name.replace(/_(fl|fr|rl|rr)(_\d+)?$/,"").replace(/_\d+$/,"");_.material=c[x]||c.plastic,_.castShadow=!!n}});let u=new Ft;u.add(a),o.add(u);let h=new $e(new un(...s.shadow),new Ut({map:PO(i),transparent:!0,blending:Jo,premultipliedAlpha:!0,toneMapped:!1,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));h.rotation.x=-Math.PI/2,h.position.y=.035,h.renderOrder=2,o.add(h);let f=new Ut({color:new We(.35,1.5,4),blending:Jn,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!0}),d=s.exhausts.map(_=>{let x=new $e(XO,f);return x.position.set(..._),x.visible=!1,o.add(x),x});return o.rotation.order="YXZ",o.userData={id:i,meta:s,wheels:l,tilt:u,mats:c,flames:d,spin:0,sh:h},o}function pf(i){var e;i&&(i.userData.mats.body.dispose(),i.userData.mats.lights_red.dispose(),i.userData.sh.material.dispose(),(e=i.userData.flames[0])==null||e.material.dispose(),i.removeFromParent())}function gf(i,e,t,n,s,r,o,a,c={}){let l=i.userData,u=e.point(e.start+t,n,c);i.position.set(u.x,u.y+.01,u.z),i.rotation.set(Math.atan(u.g),u.h-s-r,-u.b),l.spin-=o.v*a/.355;for(let h of l.wheels)h.rotation.x=l.spin%6.28318,h.rotation.y=h.userData.front?-o.st*.32+r*.8:0;l.roll=(l.roll||0)+(o.st*-.02*Math.min(1,o.v/40)-r*.05-(l.roll||0))*Math.min(1,a*8),l.dive=(l.dive||0)+((o.brake?-.022:o.boost?.016:o.thr?.007:0)*Math.min(1,o.v/12)-(l.dive||0))*Math.min(1,a*6),l.tilt.rotation.z=-l.roll,l.tilt.rotation.x=l.dive,l.mats.lights_red.emissiveIntensity=o.brake?2.2:.55;for(let h of l.flames)h.visible=!!o.boost,o.boost&&h.scale.set(1,1,.55+Math.random()*.55);return u}var Cl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KO=new Vn(-1,1,1,-1,0,1),mf=class extends lt{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},FO=new mf,Nl=class{constructor(e){this._mesh=new $e(FO,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KO)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var El={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Cg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var $r=class i extends Cl{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,o,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new $t(r,o,{type:Nn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new $t(r,o,{type:Nn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Cg;this.highPassUniforms=ia.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new qe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ia.clone(El.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:El.vertexShader,fragmentShader:El.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};$r.BlurDirectionX=new qe(1,0);$r.BlurDirectionY=new qe(0,1);function Ng(i=420){let e=new lt,t=new Float32Array(i*3),n=new Float32Array(i*4),s=new Float32Array(i),r=[],o=0;e.setAttribute("position",new Mt(t,3)),e.setAttribute("col",new Mt(n,4)),e.setAttribute("siz",new Mt(s,1));let a=new Lt({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float siz;varying vec4 c;varying float k;uniform float h;void main(){c=col;k=siz;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(abs(siz)*h/-p.z,h*.5);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=k>.18?smoothstep(1.,.1,r):smoothstep(1.,.5,r);if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb,a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),c=new wi(e,a);c.frustumCulled=!1,c.renderOrder=5;for(let l=0;l<i;l++)r.push({t:0});return c.userData={mat:a,smoke(l,u,h,f,d,_,x=1,m=.16){let p=r[o];o=(o+1)%i,Object.assign(p,{t:1,life:.9+Math.random()*.6,x:l,y:u,z:h,vx:f+(Math.random()-.5)*1.6,vy:.7+Math.random()*.8,vz:d+(Math.random()-.5)*1.6,s:.5*x,g:2.9*x,a:m,c:_,f:0})},spark(l,u,h,f,d,_){let x=r[o];o=(o+1)%i,Object.assign(x,{t:1,life:.35+Math.random()*.4,x:l,y:u,z:h,vx:f,vy:d,vz:_,s:.07,g:-.06,a:1,c:-1,f:14})},step(l){for(let u=0;u<i;u++){let h=r[u];if(h.t<=0){s[u]=0,n[u*4+3]=0;continue}h.t-=l/h.life,h.vy-=h.f*l,h.x+=h.vx*l,h.y+=h.vy*l,h.z+=h.vz*l;let f=Math.max(h.t,0);t[u*3]=h.x,t[u*3+1]=h.y,t[u*3+2]=h.z,s[u]=Math.max(.02,h.s+h.g*(1-f)),h.c<0?(n[u*4]=6,n[u*4+1]=2.6*f+.6,n[u*4+2]=.7*f):n[u*4]=n[u*4+1]=n[u*4+2]=h.c,n[u*4+3]=h.a*(h.c<0?1:f)}e.attributes.position.needsUpdate=e.attributes.col.needsUpdate=e.attributes.siz.needsUpdate=!0}},c}function Eg(i=360){let e=new Float32Array(i*12),t=new Float32Array(i*4),n=[];for(let l=0;l<i;l++){let u=l*4;n.push(u,u+1,u+2,u+1,u+3,u+2)}let s=new lt;s.setAttribute("position",new Mt(e,3)),s.setAttribute("al",new Mt(t,1)),s.setIndex(n);let r=new Lt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}"}),o=new $e(s,r);o.frustumCulled=!1;let a=0,c=[null,null];return o.userData.add=(l,u,h,f)=>{let d=c[l];if(c[l]=f>0?[u,h,f]:null,!d||f<=0)return;let _=a;a=(a+1)%i,e.set([d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,u.x,u.y,u.z,h.x,h.y,h.z],_*12),t.set([d[2],d[2],f,f],_*4),s.attributes.position.needsUpdate=s.attributes.al.needsUpdate=!0},o.userData.clear=()=>{t.fill(0),s.attributes.al.needsUpdate=!0,c[0]=c[1]=null},o}function Gg(i,e){let t=new lt,n=[],s=[],r=i==="rain";for(let c=0;c<e;c++){let l=Math.random()*40,u=Math.random()*22,h=Math.random()*40;r?(n.push(l,u,h,l,u,h),s.push(0,1)):(n.push(l,u,h),s.push(Math.random()))}t.setAttribute("position",new Re(n,3)),t.setAttribute("e",new Re(s,1));let o=new Lt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},cam:{value:new A},vel:{value:new A},h:{value:700}},vertexShader:`attribute float e;uniform float t,h;uniform vec3 cam,vel;varying float a;void main(){vec3 fall=vec3(${r?"1.5,-24.,.5":".8*sin(t*.7+e*30.),-2.6,.6*cos(t*.5+e*20.)"});vec3 q=position+fall*${r?"t":"vec3(1.,t,1.)"};vec3 o=cam-vec3(20.,9.,20.);q=mod(q-o,vec3(40.,22.,40.))+o;${r?"q+=e*(fall-vel)*.022;":""}vec4 v=viewMatrix*vec4(q,1.);a=clamp(1.-length(v.xyz)/22.,0.,1.)*smoothstep(.6,2.5,-v.z);${r?"":"gl_PointSize=clamp(h*.055/-v.z,1.,9.);"}gl_Position=projectionMatrix*v;}`,fragmentShader:`varying float a;void main(){${r?"gl_FragColor=vec4(.62,.72,.82,a*.34);":"float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,1.,1.,a*smoothstep(1.,.3,r)*.95);"}}`}),a=r?new Ks(t,o):new wi(t,o);return a.frustumCulled=!1,a.renderOrder=6,a}function Tg(i){let e=new $t(4,4,{type:Nn,samples:4}),t=new $r(new qe(4,4),.5,.5,1),n=new Vn(-1,1,1,-1,0,1),s=new Lt({depthTest:!1,depthWrite:!1,uniforms:{f:{value:e.texture},blur:{value:0},vig:{value:.24},hit:{value:0},warp:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D f;uniform float blur,vig,hit,warp;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec2 v=u-vec2(.5,.56);float e=smoothstep(.13,.58,length(v*vec2(1.25,1.)));vec3 s=vec3(0.);float j=h(gl_FragCoord.xy);if(blur*e<.0006)s=texture2D(f,u).rgb;else{for(int i=0;i<10;i++)s+=texture2D(f,u-v*e*blur*(float(i)+j)/10.).rgb;s*=.1;}
   float d=length((u-.5)*vec2(1.1,1.));s*=1.-vig*smoothstep(.35,.85,d);s=mix(s,vec3(.9,.12,.06),hit*smoothstep(.34,.8,d)*.5);s+=vec3(.02,.09,.16)*warp*smoothstep(.4,.9,d);gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}),r=new $e(new un(2,2),s);return r.frustumCulled=!1,{u:s.uniforms,bloom:t,msaa(o){e.samples!==o&&(e.samples=o,e.dispose())},size(o,a){e.setSize(o,a),t.setSize(o>>1,a>>1)},render(o,a,c){i.setRenderTarget(e),i.render(o,a),c&&t.render(i,null,e,0,!1),i.setRenderTarget(null),i.render(r,n)}}}var Ae,Ni,pa,ql,Al,ts,Wl,ga={sound:!0,music:!0},YO=null,eo=0,es=0,di=(i,e,t=.05)=>i.setTargetAtTime(e,Ae.currentTime,t);function _f(){if(!window.AudioContext)return;if(Ae){Ae.state==="suspended"&&Ae.resume();return}Ae=new AudioContext,Ni=Ae.createGain();let i=Ae.createDynamicsCompressor();Ni.connect(i).connect(Ae.destination),Ni.gain.value=.9,Wl=Ae.createBuffer(1,Ae.sampleRate*2,Ae.sampleRate);let e=Wl.getChannelData(0);for(let c=0;c<e.length;c++)e[c]=Math.random()*2-1;let t=(c,l,u)=>{let h=Ae.createBufferSource(),f=Ae.createBiquadFilter(),d=Ae.createGain();return h.buffer=Wl,h.loop=!0,f.type=c,f.frequency.value=l,f.Q.value=u,d.gain.value=0,h.connect(f).connect(d).connect(Ni),h.start(),{b:f,g:d}};ql=t("bandpass",950,3.5),Al=t("lowpass",420,.4);let n=Ae.createGain(),s=Ae.createBiquadFilter(),r=Ae.createWaveShaper(),o=new Float32Array(512);for(let c=0;c<512;c++){let l=c/256-1;o[c]=Math.tanh(l*2.6)}r.curve=o,s.type="lowpass",s.frequency.value=600,s.Q.value=1.1,n.gain.value=0;let a=Ae.createGain();a.gain.value=.42,a.connect(r).connect(s).connect(n).connect(Ni),pa={out:n,lp:s,o:[["sawtooth",1,.5],["sawtooth",.5,.55],["square",1.5,.16],["triangle",.25,.5]].map(([c,l,u])=>{let h=Ae.createOscillator(),f=Ae.createGain();return h.type=c,f.gain.value=u,h.connect(f).connect(a),h.start(),[h,l]})},ts=Ae.createGain(),ts.gain.value=0,ts.connect(Ni),es=Ae.currentTime+.1,YO=setInterval(ZO,60),Wg()}function Wg(){Ae&&(di(Ni.gain,ga.sound?.9:0),di(ts.gain,ga.music?.17:0,.3))}function Ul(i){Object.assign(ga,i),Wg()}function qg(){Ae&&(di(pa.out.gain,0),di(ql.g.gain,0),di(Al.g.gain,0))}var ma=i=>{Ae&&(i?Ae.suspend():Ae.resume())},Gl=1,Tl=0;function Ag(i,e,t){let n=i.v/e,s=[0,.16,.31,.47,.64,.82,1.3],r=1;for(;r<6&&n>s[r];)r++;if(r!==Gl&&(Tl=.14,Gl=r),Tl=Math.max(0,Tl-t),!Ae)return Gl;let o=s[r-1],a=s[r],c=Math.min(1,(n-o)/(a-o)),l=(r===1?.22:.48)+c*(r===1?.78:.52),u=46+l*150+(i.boost?12:0);for(let[h,f]of pa.o)h.frequency.setTargetAtTime(u*f,Ae.currentTime,.03);return di(pa.lp.frequency,380+l*(i.thr?2600:900)+(i.boost?1400:0)),di(pa.out.gain,(i.thr?.2:.1)*(Tl>0?.35:1),.03),di(ql.g.gain,i.drift?.16:Math.min(.14,(i.slide||0)*.7)+(i.brake&&i.v>12?.05:0)),di(ql.b.frequency,820+i.v*6),di(Al.g.gain,Math.min(.24,i.v*i.v*4e-5)+(i.boost?.16:0)),di(Al.b.frequency,300+i.v*9+(i.boost?900:0)),Gl}function Kn(i,e,t,n="sine",s=.4,r=Ae.currentTime,o=Ni){let a=Ae.createOscillator(),c=Ae.createGain();a.type=n,a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(e,r+t),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(c).connect(o),a.start(r),a.stop(r+t+.02)}function to(i,e,t,n=Ae.currentTime,s=Ni,r="bandpass"){let o=Ae.createBufferSource(),a=Ae.createBiquadFilter(),c=Ae.createGain();o.buffer=Wl,a.type=r,a.frequency.value=i,c.gain.setValueAtTime(t,n),c.gain.exponentialRampToValueAtTime(8e-4,n+e),o.connect(a).connect(c).connect(s),o.start(n,Math.random()),o.stop(n+e+.02)}var tn={count:()=>Ae&&Kn(440,438,.22,"square",.16),go:()=>Ae&&(Kn(880,876,.6,"square",.18),Kn(1320,1316,.6,"square",.08)),rail:i=>Ae&&(to(1600,.3,.25+.5*i),Kn(150,45,.25,"triangle",.5*i+.1)),bump:i=>Ae&&(Kn(130,40,.22,"triangle",.3+.5*i),to(700,.14,.3*i)),pass:()=>Ae&&to(600,.35,.2),drift:()=>Ae&&Kn(660,990,.16,"triangle",.18),click:()=>Ae&&Kn(520,700,.06,"triangle",.14),buy:()=>Ae&&[523,659,784].forEach((i,e)=>Kn(i,i,.25,"triangle",.2,Ae.currentTime+e*.08)),no:()=>Ae&&Kn(170,120,.18,"square",.12),win:()=>Ae&&[523,659,784,1047].forEach((i,e)=>Kn(i,i,.5,"triangle",.22,Ae.currentTime+e*.13)),thunder:()=>Ae&&to(120,2.6,.9,Ae.currentTime+.25,Ni,"lowpass")};function ZO(){if(!Ae||!ga.music||!ga.sound){es=Ae?Ae.currentTime+.1:0;return}let i=60/118/4,e=[[55,[220,261.6,329.6]],[43.65,[174.6,220,261.6]],[65.4,[196,261.6,329.6]],[49,[196,246.9,293.7]]];for(;es<Ae.currentTime+.25;){let t=Math.floor(eo/16)%4,n=eo%16,[s,r]=e[t],o=Math.floor(eo/128)%4;n%4===0&&Kn(140,42,.16,"sine",1,es,ts),n%8===4&&to(1900,.14,.5,es,ts),n%2===0&&o>0&&to(8e3,.035,.22,es,ts,"highpass"),(n%2===0||n===15)&&Kn(s*(n%8===6?2:1),s*(n%8===6?2:1),.17,"sawtooth",.36,es,ts),o!==2&&n%2===1&&Kn(r[(eo>>1)%3]*(o===3?2:1),r[(eo>>1)%3]*(o===3?2:1),.22,"triangle",.3,es,ts),es+=i,eo++}}var Ug="apexRush2",QO=()=>({coins:0,car:"apex",own:["apex"],paint:{},up:{},stars:{},best:{},track:0,tier:0,sound:!0,music:!0,quality:"auto",seen:!1}),ge=(()=>{let i=QO();try{Object.assign(i,JSON.parse(localStorage.getItem(Ug)||"{}"))}catch{}return i})(),Fn=()=>{try{localStorage.setItem(Ug,JSON.stringify(ge))}catch{}},yf=()=>Object.values(ge.stars).reduce((i,e)=>i+e,0),Ll=i=>ge.up[i]||(ge.up[i]={engine:0,tyres:0,nitro:0});var pe=i=>document.getElementById(i),Oa=matchMedia("(pointer:coarse)").matches,ka=A,Dl=i=>Math.floor(i/60)+":"+(i%60).toFixed(2).padStart(5,"0"),xs=i=>i.toLocaleString("en-US"),cr=i=>i+(["","st","nd","rd"][i]||"th"),Fg=["Rookie","Pro","Legend"],bf={low:{shadows:0,props:.4,post:Oa?0:1,bloom:0,pr:Oa?1.5:1,msaa:2,far:480,bump:0,detail:1,rival:1,fall:900},medium:{shadows:1024,props:.7,post:1,bloom:0,pr:1.25,msaa:2,far:640,bump:0,detail:2,rival:1,fall:1800},high:{shadows:2048,props:1,post:1,bloom:1,pr:1.6,msaa:4,far:900,bump:1,detail:2,rival:2,fall:3200}},Yg=()=>ge.quality==="auto"?ge.auto||(Oa?"low":"high"):ge.quality,vs=Yg(),dt=bf[vs],ar=1,On=new gl({canvas:pe("view"),antialias:!1,powerPreference:"high-performance"});On.toneMapping=Cc;On.shadowMap.type=Do;var Bt=new To,ft=new Xt(50,1,.15,2200),wn=Tg(On),ba=Ng(),Jl=Eg();Bt.add(ba,Jl);var Ei=new $e(new un(6.4,7.6).rotateX(-Math.PI/2),new Ut({map:fi(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffff70"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,64,64)}),color:2784255,blending:Jn,transparent:!0,depthWrite:!1,fog:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-8}));Ei.renderOrder=3;Bt.add(Ei);var Os=new Ys(16773328,0,95,.44,.65,1.15);Bt.add(Os,Os.target);var Kl=mn.map(i=>{let e=qp(i);return e.name=i.name,e}),Sf,Je,Pt,pi,yt,bs=[],ee,it="load",no=0,io=0,os=0,Ss=0,Pl=50,ya=0,xa=0,zs=0,ao=null,Wi=0,Lg="",Sa="",Rl=0,va=0,wf=new ka,Rg=new ka,Kt=null,vn=!1,an={},Yn={},Ms=(i,e)=>{pe("bar").style.width=i*100+"%",e&&(pe("loadT").textContent=e)},Fl=()=>new Promise(i=>{requestAnimationFrame(()=>setTimeout(i,0)),setTimeout(i,250)});async function DO(){let i=new Zi,e=(a,c)=>i.loadAsync(a).then(l=>(l.wrapS=l.wrapT=Mn,l.anisotropy=8,c&&(l.colorSpace=Nt),l));await Promise.all([document.fonts.load("900 italic 40px Display"),document.fonts.load("600 20px Text"),document.fonts.load("900 italic 40px Logo")]),Ms(.15);let[t,n,s,r]=await Promise.all([e(fa.road,1),e(fa.roadN),e(fa.soil,1),e(fa.rock,1)]);Sf={road:t,roadN:n,soil:s,rock:r},Ms(.45),await bl(ge.car,dt.detail<2),Ms(.7),Ul({sound:ge.sound,music:ge.music}),co(),await Ma(ge.track),Ms(1),xn("home"),pe("load").classList.add("off");let o=new URLSearchParams(location.search).get("room");o&&kh()&&Dg(o),requestAnimationFrame(a=>{os=a,em(a)}),setTimeout(()=>Jt.reduce((a,c)=>a.then(()=>bl(c.id,dt.detail<2)).then(Fl),Promise.resolve()),900)}async function Ma(i,e){if(Je===Kl[i]&&!e)return;vn=!0;let t=!Je;t||(pe("load").classList.add("thin"),pe("load").classList.remove("off"),Ms(.3,mn[i].name),await Fl()),ss(),Pt&&(Bt.remove(Pt.root),Pt.dispose()),Je=Kl[i],On.shadowMap.enabled=!!dt.shadows,Sf.bump=dt.bump,Pt=$p(On,Je,Sf,{shadows:dt.shadows,props:dt.props,far:dt.far}),Bt.add(Pt.root);let n=Pt.e;Bt.environment=Pt.envMap,Bt.environmentIntensity=n.envI,Bt.fog=new Go(n.fog[0],n.fog[1]),On.toneMappingExposure=n.exp,wn.bloom.strength=n.night?.6:.2,wn.bloom.radius=.6,wn.bloom.threshold=n.night?1:2.4,pi&&(Bt.remove(pi),pi.geometry.dispose(),pi.material.dispose(),pi=null),n.fall&&(pi=Gg(n.fall,n.fall==="rain"?dt.fall:dt.fall*1.3|0),Bt.add(pi)),Os.intensity=n.night?60*n.night:0,Os.visible=!!n.night,Jl.userData.clear(),Ms(.8),await Ca(),ks(),Yl(-.71,6.9,1.16,.72,38,.14),Cf(),vn=!1,t||pe("load").classList.add("off")}function Cf(){let i=[];Bt.traverse(t=>{(t.isMesh||t.isPoints||t.isLine)&&(i.push([t,t.frustumCulled,t.visible]),t.frustumCulled=!1,t.visible=!0)}),Bt.updateMatrixWorld(),Pt.update(0,ft,yt.position,no);let e=On.shadowMap.enabled?[1]:[0];for(let t of e)dt.post?wn.render(Bt,ft,dt.bloom):On.render(Bt,ft);for(let[t,n,s]of i)t.frustumCulled=n,t.visible=s;On.getContext().finish()}async function Ca(i=ge.car){let e=i+(ge.paint[i]??Jt.findIndex(n=>n.id===i))+dt.detail+!!dt.shadows;if(e===Lg&&yt)return;let t=await da(i,$i[ge.paint[i]??Jt.findIndex(n=>n.id===i)][1],dt.detail,dt.shadows);pf(yt),yt=t,Lg=e,Bt.add(yt)}var JO={v:0,st:-.35,brake:!1,boost:!1,thr:0};function ks(){yt&&(gf(yt,Je,28,2.6,0,0,JO,0),yt.visible=!0)}function ss(){bs.forEach(pf),bs=[],ee=null,pe("tags").textContent=""}var Bl=["Mara","Oskar","Juno","Teo","Ilse","Ravi","Kit","Noor","Bruno","Wren"],Zg=i=>ge.paint[i]??Jt.findIndex(e=>e.id===i);function Qg(){pe("tags").innerHTML=ee.cars.slice(1).map(()=>"<span hidden></span>").join(""),Jl.userData.clear(),io=0,ya=ee.player.a,Pl=50,Wi=0,Sa="",zs=0,Yn.left=Yn.right=Yn.brake=Yn.drift=Yn.nitro=!1;for(let i in an)an[i]=!1;aS(),document.body.classList.toggle("net",!!ee.duel),document.body.classList.toggle("guest",ee.duel==="guest")}async function jl(){if(ee!=null&&ee.duel)return;_f();let i=Jt.find(u=>u.id===ge.car),e=ge.tier;await Ma(ge.track),await Ca(),ss(),vn=!0;let t=_n(Date.now()),n=Jt.map(u=>u.id).sort(()=>t()-.5),s=Zg(i.id),r=$i.filter((u,h)=>h!==s).map(u=>u[1]).sort(()=>t()-.5),o=[...Bl].sort(()=>t()-.5),a=Oh[e],c=[0,1,2,3,4].map(u=>Dr({...a},{name:o[u],id:n[u%n.length]}));bs=await Promise.all(c.map((u,h)=>da(u.id,r[h],dt.rival,dt.shadows))),bs.forEach(u=>{Bt.add(u),u.position.copy(yt.position)}),Cf();let l=Dr(df(i,Ll(i.id)),{name:"You",id:i.id});ee=Sh(Je,l,c,{skill:a.skill,seed:Date.now()&65535}),ee.tier=e,ee.driftPay=0,Qg(),vn=!1,os=performance.now(),xn("race")}var qi={track:0,tier:0},ei="",Ti=null,Vg=0,Ig=0,Nf=()=>({car:Jt.findIndex(i=>i.id===ge.car),paint:Zg(ge.car)}),rr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Dg(i){if(i=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5),i.length<5){ei="The code has 5 letters and digits",xn("lobby");return}ei="Looking for the race\u2026",qh(i,Nf()),xn("lobby")}function Pg(){if(!_e.host||!_e.peer||!_e.free||vn)return;let i=_n(Date.now()),e=a=>[...Array(a).keys()].sort(()=>i()-.5),t=e(Jt.length),n=[Nf().paint,_e.peer.paint],s=e($i.length).filter(a=>!n.includes(a)),r=e(Bl.length),o={k:"start",r:++_e.round,...qi,seed:Date.now()&65535,bots:[0,1,2,3].map(a=>[t[a],s[a],r[a]])};jn(o),Jg(o)}async function Jg(i){var t,n;for(;vn;)await Fl();if(!_e.peer)return;vn=!0,_e.round=i.r,_e.free=!1,ma(!1),pe("settings").hidden=!0,pe("load").classList.add("thin"),pe("load").classList.remove("off"),Ms(.2,mn[i.track].name);let e={go:null,ready:0};Ti=e;try{await Ma(i.track),vn=!0,pe("load").classList.remove("off"),await Ca(),ss();let s=Oh[i.tier],r=Jt[(t=_e.peer)==null?void 0:t.car]||Jt[0],o=$i[(n=_e.peer)==null?void 0:n.paint]||$i[1],a=Dr({...vh[i.tier]},{name:"Friend",id:r.id}),c=i.bots.map(h=>Dr({...s},{name:Bl[h[2]],id:Jt[h[0]].id})),l=Dr({...vh[i.tier]},{name:"You",id:ge.car});bs=await Promise.all([da(a.id,o[1],dt.rival,dt.shadows),...i.bots.map((h,f)=>da(c[f].id,$i[h[1]][1],dt.rival,dt.shadows))]),bs.forEach(h=>{Bt.add(h),h.position.copy(yt.position)}),Cf(),ee=Sh(Je,l,[a,...c],{skill:s.skill,seed:i.seed,duel:_e.host?"host":"guest"}),Object.assign(ee,{tier:i.tier,track:i.track,driftPay:0,round:i.r}),Qg(),Ms(.9,"Waiting for your friend"),_e.host?(e.ready++,Bg()):jn({k:"ready",r:i.r});let u=performance.now();for(;e.go===null&&_e.peer&&performance.now()-u<45e3;)await Fl();if(e.go===null)throw new Error(_e.peer?"Your friend could not open the race":"Your friend left");os=performance.now(),ee.t=(os-e.go)/1e3,vn=!1,pe("load").classList.add("off"),xn("race")}catch(s){ei=s.message,vn=!1,ee=null,ss(),pe("load").classList.add("off"),_e.free=!0,ks(),xn("lobby")}Ti===e&&(Ti=null)}function Bg(){if(Ti&&Ti.ready>1){let i=performance.now()+3500+_e.rtt/2;jn({k:"go",r:_e.round,at:i}),Ti.go=i}}function BO(){let i=performance.now();i-Vg<48||!_e.peer||(Vg=i,jn({k:"s",r:ee.round,t:+ee.t.toFixed(3),c:(ee.duel==="host"?[ee.player,...ee.cars.slice(2)]:[ee.player]).map(ee.pack)}))}function xf(i){ee!=null&&ee.duel&&!ee.alone&&(ee.alone=!0,ee.adopt(),(it==="race"||it==="paused")&&zf(i))}Vp({room(){ei="",it==="lobby"&&Gi()},ping(){it==="lobby"&&(pe("lPing").textContent=im())},peer(){ei="",_e.host&&jn({k:"pick",...qi}),tn.buy(),it==="lobby"&&Gi()},left(){xf("Your friend left"),ei="Your friend left",it==="lobby"&&Gi(),it==="result"&&ro()},fail(i){xf("Connection lost"),ei={none:"No race with this code. Check it with your friend",full:"This race already has two players",busy:"The race server is full. Try again in a few minutes",version:"You and your friend have different versions. Both reload the page",lost:"The connection was lost. Create the race again",idle:"Nobody joined for 20 minutes, so the race was closed"}[i]||"Could not reach the race server. Check your connection and try again",it==="lobby"&&Gi(),it==="result"&&ro()},msg(i){if(i.k==="s"){if(!(ee!=null&&ee.duel)||ee.alone||i.r!==ee.round||!Array.isArray(i.c))return;if(ee.report(ee.cars[1],i.t,i.c[0]),ee.duel==="guest")for(let e=1;e<5;e++)i.c[e]&&ee.report(ee.cars[e+1],i.t,i.c[e])}else if(i.k==="fin"&&i.r===_e.round){_e.free=!0;let e=(ee==null?void 0:ee.duel)&&ee.round===i.r&&ee.cars[1];e&&!e.fin&&i.t>0&&i.t<9999&&(e.fin=+i.t),it==="result"&&ro()}else if(i.k==="gone"&&i.r===_e.round)_e.free=!0,xf("Your friend went back to the lobby"),it==="lobby"&&Gi(),it==="result"&&ro();else if(i.k==="ready"&&_e.host&&i.r===_e.round&&Ti)Ti.ready++,Bg();else{if(_e.host)return;if(i.k==="pick"&&rr(i.track,mn.length)&&rr(i.tier,3))qi={track:i.track,tier:i.tier},it==="lobby"&&Gi();else if(i.k==="go"&&i.r===_e.round&&Ti&&Number.isFinite(i.at)){let e=performance.now()+(i.at-Pp());Ti.go=je(e,performance.now()-4e3,performance.now()+9e3)}else i.k==="start"&&rr(i.track,mn.length)&&rr(i.tier,3)&&Number.isInteger(i.r)&&Number.isInteger(i.seed)&&Array.isArray(i.bots)&&i.bots.length===4&&i.bots.every(e=>Array.isArray(e)&&rr(e[0],Jt.length)&&rr(e[1],$i.length)&&rr(e[2],Bl.length))&&(qi={track:i.track,tier:i.tier},Jg(i))}}});function HO(){ee!=null&&ee.duel&&!ee.alone&&jn({k:"gone",r:ee.round}),ss(),ks(),xn("lobby")}function Mf(){la(),ei="",ss(),ks(),xn("home")}setInterval(()=>{if(!document.hidden||vn||!(ee!=null&&ee.duel)||ee.alone)return;let i=performance.now(),e=(i-os)/1e3;os=i,tm(e),Wi&&it!=="result"&&(Wi+=e,Wi>1.9&&rm())},200);function $O(i){let e=ee.player;if(ee.duel&&i.type==="finish"){Wi=.01,jn({k:"fin",t:e.fin,r:ee.round}),so("Finish"),tn.win();return}if(i.type==="rail")tn.rail(i.x),Ss=Math.max(Ss,.25+i.x*.8),va=Math.max(va,i.x*.8),$g(18);else if(i.type==="bump")tn.bump(i.x),Ss=Math.max(Ss,.15+i.x*.5);else if(i.type==="pass")tn.pass(),ee.driftPay+=25,zf("Overtake +25");else if(i.type==="driftEnd"){let t=Math.min(200,Math.round(i.x*40/5)*5);ee.driftPay+=t,tn.drift(),zf("Drift +"+t)}else i.type==="finish"&&eS(e)}var Hg=i=>Math.round([1e3,700,500,300,200,120][i-1]*(1+ee.tier*.8)*(1+(ee.track??ge.track)*.12)/10)*10;function eS(i){let e=Je.def,t=i.rank,n=Math.max(0,4-t),s=e.id+ee.tier,r=ge.stars[s]||0,o=ge.best[s],a=i.fin,c=Hg(t),l=Math.max(0,n-r)*200*(1+ee.tier);Kt={rank:t,st:n,time:a,record:!o||a<o,rows:[[cr(t)+" place",c],...ee.driftPay?[["Drifts and overtakes",ee.driftPay]]:[],...l?[["New stars",l]]:[]]},Kt.total=Kt.rows.reduce((u,h)=>u+h[1],0),ge.coins+=Kt.total,ge.stars[s]=Math.max(r,n),Kt.record&&(ge.best[s]=a),Fn(),Wi=.01,t===1?tn.win():tn.drift(),so(t===1?"Victory":cr(t))}var tS=()=>{var s;let i=(s=navigator.getGamepads)==null?void 0:s.call(navigator)[0],e=i&&Math.abs(i.axes[0])>.18?i.axes[0]:0,t=r=>{var o;return(o=i==null?void 0:i.buttons[r])==null?void 0:o.pressed},n=an.KeyS||an.ArrowDown||Yn.brake||t(6)||t(1);return{steer:je((an.KeyD||an.ArrowRight||Yn.right?1:0)-(an.KeyA||an.ArrowLeft||Yn.left?1:0)+e,-1,1),gas:!n&&(an.KeyW||an.ArrowUp||document.body.classList.contains("hasTouch")||t(7)||t(0))?1:0,brake:n?1:0,drift:an.Space||Yn.drift||t(2)||t(5),nitro:an.ShiftLeft||an.ShiftRight||Yn.nitro||t(3)||t(4)}};function $g(i){let e=ee.player,t=Math.sign(e.a)||1,n=Je.point(Je.start+e.prog+.6,t*9.7),s=-Math.sin(n.h),r=-Math.cos(n.h),o=Math.cos(n.h),a=-Math.sin(n.h);for(let c=0;c<i;c++){let l=e.v*(.45+Math.random()*.45),u=-t*Math.random()*4;ba.userData.spark(n.x+(Math.random()-.5)*2*s,n.y+.35+Math.random()*.4,n.z+(Math.random()-.5)*2*r,s*l+o*u,1+Math.random()*4,r*l+a*u)}}var _a=new ka,jg=new ka;function nS(i){let e=ee.player,t=e.drift||e.brake&&e.v>14||e.thr&&e.v<9&&ee.t>0;yt.updateMatrixWorld();for(let[n,s]of[[0,-.8],[1,.8]])if(_a.set(s-.14,.05,1.36).applyMatrix4(yt.matrixWorld),jg.set(s+.14,.05,1.36).applyMatrix4(yt.matrixWorld),Jl.userData.add(n,_a.clone(),jg.clone(),t&&!Pt.e.snow?.55:t?.25:0),t&&(e.drift||e.v<9)){let r=yt.rotation.y,o=Pt.e.snow?.95:Pt.e.night?.22:.72;ba.userData.smoke(_a.x,_a.y+.15,_a.z,-Math.sin(r)*e.v*.25,-Math.cos(r)*e.v*.25,o,e.drift?1.15:.7)}e.touch>.25&&e.v>8&&$g(Math.random()<i*70?2:0)}var $n={},is={},Tn=new ka;function iS(i){let e=innerWidth>innerHeight?i:0;e?ft.setViewOffset(innerWidth,innerHeight,-innerWidth*e,0,innerWidth,innerHeight):ft.clearViewOffset()}var or={a:.18,sway:.05,d:9.2,h:2.4,look:.75,f:40,off:.05};function sS(){let i=ee.cars.length,e=Kt.rank,t=e%2?-1:1,n=t*(or.a+Math.sin(zs)*or.sway);Yl(e>i/2?n:Math.PI-n,or.d,or.h,innerWidth>innerHeight?or.look:-1.8,or.f,or.off)}function Yl(i,e,t,n,s,r){let o=yt.position,a=yt.rotation.y+i;ft.position.set(o.x+Math.sin(a)*e,o.y+t,o.z+Math.cos(a)*e),ft.lookAt(o.x,o.y+n,o.z),ft.fov=innerWidth>innerHeight?s:s*1.55,iS(r),ft.updateProjectionMatrix()}function rS(i,e,t,n){ya=Ye(ya,t,1-Math.exp(-i*9));let s=51+n.v*.085+(n.boost?7:0);Pl=Ye(Pl,s,1-Math.exp(-i*4)),ft.clearViewOffset();let r=Je.start+e;if(xa===2)Je.point(r+.35,t,$n),ft.position.set($n.x,$n.y+1.12,$n.z),Je.point(r+16,t*.96+n.psi*9,is),ft.up.set(Math.sin($n.b)*Math.cos($n.h),1,0).normalize(),ft.lookAt(is.x,is.y+.55,is.z),yt.visible=!1;else{let a=(xa?8.4:6.15)+n.v*.011+(n.boost?.7:0);Je.point(r-a,ya*.95,$n),Je.point(r+14,ya*.9,is),ft.position.set($n.x,Math.max($n.y,yt.position.y-$n.g*a)+(xa?2.9:2.12),$n.z),ft.up.set(0,1,0),ft.lookAt(is.x,Ye(is.y,yt.position.y+$n.g*14,.4)-.15,is.z),ft.rotateZ(-n.st*.012*Math.min(1,n.v/40)),yt.visible=!0}Ss=Math.max(0,Ss-i*2.2);let o=Ss*Ss*.35+n.v*n.v*9e-7+(n.boost?.006:0);ft.position.x+=(Math.random()-.5)*o,ft.position.y+=(Math.random()-.5)*o,ft.fov=Pl*(innerWidth<innerHeight?1.35:1),ft.updateProjectionMatrix()}var oS=pe("gauge").getContext("2d"),ns=pe("map").getContext("2d"),wa,Xl,vf=0,Vl=(i,e)=>{let t=pe(i);t._v!==e&&(t._v=e,t.textContent=e)};function aS(){let i=1e9,e=-1e9,t=1e9,n=-1e9,s=Je.closed?Je.N:Math.ceil((Je.start+Je.total)/Je.ds)+3;for(let u=0;u<s;u++)i=Math.min(i,Je.X[u]),e=Math.max(e,Je.X[u]),t=Math.min(t,Je.Z[u]),n=Math.max(n,Je.Z[u]);let r=252/Math.max(e-i,n-t);Xl=(u,h)=>[150+(u-(i+e)/2)*r,150+(h-(t+n)/2)*r],wa=document.createElement("canvas"),wa.width=wa.height=300;let o=wa.getContext("2d");o.lineJoin=o.lineCap="round";for(let[u,h]of[[17,"#0c1013b0"],[7,"#fffdf2"]]){o.beginPath();for(let f=0;f<s;f+=3)o.lineTo(...Xl(Je.X[f],Je.Z[f]));Je.closed&&o.closePath(),o.lineWidth=u,o.strokeStyle=h,o.stroke()}let a=Je.at(Je.closed?0:Je.start+Je.total);o.fillStyle="#d8321c";let[c,l]=Xl(a.x,a.z);o.fillRect(c-7,l-7,14,14)}function so(i){if(i===Sa)return;Sa=i;let e=pe("msg");e.textContent=i,e.classList.remove("pop"),i&&(e.offsetWidth,e.classList.add("pop"))}var Xg;function zf(i){let e=pe("toast");e.textContent=i,e.classList.add("on"),clearTimeout(Xg),Xg=setTimeout(()=>e.classList.remove("on"),1100)}function cS(i,e){let t=ee.player,n=ee.t;if(Vl("posN",t.rank),Vl("posT","/ "+ee.cars.length),Vl("kmh",Math.round(t.v*3.6)),Vl("gear",e),pe("nos").firstChild.style.transform=`scaleX(${t.nitro.toFixed(3)})`,pe("nos").classList.toggle("on",t.boost),n<0){let c=Math.ceil(-n);c<=3&&Sa!==""+c&&(so(""+c),tn.count())}else if(n<1)Sa!=="Go"&&(so("Go"),tn.go());else if(!t.fin&&n>1){let c=ee.lap();Je.closed&&c===Je.def.laps&&c>1&&t.prog-Je.len*(c-1)<t.v*2?so("Final lap"):so("")}if(vf-=i,vf>0)return;vf=.033,pe("lap").innerHTML=`<b>${Dl(Math.max(0,t.fin||n))}</b>${Je.closed?`Lap ${ee.lap()} of ${Je.def.laps}`:`${((Je.total-je(t.prog,0,Je.total))/1e3).toFixed(1)} km to go`}`;let s=oS,r=t.spec.top*1.24,o=2.36,a=4.56;s.clearRect(0,0,440,440),s.save(),s.translate(220,220),s.lineCap="butt",s.lineWidth=15,s.strokeStyle="#fffdf22e",s.beginPath(),s.arc(0,0,196,o,o+a),s.stroke(),s.strokeStyle="#d8321c99",s.beginPath(),s.arc(0,0,196,o+a*.86,o+a),s.stroke(),s.strokeStyle=t.boost?"#39c8ff":"#f5b700",s.beginPath(),s.arc(0,0,196,o,o+a*Math.min(1,t.v/r)),s.stroke(),s.strokeStyle="#fffdf2";for(let c=0;c<=r*3.6;c+=20){let l=o+a*c/(r*3.6),u=c%40===0,h=Math.cos(l),f=Math.sin(l);s.lineWidth=u?4:2,s.beginPath(),s.moveTo(h*184,f*184),s.lineTo(h*(u?166:173),f*(u?166:173)),s.stroke()}s.restore(),ns.clearRect(0,0,300,300),ns.drawImage(wa,0,0);for(let c of[...ee.cars].reverse()){let l=Je.at(Je.start+c.prog,is),[u,h]=Xl(l.x,l.z);ns.beginPath(),ns.arc(u,h,c===t?12:8,0,7),ns.fillStyle=c===t?"#f5b700":ee.duel&&c===ee.cars[1]?"#39c8ff":"#d8321c",ns.fill(),ns.lineWidth=3,ns.strokeStyle="#15181b",ns.stroke()}}function lS(){let i=[...pe("tags").children],e=[];ee.cars.slice(1).forEach((t,n)=>{let s=i[n],r=t.prog-ee.player.prog,o=ee.duel&&n===0,a=it==="race"&&r>4&&r<(o?420:110)&&!ee.player.fin;if(a){if(Tn.copy(bs[n].position),Tn.y+=1.75,Tn.project(ft),a=Tn.z<1,a){let c=(Tn.x+1)*innerWidth/2,l=(1-Tn.y)*innerHeight/2;a=!e.some(u=>Math.abs(u[0]-c)<innerWidth*.04&&Math.abs(u[1]-l)<innerHeight*.045),a&&e.push([c,l])}if(a){let c=`translate(${((Tn.x+1)*innerWidth/2).toFixed(1)}px,${((1-Tn.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`;s.style.transform=c;let l=o?"Friend "+cr(t.rank):cr(t.rank);s._v!==l&&(s.textContent=s._v=l,s.classList.toggle("pal",o))}}s.hidden=!a})}function em(i){requestAnimationFrame(em);let e=(i-os)/1e3;if(os=i,vn)return;let t=Math.min(.1,Math.max(0,e));no+=t;let n=(ee==null?void 0:ee.duel)&&!ee.alone;if(it==="paused"&&!n)return;let s=yt.position;if(Pt.e.night&&(Os.intensity=(it==="result"?10:60)*Pt.e.night),ee&&(it==="race"||it==="result"||it==="paused")){let r=it==="result";tm(n?e:t);let o=io/ra,a=ee.player,c=(h,f,d)=>h[f]===void 0?h[d]:Ye(h[f],h[d],o);ee.cars.forEach((h,f)=>{let d=f?bs[f-1]:yt;if(gf(d,Je,c(h,"p0","prog"),c(h,"a0","a"),c(h,"h0","psi"),c(h,"l0","slip"),h,t),f){let _=h.prog-a.prog;d.visible=(_>(r?-420:-60)&&_<420||Je.closed&&Math.abs(_)>Je.len-60)&&(!r||d.position.distanceToSquared(ft.position)>9)}}),r?(zs+=t*.35,sS(),yt.visible=!0):rS(t,c(a,"p0","prog"),c(a,"a0","a"),a);let l=Ag(a,a.spec.top,t);r||(cS(t,l),nS(t)),lS(),r&&ee.duel&&(Ig-=t)<0&&(Ig=.5,ro()),Ei.material.opacity=Ye(Ei.material.opacity,a.boost?.85+Math.random()*.25:0,.25),Ei.visible=Ei.material.opacity>.01,Ei.visible&&(Tn.set(0,.05,3.5).applyMatrix4(yt.matrixWorld),Ei.position.copy(Tn),Ei.rotation.copy(yt.rotation)),Wi&&!r&&(Wi+=t,Wi>1.9&&rm()),va=Math.max(0,va-t*2);let u=r?0:je((a.v-24)*.0011,0,.06)+(a.boost?.028:0);wn.u.blur.value=Ye(wn.u.blur.value,u,.15),wn.u.hit.value=va,wn.u.warp.value=Ye(wn.u.warp.value,a.boost?1:0,.12),it==="race"&&uS(e)}else Ei.visible=!1,wn.u.blur.value=wn.u.hit.value=wn.u.warp.value=0,it==="garage"?(ao||(zs+=t*.22),Yl(-.72+zs,7.5,1.35,.5,38,.17)):Yl(-.71+Math.sin(no*.16)*.16,6.9,1.16+Math.sin(no*.11)*.14,.72,38,.14);if(Os.intensity&&(yt.updateMatrixWorld(),Tn.set(0,.75,-1.6).applyMatrix4(yt.matrixWorld),Os.position.copy(Tn),Tn.set(0,-.4,-26).applyMatrix4(yt.matrixWorld),Os.target.position.copy(Tn)),Pt.e.fall==="rain"&&Math.random()<t*.07&&it==="race"&&(Pt.hemi.intensity=6,tn.thunder()),Pt.hemi.intensity=Ye(Pt.hemi.intensity,Pt.e.hemi[2],Math.min(1,t*7)),ba.userData.step(t),Pt.update(t,ft,s,no),wf.copy(ft.position).sub(Rg).divideScalar(Math.max(t,.004)),Rg.copy(ft.position),pi){let r=pi.material.uniforms;r.t.value=no,r.cam.value.copy(ft.position),wf.length()<140&&r.vel.value.lerp(wf,.2)}dt.post?wn.render(Bt,ft,dt.bloom):On.render(Bt,ft)}function tm(i){let e=ee.duel&&!ee.alone,t=it==="race"?tS():{steer:0,gas:0,brake:0},n=e?1500:14;io+=e?Math.min(i,12):Math.min(i,.1);let s=0;for(;io>=ra&&s++<n;){for(let r of ee.cars)r.p0=r.prog,r.a0=r.a,r.h0=r.psi,r.l0=r.slip;if(ee.step(t),io-=ra,ee.events.length){for(let r of ee.events)$O(r);ee.events.length=0}}s>=n&&(io=0),e&&BO()}var Of=0,Il=0;function uS(i){if(ge.quality!=="auto"||document.hidden||i>.25||(Of++,Il+=i,Il<1.5))return;let e=Il/Of*1e3;Of=Il=0,e>21.5?Rl++:Rl=0,Rl&&(e<27&&ar>.8?(ar-=.1,co()):vs!=="low"?(ge.auto=vs=vs==="high"?"medium":"low",Fn(),dt=bf[vs],ar=1,On.shadowMap.enabled=!!dt.shadows,Pt.sun.castShadow=!!dt.shadows,co()):ar>.62&&(ar-=.12,co()),Rl=0)}function co(){let i=innerWidth,e=innerHeight,t=Math.min(dt.pr,devicePixelRatio||1)*ar;On.setPixelRatio(t),On.setSize(i,e,!1),On.shadowMap.type=vs==="high"?Do:Qo,wn.msaa(dt.msaa),wn.size(Math.round(i*t),Math.round(e*t)),ft.aspect=i/e,ft.updateProjectionMatrix(),ba.userData.mat.uniforms.h.value=e*t,pi&&(pi.material.uniforms.h.value=e*t)}addEventListener("resize",co);var hS=["home","garage","pause","result","settings","lobby"];function xn(i){it=i;for(let t of hS)pe(t).hidden=t!==({paused:"pause"}[i]||i);if(pe("hud").hidden=i!=="race"&&i!=="paused",pe("touch").hidden=i!=="race"||!document.body.classList.contains("hasTouch"),i!=="race"&&qg(),i==="home"&&kf(),i==="garage"&&za(),i==="lobby"&&Gi(),i==="paused"){let t=(ee==null?void 0:ee.duel)&&!ee.alone;pe("pTitle").textContent=t?"Race menu":"Paused",pe("pNote").textContent=t?"The race goes on while this is open.":""}i!=="race"&&pe("tags").querySelectorAll("span").forEach(t=>t.hidden=!0);let e={home:"raceBtn",result:"nextBtn"}[i];e&&!Oa&&pe(e).focus({preventScroll:!0})}var fS=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),dS=i=>{let e=[],t=1e9,n=-1e9,s=1e9,r=-1e9;for(let a=0;a<i.N;a+=8)t=Math.min(t,i.X[a]),n=Math.max(n,i.X[a]),s=Math.min(s,i.Z[a]),r=Math.max(r,i.Z[a]);let o=88/Math.max(n-t,r-s);for(let a=0;a<i.N;a+=8)e.push((50+(i.X[a]-(t+n)/2)*o).toFixed(1)+" "+(50+(i.Z[a]-(s+r)/2)*o).toFixed(1));return`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${e.join("L")}${i.closed?"Z":""}"/></svg>`},nm=Kl.map(dS),Zl=i=>yf()>=mn[i].stars,Ql=(i,e)=>e===0||(ge.stars[mn[i].id+(e-1)]||0)>0;function kf(){let i=ge.track,e=mn[i],t=Kl[i];Ql(i,ge.tier)||(ge.tier=0),pe("starN").textContent=yf()+" / 54",pe("coinN").textContent=xs(ge.coins),pe("tName").textContent=e.name;let n=!Zl(i);pe("tInfo").textContent=n?`Collect ${e.stars} stars to open this road`:e.laps?`${e.laps} laps, ${(t.total/1e3).toFixed(1)} km`:`Sprint, ${(t.total/1e3).toFixed(1)} km`,pe("tiers").innerHTML=Fg.map((r,o)=>`<button data-tier="${o}" aria-pressed="${o===ge.tier}" ${n||!Ql(i,o)?"disabled":""}>${r}<small>${fS(ge.stars[e.id+o]||0)}</small></button>`).join("");let s=ge.best[e.id+ge.tier];pe("tBest").textContent=n?"":s?"Best time "+Dl(s):"No time set yet",pe("raceBtn").disabled=n,pe("routes").innerHTML=mn.map((r,o)=>{let a=Zl(o),c=[0,1,2].reduce((l,u)=>l+(ge.stars[r.id+u]||0),0);return`<button data-track="${o}" aria-pressed="${o===i}" class="${a?"":"lock"}"><b>${r.name}</b><small>${a?`\u2605 ${c} / 9`:`\u2605 ${r.stars} to open`}</small>${nm[o]}</button>`}).join("")}var rs=ge.car;function za(){let i=Jt.find(o=>o.id===rs),e=ge.own.includes(i.id),t=Ll(i.id),n=df(i,e?t:{});pe("coinG").textContent=xs(ge.coins),pe("cName").textContent=i.name,pe("cNote").textContent=i.note;let s=(o,a,c,l,u)=>`<dt>${o}</dt><dd><i style="width:${(100*(a-l)/(u-l)).toFixed(0)}%"></i><i style="left:${(100*(c-l)/(u-l)).toFixed(0)}%;width:${Math.max(0,100*(a-c)/(u-l)).toFixed(0)}%"></i></dd>`;pe("cStats").innerHTML=s("Top speed",n.top,i.top,60,101)+s("Acceleration",n.acc,i.acc,8,25)+s("Grip",n.grip,i.grip,17,33)+s("Nitro",n.nitro,i.nitro,1,6.2),pe("cUp").innerHTML=e?bg.map(([o,a])=>{let c=t[o],l=ff(i,c);return`<button data-up="${o}" ${c>2?"disabled":""}>${a} ${"\u25CF".repeat(0)}${c} / 3<small>${c>2?"Full":xs(l)}</small></button>`}).join(""):"",pe("cBuy").innerHTML=e?ge.car===i.id?'<button class="go" data-a="race"><b>Race</b></button>':'<button class="go" data-a="use"><b>Drive this</b></button>':`<button class="go" data-a="buy" ${ge.coins<i.price?"disabled":""}><b>Buy for ${xs(i.price)}</b></button>${ge.coins<i.price?`<span>${xs(i.price-ge.coins)} more coins needed</span>`:""}`;let r=ge.paint[i.id]??Jt.indexOf(i);pe("paints").innerHTML=$i.map((o,a)=>`<button data-paint="${a}" aria-label="${o[0]}" aria-pressed="${a===r}" style="background:#${o[1].toString(16).padStart(6,"0")}"></button>`).join(""),pe("carList").innerHTML=Jt.map(o=>`<button data-car="${o.id}" aria-pressed="${o.id===rs}" class="${ge.own.includes(o.id)?"":"lock"}"><b>${o.name}</b><small>${ge.own.includes(o.id)?ge.car===o.id?"Your car":"Owned":xs(o.price)+" coins"}</small></button>`).join("")}var im=()=>_e.rtt?`Connection ${Math.round(_e.rtt)} ms`:"";function Gi(){document.body.classList.remove("net","guest");let i=!!_e.code,e=!!_e.peer;if(pe("lNote").textContent=ei||(e?_e.host?"Your friend is here. Pick a road and start.":"You are in. Your friend picks the road and starts.":i?"Send the link or the code to your friend, then wait here.":"You and a friend, each on your own computer, with four rivals on the road."),pe("lOff").hidden=i,pe("lRoom").hidden=!i||e,pe("lCodeBig").textContent=_e.code,pe("lCopy").textContent=bh(_e.code)?"Copy link":"Copy code",pe("lPick").hidden=!e,pe("lPing").textContent=e?im():"",pe("lGo").hidden=!(e&&_e.host),pe("lGo").disabled=!_e.free,e&&!_e.free&&_e.host&&(pe("lNote").textContent="Your friend is still racing. You can start when they finish."),e){let t=_e.host?"":"disabled";pe("lTracks").innerHTML=mn.map((n,s)=>`<button data-ltrack="${s}" aria-pressed="${s===qi.track}" ${t}><b>${n.name}</b><small>${n.laps?n.laps+" laps":"Sprint"}</small>${nm[s]}</button>`).join(""),pe("lTiers").innerHTML="<span>Rivals</span>"+Fg.map((n,s)=>`<button data-ltier="${s}" aria-pressed="${s===qi.tier}" ${t}>${n}</button>`).join("")}}function sm(){return ee.order.map((i,e)=>{let t=i.fin?i.fin:ee.player.fin+(ee.player.prog-i.prog)/60;return`<li class="${i===ee.player?"me":ee.duel&&i===ee.cars[1]?"pal":""}"><span>${e+1}</span><span>${i.name}, ${Jt.find(n=>n.id===i.id).name}</span><span>${ee.duel&&!i.fin?"":Dl(Math.max(t,0))}</span></li>`}).join("")}function ro(){if(!(ee!=null&&ee.duel)||!ee.player.fin)return;let i=ee.player,e=ee.cars[1],t=e.fin-i.fin;pe("rPos").textContent=i.rank===1?"Victory":cr(i.rank)+" place",pe("rList").innerHTML=sm(),pe("rDuel").textContent=e.fin?Math.abs(t)<.005?"A dead heat with your friend":t>0?`You beat your friend by ${t.toFixed(2)} s`:`Your friend was ${(-t).toFixed(2)} s faster`:ee.alone?"Your friend left the race":"Your friend is still racing",pe("againBtn").hidden=ee.duel!=="host",pe("againBtn").disabled=!_e.peer||!_e.free,pe("rWait").textContent=_e.peer?ee.duel==="guest"?"Your friend starts the next race.":"":"Your friend is no longer connected."}function rm(){if(ee.duel){let e=ee.player,t=Hg(e.rank);Kt={rank:e.rank,st:0,time:e.fin,rows:[[cr(e.rank)+" place",t],...ee.driftPay?[["Drifts and overtakes",ee.driftPay]]:[]]},Kt.total=Kt.rows.reduce((n,s)=>n+s[1],0),ge.coins+=Kt.total,Fn()}if(zs=0,xn("result"),pe("rPos").textContent=Kt.rank===1?"Victory":cr(Kt.rank)+" place",pe("rTime").textContent=Dl(Kt.time)+(Kt.record?", your best time":""),pe("rStars").innerHTML="\u2605".repeat(Kt.st)+`<span class="off">${"\u2605".repeat(3-Kt.st)}</span>`,pe("rPay").innerHTML=Kt.rows.map(e=>`<tr><td>${e[0]}</td><td>${xs(e[1])}</td></tr>`).join("")+`<tr><td>Coins</td><td>+${xs(Kt.total)}</td></tr>`,pe("rList").innerHTML=sm(),ee.duel)return ro();let i=om();pe("nextBtn").firstChild.textContent=i?"Next race":"Race again",document.querySelector("#result [data-a=retry]").hidden=!i}function om(){let i=ge.track;if(Kt&&Kt.st>0){if(i+1<mn.length&&Zl(i+1)&&!ge.stars[mn[i+1].id+ge.tier])return[i+1,Ql(i+1,ge.tier)?ge.tier:0];for(let e=0;e<3;e++)for(let t=0;t<mn.length;t++)if(Zl(t)&&Ql(t,e)&&!ge.stars[mn[t].id+e])return[t,e]}return null}function am(){let i=(e,t,n)=>`<span>${e}</span><span class="seg">${n.map(([s,r])=>`<button data-set="${t}" data-v="${s}" aria-pressed="${String(ge[t])===String(s)}">${r}</button>`).join("")}</span>`;pe("sets").innerHTML=i("Sound","sound",[[!0,"On"],[!1,"Off"]])+i("Music","music",[[!0,"On"],[!1,"Off"]])+i("Graphics","quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]]),pe("settings").hidden=!1}async function Kg(i){rs=i,za(),await Ca(i),ks()}var oo={friend:()=>{ei="",xn("lobby")},host:()=>{ei="Opening a race\u2026",qi={track:ge.track,tier:0},qh("",Nf()),Gi()},start:Pg,again:Pg,lobby:HO,leave:Mf,copy:async()=>{let i=bh(_e.code)||_e.code,e=!1;try{await navigator.clipboard.writeText(i),e=!0}catch{let t=document.createElement("textarea");t.value=i,document.body.append(t),t.select();try{e=document.execCommand("copy")}catch{}t.remove()}ei=e?"Copied. Send it to your friend, then wait here.":"Could not copy. Read the code to your friend.",Gi()},race:jl,retry:jl,garage:async()=>{let i=ee;ss(),rs=ge.car,zs=0,ks(),xn("garage")},home:async()=>{ss(),await Ca(),ks(),xn("home")},quit:async()=>{if(ee!=null&&ee.duel)return Mf();ss(),ks(),xn("home")},pause:()=>{it==="race"&&!Wi&&(xn("paused"),(!ee.duel||ee.alone)&&ma(!0))},resume:()=>{ma(!1),(!ee.duel||ee.alone)&&(os=performance.now()),xn("race")},settings:am,closeset:()=>{pe("settings").hidden=!0},next:()=>{let i=om();i&&(ge.track=i[0],ge.tier=i[1],Fn()),jl()},use:()=>{ge.car=rs,Fn(),tn.buy(),za()},buy:()=>{let i=Jt.find(e=>e.id===rs);if(ge.coins<i.price)return tn.no();ge.coins-=i.price,ge.own.push(i.id),ge.car=i.id,Fn(),tn.buy(),za()}};document.addEventListener("click",async i=>{let e=i.target.closest("button");if(!e||e.disabled||vn)return;_f();let t=e.dataset;if(tn.click(),t.a)it==="paused"&&t.a!=="settings"&&t.a!=="closeset"&&ma(!1),oo[t.a]();else if(t.track)ge.track=+t.track,kf(),Fn(),await Ma(ge.track);else if(t.ltrack||t.ltier)_e.host&&(t.ltrack?qi.track=+t.ltrack:qi.tier=+t.ltier,jn({k:"pick",...qi}),Gi());else if(t.tier)ge.tier=+t.tier,Fn(),kf();else if(t.car)Kg(t.car);else if(t.paint)ge.paint[rs]=+t.paint,Fn(),Kg(rs);else if(t.up){let n=Jt.find(o=>o.id===rs),s=Ll(n.id),r=ff(n,s[t.up]);ge.coins<r?(tn.no(),e.animate([{translate:"-4px"},{translate:"4px"},{translate:0}],120)):(ge.coins-=r,s[t.up]++,Fn(),tn.buy(),za())}else t.set&&(ge[t.set]=t.set==="quality"?t.v:t.v==="true",Fn(),Ul({sound:ge.sound,music:ge.music}),t.set==="quality"&&(ge.auto="",vs=Yg(),dt=bf[vs],ar=1,co(),ee?(On.shadowMap.enabled=!!dt.shadows,Pt.sun.castShadow=!!dt.shadows):await Ma(ge.track,!0)),am())});pe("lForm").addEventListener("submit",i=>{i.preventDefault(),vn||Dg(pe("lCode").value)});pe("friendBtn").hidden=!kh();addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"){i.code==="Escape"&&i.target.blur();return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&it==="race"&&i.preventDefault(),an[i.code]=!0,!(i.repeat||vn)&&(i.code==="KeyP"||i.code==="Escape"?pe("settings").hidden?it==="race"?oo.pause():it==="paused"?oo.resume():it==="garage"?oo.home():it==="lobby"&&Mf():oo.closeset():i.code==="KeyR"&&(it==="race"||it==="result")?jl():i.code==="KeyC"&&it==="race"?xa=(xa+1)%3:i.code==="KeyM"&&(ge.sound=!ge.sound,Fn(),Ul({sound:ge.sound})))});addEventListener("keyup",i=>an[i.code]=!1);var cm=()=>{for(let i in an)an[i]=!1;for(let i in Yn)Yn[i]=!1;document.querySelectorAll("#touch .on").forEach(i=>i.classList.remove("on")),it==="race"&&(!(ee!=null&&ee.duel)||ee.alone)&&oo.pause()};addEventListener("blur",cm);document.addEventListener("visibilitychange",()=>document.hidden&&cm());var lm=()=>document.body.classList.add("hasTouch");Oa&&lm();addEventListener("touchstart",()=>{document.body.classList.contains("hasTouch")||(lm(),it==="race"&&(pe("touch").hidden=!1))},{passive:!0});for(let i of document.querySelectorAll("#touch [data-k]")){let e=t=>n=>{n.preventDefault(),Yn[i.dataset.k]=t,i.classList.toggle("on",t)};i.addEventListener("pointerdown",t=>{e(!0)(t);try{i.setPointerCapture(t.pointerId)}catch{}});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,e(!1))}pe("garage").addEventListener("pointerdown",i=>{i.target===pe("garage")&&(ao=i.clientX)});addEventListener("pointermove",i=>{ao!==null&&(zs-=(i.clientX-ao)*.008,ao=i.clientX)});addEventListener("pointerup",()=>ao=null);addEventListener("contextmenu",i=>i.preventDefault());DO().catch(i=>{console.error(i),pe("loadT").textContent="The game could not start: "+i.message});})();
