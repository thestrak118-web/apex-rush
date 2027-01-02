(()=>{var $d=0,oh=1,ep=2;var ra=1,oa=2,bi=3,li=0,an=1,gn=2,Hi=0,Rs=1,Bn=2,ah=3,aa=4,tp=5,_s=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,dc=204,pc=205,up=206,hp=207,fp=208,dp=209,pp=210,gp=211,mp=212,_p=213,yp=214,Wc=0,qc=1,Ac=2,Vs=3,Uc=4,Lc=5,Rc=6,Vc=7,ch=0,wp=1,xp=2,$i=0,vp=1,Op=2,Sp=3,Ic=4,Mp=5,zp=6,kp=7,Du="attached",bp="detached",lh=300,Bs=301,Hs=302,Zr=303,Pc=304,ca=306,Sn=1e3,wi=1001,qr=1002,rn=1003,jc=1004;var $s=1005;var Jt=1006,Qr=1007;var jn=1008;var ui=1009,uh=1010,hh=1011,Dr=1012,Xc=1013,xs=1014,Hn=1015,Cn=1016,Kc=1017,Fc=1018,Jr=1020,fh=35902,dh=35899,ph=1021,gh=1022,Xn=1023,Ar=1026,Br=1027,Yc=1028,Zc=1029,mh=1030,Qc=1031;var Dc=1033,la=33776,ua=33777,ha=33778,fa=33779,Jc=35840,Bc=35841,Hc=35842,$c=35843,el=36196,tl=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,cl=37813,ll=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,gl=37820,ml=37821,_l=36492,yl=36494,wl=36495,xl=36283,vl=36284,Ol=36285,Sl=36286;var Is=2300,Ps=2301,fc=2302,Ju=2400,Bu=2401,Hu=2402,Cp=2500;var _h=0,da=1,Hr=2,Np=3200,Ep=3201;var yh=0,Tp=1,hi="",Nt="srgb",on="srgb-linear",Wo="linear",gt="srgb";var Ls=7680;var $u=519,Gp=512,Wp=513,qp=514,wh=515,Ap=516,Up=517,Lp=518,Rp=519,gc=35044;var xh="300 es",ai=2e3,qo=2001;var Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,To=Math.PI/180,js=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function g_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function m_(i,e,t){return i!==e?(t-i)/(e-i):0}function Go(i,e,t){return(1-t)*i+t*e}function __(i,e,t,n){return Go(i,e,1-Math.exp(-t*n))}function y_(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function w_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function x_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function O_(i,e){return i+Math.random()*(e-i)}function S_(i){return i*(.5-Math.random())}function M_(i){i!==void 0&&(_d=i);let e=_d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z_(i){return i*To}function k_(i){return i*js}function b_(i){return(i&i-1)===0&&i!==0}function C_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function N_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oh={DEG2RAD:To,RAD2DEG:js,generateUUID:ci,clamp:st,euclideanModulo:vh,mapLinear:g_,inverseLerp:m_,lerp:Go,damp:__,pingpong:y_,smoothstep:w_,smootherstep:x_,randInt:v_,randFloat:O_,randFloatSpread:S_,seededRandom:M_,degToRad:z_,radToDeg:k_,isPowerOfTwo:b_,ceilPowerOfTwo:C_,floorPowerOfTwo:N_,setQuaternionFromProperEuler:E_,normalize:pt,denormalize:oi},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=y;return}if(h!==y||c!==f||l!==p||u!==_){let m=1-a,g=c*f+l*p+u*_+h*y,z=g>=0?1:-1,k=1-g*g;if(k>Number.EPSILON){let M=Math.sqrt(k),x=Math.atan2(M,g*z);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M}let d=a*z;if(c=c*m+f*d,l=l*m+p*d,u=u*m+_*d,h=h*m+y*d,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*p-l*f,e[t+1]=c*_+u*f+l*h-a*p,e[t+2]=l*_+u*p+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h-f*p*_;break;case"YXZ":this._x=f*u*h+l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h+f*p*_;break;case"ZXY":this._x=f*u*h-l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h-f*p*_;break;case"ZYX":this._x=f*u*h-l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h+f*p*_;break;case"YZX":this._x=f*u*h+l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h-f*p*_;break;case"XZY":this._x=f*u*h-l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new A,yd=new Mn,$e=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],_=n[8],y=s[0],m=s[3],g=s[6],z=s[1],k=s[4],d=s[7],M=s[2],x=s[5],O=s[8];return r[0]=o*y+a*z+c*M,r[3]=o*m+a*k+c*x,r[6]=o*g+a*d+c*O,r[1]=l*y+u*z+h*M,r[4]=l*m+u*k+h*x,r[7]=l*g+u*d+h*O,r[2]=f*y+p*z+_*M,r[5]=f*m+p*k+_*x,r[8]=f*g+p*d+_*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,p=l*r-o*c,_=t*h+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Su.makeScale(e,t)),this}rotate(e){return this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Su=new $e;function Sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vp(){let i=Ur("canvas");return i.style.display="block",i}var wd={};function Lr(i){i in wd||(wd[i]=!0,console.warn(i))}function Ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T_(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var at=T_();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Ur("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G_=0,Rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W_=0,zu=new A,Ut=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Jt,o=jn,a=Xn,c=ui,l=i.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=ci(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=lh;Ut.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],_=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(l+1)/2,d=(p+1)/2,M=(g+1)/2,x=(u+f)/4,O=(h+y)/4,N=(_+m)/4;return k>d&&k>M?k<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(k),s=x/n,r=O/n):d>M?d<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(d),n=x/s,r=N/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=O/r,s=N/r),this.set(n,s,r,t),this}let z=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(z)<.001&&(z=1),this.x=(m-_)/z,this.y=(h-y)/z,this.z=(f-u)/z,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ut(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Xa.subVectors(this.max,So),xr.subVectors(e.a,So),vr.subVectors(e.b,So),Or.subVectors(e.c,So),us.subVectors(vr,xr),hs.subVectors(Or,vr),Ws.subVectors(xr,Or);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ws.z,Ws.y,us.z,0,-us.x,hs.z,0,-hs.x,Ws.z,0,-Ws.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ws.y,Ws.x,0];return!ku(t,xr,vr,Or,Xa)||(t=[1,0,0,0,1,0,0,0,1],!ku(t,xr,vr,Or,Xa))?!1:(Ka.crossVectors(us,hs),t=[Ka.x,Ka.y,Ka.z],ku(t,xr,vr,Or,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new A,new A,new A,new A,new A,new A,new A,new A],ii=new A,ja=new Vn,xr=new A,vr=new A,Or=new A,us=new A,hs=new A,Ws=new A,So=new A,Xa=new A,Ka=new A,qs=new A;function ku(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),l=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var q_=new Vn,Mo=new A,bu=new A,zn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(bu)),this.expandByPoint(Mo.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new A,Cu=new A,Fa=new A,fs=new A,Nu=new A,Ya=new A,Eu=new A,Xs=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Cu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=fs.dot(this.direction),c=-fs.dot(Fa),l=fs.lengthSq(),u=Math.abs(1-o*o),h,f,p,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cu).addScaledVector(Fa,f),p}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){Nu.subVectors(t,e),Ya.subVectors(n,e),Eu.crossVectors(Nu,Ya);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,e);let c=a*this.direction.dot(Ya.crossVectors(fs,Ya));if(c<0)return null;let l=a*this.direction.dot(Nu.cross(fs));if(l<0||c+l>o)return null;let u=-a*fs.dot(Eu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,p,_,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,p,_,y,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,p,_,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,_=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+_*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=_+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,_=l*u,y=l*h;t[0]=f+y*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-_,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,_=l*u,y=l*h;t[0]=f-y*a,t[4]=-o*h,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*h,_=a*u,y=a*h;t[0]=c*u,t[4]=_*l-p,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=p*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,_=a*c,y=a*l;t[0]=c*u,t[4]=y-f*h,t[8]=_*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+_,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*c,p=o*l,_=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-_,t[2]=_*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A_,e,U_)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ds.crossVectors(n,Ln),ds.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ds.crossVectors(n,Ln)),ds.normalize(),Za.crossVectors(Ln,ds),s[0]=ds.x,s[4]=Za.x,s[8]=Ln.x,s[1]=ds.y,s[5]=Za.y,s[9]=Ln.y,s[2]=ds.z,s[6]=Za.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],_=n[2],y=n[6],m=n[10],g=n[14],z=n[3],k=n[7],d=n[11],M=n[15],x=s[0],O=s[4],N=s[8],v=s[12],w=s[1],E=s[5],W=s[9],K=s[13],F=s[2],Q=s[6],te=s[10],ae=s[14],$=s[3],me=s[7],ve=s[11],Te=s[15];return r[0]=o*x+a*w+c*F+l*$,r[4]=o*O+a*E+c*Q+l*me,r[8]=o*N+a*W+c*te+l*ve,r[12]=o*v+a*K+c*ae+l*Te,r[1]=u*x+h*w+f*F+p*$,r[5]=u*O+h*E+f*Q+p*me,r[9]=u*N+h*W+f*te+p*ve,r[13]=u*v+h*K+f*ae+p*Te,r[2]=_*x+y*w+m*F+g*$,r[6]=_*O+y*E+m*Q+g*me,r[10]=_*N+y*W+m*te+g*ve,r[14]=_*v+y*K+m*ae+g*Te,r[3]=z*x+k*w+d*F+M*$,r[7]=z*O+k*E+d*Q+M*me,r[11]=z*N+k*W+d*te+M*ve,r[15]=z*v+k*K+d*ae+M*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],_=e[3],y=e[7],m=e[11],g=e[15];return _*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*p-n*c*p)+y*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+n*o*p+r*a*u-n*l*u)+g*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],_=e[12],y=e[13],m=e[14],g=e[15],z=h*m*l-y*f*l+y*c*p-a*m*p-h*c*g+a*f*g,k=_*f*l-u*m*l-_*c*p+o*m*p+u*c*g-o*f*g,d=u*y*l-_*h*l+_*a*p-o*y*p-u*a*g+o*h*g,M=_*h*c-u*y*c-_*a*f+o*y*f+u*a*m-o*h*m,x=t*z+n*k+s*d+r*M;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/x;return e[0]=z*O,e[1]=(y*f*r-h*m*r-y*s*p+n*m*p+h*s*g-n*f*g)*O,e[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*g+n*c*g)*O,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*p-n*c*p)*O,e[4]=k*O,e[5]=(u*m*r-_*f*r+_*s*p-t*m*p-u*s*g+t*f*g)*O,e[6]=(_*c*r-o*m*r-_*s*l+t*m*l+o*s*g-t*c*g)*O,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*O,e[8]=d*O,e[9]=(_*h*r-u*y*r-_*n*p+t*y*p+u*n*g-t*h*g)*O,e[10]=(o*y*r-_*a*r+_*n*l-t*y*l-o*n*g+t*a*g)*O,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*p-t*a*p)*O,e[12]=M*O,e[13]=(u*y*s-_*h*s+_*n*f-t*y*f-u*n*m+t*h*m)*O,e[14]=(_*a*s-o*y*s-_*n*c+t*y*c+o*n*m-t*a*m)*O,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,p=r*u,_=r*h,y=o*u,m=o*h,g=a*h,z=c*l,k=c*u,d=c*h,M=n.x,x=n.y,O=n.z;return s[0]=(1-(y+g))*M,s[1]=(p+d)*M,s[2]=(_-k)*M,s[3]=0,s[4]=(p-d)*x,s[5]=(1-(f+g))*x,s[6]=(m+z)*x,s[7]=0,s[8]=(_+k)*O,s[9]=(m-z)*O,s[10]=(1-(f+y))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),a=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let l=1/r,u=1/o,h=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ai,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),_,y;if(c)_=r/(o-r),y=o*r/(o-r);else if(a===ai)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===qo)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ai,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),_,y;if(c)_=1/(o-r),y=o/(o-r);else if(a===ai)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===qo)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new A,si=new De,A_=new A(0,0,0),U_=new A(1,1,1),ds=new A,Za=new A,Ln=new A,Od=new De,Sd=new Mn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L_=0,Md=new A,Mr=new Mn,Pi=new De,Qa=new A,zo=new A,R_=new A,V_=new Mn,zd=new A(1,0,0),kd=new A(0,1,0),bd=new A(0,0,1),Cd={type:"added"},I_={type:"removed"},zr={type:"childadded",child:null},Tu={type:"childremoved",child:null},Tt=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new In,n=new Mn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new $e}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(zo,Qa,this.up):Pi.lookAt(Qa,zo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cd),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(I_),Tu.child=e,this.dispatchEvent(Tu),Tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cd),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,R_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,V_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new A(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new A,ji=new A,Gu=new A,Xi=new A,kr=new A,br=new A,Nd=new A,Wu=new A,qu=new A,Au=new A,Uu=new ht,Lu=new ht,Ru=new ht,ms=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),ji.subVectors(n,t),Gu.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(ji),c=ri.dot(Gu),l=ji.dot(ji),u=ji.dot(Gu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Uu.setScalar(0),Lu.setScalar(0),Ru.setScalar(0),Uu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,n),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Uu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),ji.subVectors(e,t),ri.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),ri.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),br.subVectors(r,n),Wu.subVectors(e,n);let c=kr.dot(Wu),l=br.dot(Wu);if(c<=0&&l<=0)return t.copy(n);qu.subVectors(e,s);let u=kr.dot(qu),h=br.dot(qu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(kr,o);Au.subVectors(e,r);let p=kr.dot(Au),_=br.dot(Au);if(_>=0&&p<=_)return t.copy(r);let y=p*l-c*_;if(y<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(br,a);let m=u*_-p*h;if(m<=0&&h-u>=0&&p-_>=0)return Nd.subVectors(r,s),a=(h-u)/(h-u+(p-_)),t.copy(s).addScaledVector(Nd,a);let g=1/(m+y+f);return o=y*g,a=f*g,t.copy(n).addScaledVector(kr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=vh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vu(o,r,e+1/3),this.g=Vu(o,r,e),this.b=Vu(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return at.workingToColorSpace(dn.copy(this),e),Math.round(st(dn.r*255,0,255))*65536+Math.round(st(dn.g*255,0,255))*256+Math.round(st(dn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Nt){at.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(Da);let n=Go(ps.h,Da.h,t),s=Go(ps.s,Da.s,t),r=Go(ps.l,Da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new We;We.NAMES=Pp;var P_=0,kn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Rs,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new A,Ja=new qe,j_=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var Lo=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},X_=0,Jn=new De,Iu=new Tt,Cr=new A,Rn=new Vn,ko=new Vn,en=new A,lt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?Ro:Lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,ko.min),Rn.expandByPoint(en),en.addVectors(Rn.max,ko.max),Rn.expandByPoint(en)):(Rn.expandByPoint(ko.min),Rn.expandByPoint(ko.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(Cr.fromBufferAttribute(e,l),en.add(Cr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new A,c[N]=new A;let l=new A,u=new A,h=new A,f=new qe,p=new qe,_=new qe,y=new A,m=new A;function g(N,v,w){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,w),u.sub(l),h.sub(l),p.sub(f),_.sub(f);let E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(E),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(E),a[N].add(y),a[v].add(y),a[w].add(y),c[N].add(m),c[v].add(m),c[w].add(m))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let N=0,v=z.length;N<v;++N){let w=z[N],E=w.start,W=w.count;for(let K=E,F=E+W;K<F;K+=3)g(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let k=new A,d=new A,M=new A,x=new A;function O(N){M.fromBufferAttribute(s,N),x.copy(M);let v=a[N];k.copy(v),k.sub(M.multiplyScalar(M.dot(v))).normalize(),d.crossVectors(x,v);let E=d.dot(c[N])<0?-1:1;o.setXYZW(N,k.x,k.y,k.z,E)}for(let N=0,v=z.length;N<v;++N){let w=z[N],E=w.start,W=w.count;for(let K=E,F=E+W;K<F;K+=3)O(e.getX(K+0)),O(e.getX(K+1)),O(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,u=new A,h=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let _=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let g=0;g<u;g++)f[_++]=l[p++]}return new St(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new De,As=new Xs,Ba=new zn,Td=new A,Ha=new A,$a=new A,ec=new A,Pu=new A,tc=new A,Gd=new A,nc=new A,et=class extends Tt{constructor(e=new lt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Pu.fromBufferAttribute(h,e),o?tc.addScaledVector(Pu,u):tc.addScaledVector(Pu.sub(t),u))}t.add(tc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Ba.containsPoint(As.origin)===!1&&(As.intersectSphere(Ba,Td)===null||As.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(Ed.copy(r).invert(),As.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){let m=f[_],g=o[m.materialIndex],z=Math.max(m.start,p.start),k=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let d=z,M=k;d<M;d+=3){let x=a.getX(d),O=a.getX(d+1),N=a.getX(d+2);s=ic(this,g,e,n,l,u,h,x,O,N),s&&(s.faceIndex=Math.floor(d/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){let z=a.getX(m),k=a.getX(m+1),d=a.getX(m+2);s=ic(this,o,e,n,l,u,h,z,k,d),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){let m=f[_],g=o[m.materialIndex],z=Math.max(m.start,p.start),k=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let d=z,M=k;d<M;d+=3){let x=d,O=d+1,N=d+2;s=ic(this,g,e,n,l,u,h,x,O,N),s&&(s.faceIndex=Math.floor(d/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){let z=m,k=m+1,d=m+2;s=ic(this,o,e,n,l,u,h,z,k,d),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function K_(i,e,t,n,s,r,o,a){let c;if(e.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===li,a),c===null)return null;nc.copy(a),nc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nc);return l<t.near||l>t.far?null:{distance:l,point:nc.clone(),object:i}}function ic(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ha),i.getVertexPosition(c,$a),i.getVertexPosition(l,ec);let u=K_(i,e,t,n,Ha,$a,ec,Gd);if(u){let h=new A;ms.getBarycoord(Gd,Ha,$a,ec,h),s&&(u.uv=ms.getInterpolatedAttribute(s,a,c,l,h,new qe)),r&&(u.uv1=ms.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=ms.getInterpolatedAttribute(o,a,c,l,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new A,materialIndex:0};ms.getNormal(Ha,$a,ec,f.normal),u.face=f,u.barycoord=h}return u}var vi=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function _(y,m,g,z,k,d,M,x,O,N,v){let w=d/O,E=M/N,W=d/2,K=M/2,F=x/2,Q=O+1,te=N+1,ae=0,$=0,me=new A;for(let ve=0;ve<te;ve++){let Te=ve*E-K;for(let He=0;He<Q;He++){let dt=He*w-W;me[y]=dt*z,me[m]=Te*k,me[g]=F,l.push(me.x,me.y,me.z),me[y]=0,me[m]=0,me[g]=x>0?1:-1,u.push(me.x,me.y,me.z),h.push(He/O),h.push(1-ve/N),ae+=1}}for(let ve=0;ve<N;ve++)for(let Te=0;Te<O;Te++){let He=f+Te+Q*ve,dt=f+Te+Q*(ve+1),zt=f+(Te+1)+Q*(ve+1),ct=f+(Te+1)+Q*ve;c.push(He,dt,ct),c.push(dt,zt,ct),$+=6}a.addGroup(p,$,v),p+=$,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function F_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var pa={clone:er,merge:mn},Y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y_,this.fragmentShader=Z_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=F_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new A,Wd=new qe,qd=new qe,Zt=class extends Vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,qd),t.subVectors(qd,Wd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Er=1,wc=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Nr,Er,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Nr,Er,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Nr,Er,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Nr,Er,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Nr,Er,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Nr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Io=class extends Ut{constructor(e=[],t=Bs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Hi});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Jt),new wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q_={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Po=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jo=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new A,Pr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ad=new A,Ud=new ht,Ld=new ht,D_=new A,Rd=new De,sc=new A,ju=new zn,Vd=new De,Xu=new Xs,Xo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(s),e.ray.intersectsSphere(ju)!==!1&&(Vd.copy(s).invert(),Xu.copy(e.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&Xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,e),Ld.fromBufferAttribute(s.attributes.skinWeight,e),Ad.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ld.getComponent(r);if(o!==0){let a=Ud.getComponent(r);Rd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(D_.copy(Ad).applyMatrix4(Rd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends Ut{constructor(e=null,t=1,n=1,s,r,o,a,c,l=rn,u=rn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Id=new De,J_=new De,Ko=class i{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:J_;Id.multiplyMatrices(a,t[r]),Id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ks(t,e,e,Xn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jr),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ys=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new De,Pd=new De,rc=[],jd=new Vn,B_=new De,bo=new et,Co=new zn,Fs=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),jd.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Co.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Pd.multiplyMatrices(n,Tr),bo.matrixWorld=Pd,bo.raycast(e,rc);for(let o=0,a=rc.length;o<a;o++){let c=rc[o];c.instanceId=r,c.object=this,t.push(c)}rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,Yc,Hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ku=new A,H_=new A,$_=new $e,yi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ku.subVectors(n,t).cross(H_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ku),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$_.getNormalMatrix(e),s=this.coplanarPoint(Ku).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new zn,ey=new qe(.5,.5),oc=new A,Xr=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],_=r[8],y=r[9],m=r[10],g=r[11],z=r[12],k=r[13],d=r[14],M=r[15];if(s[0].setComponents(l-o,p-u,g-_,M-z).normalize(),s[1].setComponents(l+o,p+u,g+_,M+z).normalize(),s[2].setComponents(l+a,p+h,g+y,M+k).normalize(),s[3].setComponents(l-a,p-h,g-y,M-k).normalize(),n)s[4].setComponents(c,f,m,d).normalize(),s[5].setComponents(l-c,p-f,g-m,M-d).normalize();else if(s[4].setComponents(l-c,p-f,g-m,M-d).normalize(),t===ai)s[5].setComponents(l+c,p+f,g+m,M+d).normalize();else if(t===qo)s[5].setComponents(c,f,m,d).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=ey.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kr=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new A,Oc=new A,Xd=new De,No=new Xs,ac=new zn,Fu=new A,Kd=new A,Ys=class extends Tt{constructor(e=new lt,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vc.fromBufferAttribute(t,s-1),Oc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vc.distanceTo(Oc);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Xd.copy(s).invert(),No.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let y=p,m=_-1;y<m;y+=l){let g=u.getX(y),z=u.getX(y+1),k=cc(this,e,No,c,g,z,y);k&&t.push(k)}if(this.isLineLoop){let y=u.getX(_-1),m=u.getX(p),g=cc(this,e,No,c,y,m,_-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let y=p,m=_-1;y<m;y+=l){let g=cc(this,e,No,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=cc(this,e,No,c,_-1,p,_-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(vc.fromBufferAttribute(a,s),Oc.fromBufferAttribute(a,r),t.distanceSqToSegment(vc,Oc,Fu,Kd)>n)return;Fu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fu);if(!(l<e.near||l>e.far))return{distance:l,point:Kd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fd=new A,Yd=new A,Zs=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Yd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fd.distanceTo(Yd);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ws=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zd=new De,eh=new Xs,lc=new zn,uc=new A,Oi=class extends Tt{constructor(e=new lt,t=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Zd.copy(s).invert(),eh.copy(e.ray).applyMatrix4(Zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=f,y=p;_<y;_++){let m=l.getX(_);uc.fromBufferAttribute(h,m),Qd(uc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,y=p;_<y;_++)uc.fromBufferAttribute(h,_),Qd(uc,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(i,e,t,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<t){let c=new A;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends Ut{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zo=class extends Ut{constructor(e,t,n=xs,s,r,o,a=rn,c=rn,l,u=Ar,h=1){if(u!==Ar&&u!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qo=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class i extends lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,_=n*2+r,y=s+1,m=new A,g=new A;for(let z=0;z<=_;z++){let k=0,d=0,M=0,x=0;if(z<=n){let v=z/n,w=v*Math.PI/2;d=-u-e*Math.cos(w),M=e*Math.sin(w),x=-e*Math.cos(w),k=v*h}else if(z<=n+r){let v=(z-n)/r;d=-u+v*t,M=e,x=0,k=h+v*f}else{let v=(z-n-r)/n,w=v*Math.PI/2;d=u+e*Math.sin(w),M=e*Math.cos(w),x=e*Math.sin(w),k=h+f+v*h}let O=Math.max(0,Math.min(1,k/p)),N=0;z===0?N=.5/s:z===_&&(N=-.5/s);for(let v=0;v<=s;v++){let w=v/s,E=w*Math.PI*2,W=Math.sin(E),K=Math.cos(E);g.x=-M*K,g.y=d,g.z=M*W,a.push(g.x,g.y,g.z),m.set(-M*K,x,M*W),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+N,O)}if(z>0){let v=(z-1)*y;for(let w=0;w<s;w++){let E=v+w,W=v+w+1,K=z*y+w,F=z*y+w+1;o.push(E,W,K),o.push(W,F,K)}}}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Fr=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],_=0,y=[],m=n/2,g=0;z(),o===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(p,2));function z(){let d=new A,M=new A,x=0,O=(t-e)/n;for(let N=0;N<=r;N++){let v=[],w=N/r,E=w*(t-e)+e;for(let W=0;W<=s;W++){let K=W/s,F=K*c+a,Q=Math.sin(F),te=Math.cos(F);M.x=E*Q,M.y=-w*n+m,M.z=E*te,h.push(M.x,M.y,M.z),d.set(Q,O,te).normalize(),f.push(d.x,d.y,d.z),p.push(K,1-w),v.push(_++)}y.push(v)}for(let N=0;N<s;N++)for(let v=0;v<r;v++){let w=y[v][N],E=y[v+1][N],W=y[v+1][N+1],K=y[v][N+1];(e>0||v!==0)&&(u.push(w,E,K),x+=3),(t>0||v!==r-1)&&(u.push(E,W,K),x+=3)}l.addGroup(g,x,0),g+=x}function k(d){let M=_,x=new qe,O=new A,N=0,v=d===!0?e:t,w=d===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),_++;let E=_;for(let W=0;W<=s;W++){let F=W/s*c+a,Q=Math.cos(F),te=Math.sin(F);O.x=v*te,O.y=m*w,O.z=v*Q,h.push(O.x,O.y,O.z),f.push(0,w,0),x.x=Q*.5+.5,x.y=te*.5*w+.5,p.push(x.x,x.y),_++}for(let W=0;W<s;W++){let K=M+W,F=E+W;d===!0?u.push(F,F+1,K):u.push(F+1,F,K),N+=3}l.addGroup(g,N,d===!0?1:2),g+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Do=class i extends Fr{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sc=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(z){let k=new A,d=new A,M=new A;for(let x=0;x<t.length;x+=3)p(t[x+0],k),p(t[x+1],d),p(t[x+2],M),c(k,d,M,z)}function c(z,k,d,M){let x=M+1,O=[];for(let N=0;N<=x;N++){O[N]=[];let v=z.clone().lerp(d,N/x),w=k.clone().lerp(d,N/x),E=x-N;for(let W=0;W<=E;W++)W===0&&N===x?O[N][W]=v:O[N][W]=v.clone().lerp(w,W/E)}for(let N=0;N<x;N++)for(let v=0;v<2*(x-N)-1;v++){let w=Math.floor(v/2);v%2===0?(f(O[N][w+1]),f(O[N+1][w]),f(O[N][w])):(f(O[N][w+1]),f(O[N+1][w+1]),f(O[N+1][w]))}}function l(z){let k=new A;for(let d=0;d<r.length;d+=3)k.x=r[d+0],k.y=r[d+1],k.z=r[d+2],k.normalize().multiplyScalar(z),r[d+0]=k.x,r[d+1]=k.y,r[d+2]=k.z}function u(){let z=new A;for(let k=0;k<r.length;k+=3){z.x=r[k+0],z.y=r[k+1],z.z=r[k+2];let d=m(z)/2/Math.PI+.5,M=g(z)/Math.PI+.5;o.push(d,1-M)}_(),h()}function h(){for(let z=0;z<o.length;z+=6){let k=o[z+0],d=o[z+2],M=o[z+4],x=Math.max(k,d,M),O=Math.min(k,d,M);x>.9&&O<.1&&(k<.2&&(o[z+0]+=1),d<.2&&(o[z+2]+=1),M<.2&&(o[z+4]+=1))}}function f(z){r.push(z.x,z.y,z.z)}function p(z,k){let d=z*3;k.x=e[d+0],k.y=e[d+1],k.z=e[d+2]}function _(){let z=new A,k=new A,d=new A,M=new A,x=new qe,O=new qe,N=new qe;for(let v=0,w=0;v<r.length;v+=9,w+=6){z.set(r[v+0],r[v+1],r[v+2]),k.set(r[v+3],r[v+4],r[v+5]),d.set(r[v+6],r[v+7],r[v+8]),x.set(o[w+0],o[w+1]),O.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),M.copy(z).add(k).add(d).divideScalar(3);let E=m(M);y(x,w+0,z,E),y(O,w+2,k,E),y(N,w+4,d,E)}}function y(z,k,d,M){M<0&&z.x===1&&(o[k]=z.x-1),d.x===0&&d.z===0&&(o[k]=M/2/Math.PI+.5)}function m(z){return Math.atan2(z.z,-z.x)}function g(z){return Math.atan2(-z.y,Math.sqrt(z.x*z.x+z.z*z.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Jo=class i extends Sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pn=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,p=[],_=[],y=[],m=[];for(let g=0;g<u;g++){let z=g*f-o;for(let k=0;k<l;k++){let d=k*h-r;_.push(d,-z,0),y.push(0,0,1),m.push(k/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let z=0;z<a;z++){let k=z+l*g,d=z+l*(g+1),M=z+1+l*(g+1),x=z+1+l*g;p.push(k,d,x),p.push(d,M,x)}this.setIndex(p),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bo=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new A,f=new A,p=[],_=[],y=[],m=[];for(let g=0;g<=n;g++){let z=[],k=g/n,d=0;g===0&&o===0?d=.5/t:g===n&&c===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){let x=M/t;h.x=-e*Math.cos(s+x*r)*Math.sin(o+k*a),h.y=e*Math.cos(o+k*a),h.z=e*Math.sin(s+x*r)*Math.sin(o+k*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(x+d,1-k),z.push(l++)}u.push(z)}for(let g=0;g<n;g++)for(let z=0;z<t;z++){let k=u[g][z+1],d=u[g][z],M=u[g+1][z],x=u[g+1][z+1];(g!==0||o>0)&&p.push(k,d,x),(g!==n-1||c<Math.PI)&&p.push(d,M,x)}this.setIndex(p),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Et=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Mc=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zc=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ty(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ny(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function jp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:r=e,a=2*t-n;break;case Hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bu:o=e,c=2*n-t;break;case Hu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,g=-f*m+2*f*y-f*_,z=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*_+1,k=(-1-p)*m+(1.5+p)*y+.5*_,d=p*m-p*y;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+z*o[l+M]+k*o[c+M]+d*o[h+M];return r}},bc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Cc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ty(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let _=0;_!==n;++_){let y=t[h+_];if(y!==t[f+_]||y!==t[p+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ps;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Is;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var Si=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Si.prototype.ValueTypeName="number";var Nc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends bn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Is;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="vector";var $o=class{constructor(e="",t=-1,n=[],s=Cp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(sy(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=ny(c);c=Dd(c,1,u),l=Dd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Si(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,_,y){if(p.length!==0){let m=[],g=[];jp(p,m,g,_),m.length!==0&&y.push(new h(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let y=0;y<f[_].morphTargets.length;y++)p[f[_].morphTargets[y]]=-1;for(let y in p){let m=[],g=[];for(let z=0;z!==f[_].morphTargets.length;++z){let k=f[_];m.push(k.time),g.push(k.morphTarget===y?1:0)}s.push(new Si(".morphTargetInfluence["+y+"]",m,g))}c=p.length*o}else{let p=".bones["+t[h].name+"]";n(zi,p+".position",f,"pos",s),n(Mi,p+".quaternion",f,"rot",s),n(zi,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function iy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Ho;case"quaternion":return Mi;case"bool":case"boolean":return Di;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iy(i.type);if(i.times===void 0){let t=[],n=[];jp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ec=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],_=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xp=new Ec,ki=class{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},th=class extends Error{constructor(e,t){super(e),this.response=t}},Yr=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ki[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0,y=0,m=new ReadableStream({start(g){z();function z(){h.read().then(({done:k,value:d})=>{if(k)g.close();else{y+=d.byteLength;let M=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:p});for(let x=0,O=u.length;x<O;x++){let N=u[x];N.onProgress&&N.onProgress(M)}g.enqueue(d),z()}},k=>{g.error(k)})}}});return new Response(m)}else throw new th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(_=>p.decode(_))}}}).then(l=>{xi.add(`file:${e}`,l);let u=Ki[e];delete Ki[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Ki[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=new WeakMap,Tc=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Gr.get(o);h===void 0&&(h=[],Gr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Ur("img");function c(){u(),t&&t(this);let h=Gr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),xi.remove(`image:${e}`);let f=Gr.get(this)||[];for(let p=0;p<f.length;p++){let _=f[p];_.onError&&_.onError(h)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ea=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new Ut,o=new Tc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qs=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yu=new De,Jd=new A,Bd=new A,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=class extends na{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ds=class extends Qs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hd=new De,Eo=new A,Zu=new A,ih=class extends na{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eo),Zu.copy(n.position),Zu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zu),n.updateMatrixWorld(),s.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd,n.coordinateSystem,n.reversedDepth)}},ia=class extends Qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pn=class extends Vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends na{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Qu=new WeakMap,sa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Qu.has(o)===!0)s&&s(Qu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qu.set(c,l),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zh="\\[\\]\\.:\\/",ry=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",oy="[^"+zh.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",kh),cy=/(WCOD+)?/.source.replace("WCOD",oy),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),hy=new RegExp("^"+ay+cy+ly+uy+"$"),fy=["material","materials","bones","map"],rh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(e){let t=hy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=rh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z0=new Float32Array(1);function bh(i,e,t,n){let s=dy(n);switch(t){case ph:return i*e;case Yc:return i*e/s.components*s.byteLength;case Zc:return i*e/s.components*s.byteLength;case mh:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case gh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Dc:return i*e*4/s.components*s.byteLength;case la:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:case $c:return Math.max(i,16)*Math.max(e,8)/4;case Jc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case yl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ol:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dy(i){switch(i){case ui:case uh:return{byteLength:1,components:1};case Dr:case hh:case Cn:return{byteLength:2,components:1};case Kc:case Fc:return{byteLength:2,components:4};case xs:case Xc:case Hn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gy(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<h.length;p++){let _=h[f],y=h[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let y=h[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var my=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_y=`#ifdef USE_ALPHAHASH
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
#endif`,yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oy=`#ifdef USE_AOMAP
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
#endif`,Sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,My=`#ifdef USE_BATCHING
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
#endif`,zy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,by=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ny=`#ifdef USE_IRIDESCENCE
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
#endif`,Ey=`#ifdef USE_BUMPMAP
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ry=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vy=`#define PI 3.141592653589793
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
} // validated`,Iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Py=`vec3 transformedNormal = objectNormal;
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
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qy=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ew=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iw=`#ifdef USE_GRADIENTMAP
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
}`,sw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ow=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aw=`uniform bool receiveShadow;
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
#endif`,cw=`#ifdef USE_ENVMAP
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
#endif`,lw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dw=`PhysicalMaterial material;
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
#endif`,pw=`struct PhysicalMaterial {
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
}`,gw=`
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
#endif`,mw=`#if defined( RE_IndirectDiffuse )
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
#endif`,_w=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ww=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ow=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zw=`#if defined( USE_POINTS_UV )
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
#endif`,kw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ew=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tw=`#ifdef USE_MORPHTARGETS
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
#endif`,Gw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ww=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Aw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rw=`#ifdef USE_NORMALMAP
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
#endif`,Vw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$w=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,yx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Lx=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:my,alphahash_pars_fragment:_y,alphamap_fragment:yy,alphamap_pars_fragment:wy,alphatest_fragment:xy,alphatest_pars_fragment:vy,aomap_fragment:Oy,aomap_pars_fragment:Sy,batching_pars_vertex:My,batching_vertex:zy,begin_vertex:ky,beginnormal_vertex:by,bsdfs:Cy,iridescence_fragment:Ny,bumpmap_pars_fragment:Ey,clipping_planes_fragment:Ty,clipping_planes_pars_fragment:Gy,clipping_planes_pars_vertex:Wy,clipping_planes_vertex:qy,color_fragment:Ay,color_pars_fragment:Uy,color_pars_vertex:Ly,color_vertex:Ry,common:Vy,cube_uv_reflection_fragment:Iy,defaultnormal_vertex:Py,displacementmap_pars_vertex:jy,displacementmap_vertex:Xy,emissivemap_fragment:Ky,emissivemap_pars_fragment:Fy,colorspace_fragment:Yy,colorspace_pars_fragment:Zy,envmap_fragment:Qy,envmap_common_pars_fragment:Dy,envmap_pars_fragment:Jy,envmap_pars_vertex:By,envmap_physical_pars_fragment:cw,envmap_vertex:Hy,fog_vertex:$y,fog_pars_vertex:ew,fog_fragment:tw,fog_pars_fragment:nw,gradientmap_pars_fragment:iw,lightmap_pars_fragment:sw,lights_lambert_fragment:rw,lights_lambert_pars_fragment:ow,lights_pars_begin:aw,lights_toon_fragment:lw,lights_toon_pars_fragment:uw,lights_phong_fragment:hw,lights_phong_pars_fragment:fw,lights_physical_fragment:dw,lights_physical_pars_fragment:pw,lights_fragment_begin:gw,lights_fragment_maps:mw,lights_fragment_end:_w,logdepthbuf_fragment:yw,logdepthbuf_pars_fragment:ww,logdepthbuf_pars_vertex:xw,logdepthbuf_vertex:vw,map_fragment:Ow,map_pars_fragment:Sw,map_particle_fragment:Mw,map_particle_pars_fragment:zw,metalnessmap_fragment:kw,metalnessmap_pars_fragment:bw,morphinstance_vertex:Cw,morphcolor_vertex:Nw,morphnormal_vertex:Ew,morphtarget_pars_vertex:Tw,morphtarget_vertex:Gw,normal_fragment_begin:Ww,normal_fragment_maps:qw,normal_pars_fragment:Aw,normal_pars_vertex:Uw,normal_vertex:Lw,normalmap_pars_fragment:Rw,clearcoat_normal_fragment_begin:Vw,clearcoat_normal_fragment_maps:Iw,clearcoat_pars_fragment:Pw,iridescence_pars_fragment:jw,opaque_fragment:Xw,packing:Kw,premultiplied_alpha_fragment:Fw,project_vertex:Yw,dithering_fragment:Zw,dithering_pars_fragment:Qw,roughnessmap_fragment:Dw,roughnessmap_pars_fragment:Jw,shadowmap_pars_fragment:Bw,shadowmap_pars_vertex:Hw,shadowmap_vertex:$w,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:cx,transmission_fragment:lx,transmission_pars_fragment:ux,uv_pars_fragment:hx,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:gx,background_frag:mx,backgroundCube_vert:_x,backgroundCube_frag:yx,cube_vert:wx,cube_frag:xx,depth_vert:vx,depth_frag:Ox,distanceRGBA_vert:Sx,distanceRGBA_frag:Mx,equirect_vert:zx,equirect_frag:kx,linedashed_vert:bx,linedashed_frag:Cx,meshbasic_vert:Nx,meshbasic_frag:Ex,meshlambert_vert:Tx,meshlambert_frag:Gx,meshmatcap_vert:Wx,meshmatcap_frag:qx,meshnormal_vert:Ax,meshnormal_frag:Ux,meshphong_vert:Lx,meshphong_frag:Rx,meshphysical_vert:Vx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:jx,points_vert:Xx,points_frag:Kx,shadow_vert:Fx,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:Qx},_e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ci={basic:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:mn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:mn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:mn([_e.points,_e.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:mn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:mn([_e.common,_e.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:mn([_e.sprite,_e.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:mn([_e.common,_e.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:mn([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ci.physical={uniforms:mn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ml={r:0,b:0,g:0},tr=new In,Dx=new De;function Jx(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function _(k){let d=k.isScene===!0?k.background:null;return d&&d.isTexture&&(d=(k.backgroundBlurriness>0?t:e).get(d)),d}function y(k){let d=!1,M=_(k);M===null?g(a,c):M&&M.isColor&&(g(M,1),d=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||d)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(k,d){let M=_(d);M&&(M.isCubeTexture||M.mapping===ca)?(u===void 0&&(u=new et(new vi(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:er(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(x,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),tr.copy(d.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(tr)),u.material.toneMapped=at.getTransfer(M.colorSpace)!==gt,(h!==M||f!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,p=i.toneMapping),u.layers.enableAll(),k.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new et(new pn(2,2),new Rt({name:"BackgroundMaterial",uniforms:er(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,p=i.toneMapping),l.layers.enableAll(),k.unshift(l,l.geometry,l.material,0,0,null))}function g(k,d){k.getRGB(Ml,Mh(i)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,d,o)}function z(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(k,d=1){a.set(k),c=d,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(k){c=k,g(a,c)},render:y,addToRenderList:m,dispose:z}}function Bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,E,W,K,F){let Q=!1,te=h(K,W,E);r!==te&&(r=te,l(r.object)),Q=p(w,K,W,F),Q&&_(w,K,W,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,d(w,E,W,K),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,E,W){let K=W.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let Q=F[E.id];Q===void 0&&(Q={},F[E.id]=Q);let te=Q[K];return te===void 0&&(te=f(c()),Q[K]=te),te}function f(w){let E=[],W=[],K=[];for(let F=0;F<t;F++)E[F]=0,W[F]=0,K[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:W,attributeDivisors:K,object:w,attributes:{},index:null}}function p(w,E,W,K){let F=r.attributes,Q=E.attributes,te=0,ae=W.getAttributes();for(let $ in ae)if(ae[$].location>=0){let ve=F[$],Te=Q[$];if(Te===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor)),ve===void 0||ve.attribute!==Te||Te&&ve.data!==Te.data)return!0;te++}return r.attributesNum!==te||r.index!==K}function _(w,E,W,K){let F={},Q=E.attributes,te=0,ae=W.getAttributes();for(let $ in ae)if(ae[$].location>=0){let ve=Q[$];ve===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor));let Te={};Te.attribute=ve,ve&&ve.data&&(Te.data=ve.data),F[$]=Te,te++}r.attributes=F,r.attributesNum=te,r.index=K}function y(){let w=r.newAttributes;for(let E=0,W=w.length;E<W;E++)w[E]=0}function m(w){g(w,0)}function g(w,E){let W=r.newAttributes,K=r.enabledAttributes,F=r.attributeDivisors;W[w]=1,K[w]===0&&(i.enableVertexAttribArray(w),K[w]=1),F[w]!==E&&(i.vertexAttribDivisor(w,E),F[w]=E)}function z(){let w=r.newAttributes,E=r.enabledAttributes;for(let W=0,K=E.length;W<K;W++)E[W]!==w[W]&&(i.disableVertexAttribArray(W),E[W]=0)}function k(w,E,W,K,F,Q,te){te===!0?i.vertexAttribIPointer(w,E,W,F,Q):i.vertexAttribPointer(w,E,W,K,F,Q)}function d(w,E,W,K){y();let F=K.attributes,Q=W.getAttributes(),te=E.defaultAttributeValues;for(let ae in Q){let $=Q[ae];if($.location>=0){let me=F[ae];if(me===void 0&&(ae==="instanceMatrix"&&w.instanceMatrix&&(me=w.instanceMatrix),ae==="instanceColor"&&w.instanceColor&&(me=w.instanceColor)),me!==void 0){let ve=me.normalized,Te=me.itemSize,He=e.get(me);if(He===void 0)continue;let dt=He.buffer,zt=He.type,ct=He.bytesPerElement,re=zt===i.INT||zt===i.UNSIGNED_INT||me.gpuType===Xc;if(me.isInterleavedBufferAttribute){let ce=me.data,ze=ce.stride,Xe=me.offset;if(ce.isInstancedInterleavedBuffer){for(let we=0;we<$.locationSize;we++)g($.location+we,ce.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<$.locationSize;we++)m($.location+we);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let we=0;we<$.locationSize;we++)k($.location+we,Te/$.locationSize,zt,ve,ze*ct,(Xe+Te/$.locationSize*we)*ct,re)}else{if(me.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)g($.location+ce,me.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ce=0;ce<$.locationSize;ce++)m($.location+ce);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let ce=0;ce<$.locationSize;ce++)k($.location+ce,Te/$.locationSize,zt,ve,Te*ct,Te/$.locationSize*ce*ct,re)}}else if(te!==void 0){let ve=te[ae];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv($.location,ve);break;case 3:i.vertexAttrib3fv($.location,ve);break;case 4:i.vertexAttrib4fv($.location,ve);break;default:i.vertexAttrib1fv($.location,ve)}}}}z()}function M(){N();for(let w in n){let E=n[w];for(let W in E){let K=E[W];for(let F in K)u(K[F].object),delete K[F];delete E[W]}delete n[w]}}function x(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let W in E){let K=E[W];for(let F in K)u(K[F].object),delete K[F];delete E[W]}delete n[w.id]}function O(w){for(let E in n){let W=n[E];if(W[w.id]===void 0)continue;let K=W[w.id];for(let F in K)u(K[F].object),delete K[F];delete W[w.id]}}function N(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:m,disableUnusedAttributes:z}}function Hx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let y=0;y<h;y++)_+=u[y]*f[y];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==Xn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){let N=O===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ui&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Hn&&!N)}function c(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),z=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),d=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:z,maxVaryings:k,maxFragmentUniforms:d,vertexTextures:M,maxSamples:x}}function ev(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yi,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let z=r?0:n,k=z*4,d=g.clippingState||null;c.value=d,d=u(_,f,k,p);for(let M=0;M!==k;++M)d[M]=t[M];g.clippingState=d,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=z}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,_){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,_!==!0||m===null){let g=p+y*4,z=f.matrixWorldInverse;a.getNormalMatrix(z),(m===null||m.length<g)&&(m=new Float32Array(g));for(let k=0,d=p;k!==y;++k,d+=4)o.copy(h[k]).applyMatrix4(z,a),o.normal.toArray(m,d),m[d+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function tv(i){let e=new WeakMap;function t(o,a){return a===Zr?o.mapping=Bs:a===Pc&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zr||a===Pc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var eo=4,Kp=[.125,.215,.35,.446,.526,.582],sr=20,Ch=new Pn,Fp=new We,Nh=null,Eh=0,Th=0,Gh=!1,ir=(1+Math.sqrt(5))/2,$r=1/ir,Yp=[new A(-ir,$r,0),new A(ir,$r,0),new A(-$r,0,ir),new A($r,0,ir),new A(0,ir,-$r),new A(0,ir,$r),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],nv=new A,no=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=nv}=r;Nh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Eh,Th),this._renderer.xr.enabled=Gh,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Cn,format:Xn,colorSpace:on,depthBuffer:!1},s=Zp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Ch)}_sceneToCubeUV(e,t,n,s,r){let c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Fp),h.toneMapping=$i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new Lt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new et(new vi,y),g=!1,z=e.background;z?z.isColor&&(y.color.copy(z),e.background=null,g=!0):(y.color.copy(Fp),g=!0);for(let k=0;k<6;k++){let d=k%3;d===0?(c.up.set(0,l[k],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[k],r.y,r.z)):d===1?(c.up.set(0,0,l[k]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[k],r.z)):(c.up.set(0,l[k],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[k]));let M=this._cubeSize;zl(s,d*M,k>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=z}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;zl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ch)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(s-r-1)%Yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*sr-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):sr;m>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);let g=[],z=0;for(let O=0;O<sr;++O){let N=O/y,v=Math.exp(-N*N/2);g.push(v),O===0?z+=v:O<m&&(z+=2*v)}for(let O=0;O<g.length;O++)g[O]=g[O]/z;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:k}=this;f.dTheta.value=_,f.mipInt.value=k-n;let d=this._sizeLods[s],M=3*d*(s>k-eo?s-k+eo:0),x=4*(this._cubeSize-d);zl(t,M,x,3*d,2*d),c.setRenderTarget(t),c.render(h,Ch)}};function iv(i){let e=[],t=[],n=[],s=i,r=i-eo+1+Kp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-eo?c=Kp[o-i+eo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,y=3,m=2,g=1,z=new Float32Array(y*_*p),k=new Float32Array(m*_*p),d=new Float32Array(g*_*p);for(let x=0;x<p;x++){let O=x%3*2/3-1,N=x>2?0:-1,v=[O,N,0,O+2/3,N,0,O+2/3,N+1,0,O,N,0,O+2/3,N+1,0,O,N+1,0];z.set(v,y*_*x),k.set(f,m*_*x);let w=[x,x,x,x,x,x];d.set(w,g*_*x)}let M=new lt;M.setAttribute("position",new St(z,y)),M.setAttribute("uv",new St(k,m)),M.setAttribute("faceIndex",new St(d,g)),e.push(M),s>eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zp(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function sv(i,e,t){let n=new Float32Array(sr),s=new A(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Qp(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Dp(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function rv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zr||c===Pc,u=c===Bs||c===Hs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new no(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new no(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ov(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function av(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,_=h.attributes.position,y=0;if(p!==null){let z=p.array;y=p.version;for(let k=0,d=z.length;k<d;k+=3){let M=z[k+0],x=z[k+1],O=z[k+2];f.push(M,x,x,O,O,M)}}else if(_!==void 0){let z=_.array;y=_.version;for(let k=0,d=z.length/3-1;k<d;k+=3){let M=k+0,x=k+1,O=k+2;f.push(M,x,x,O,O,M)}}else return;let m=new(Sh(f)?Ro:Lo)(f,1);m.version=y;let g=r.get(h);g&&e.remove(g),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function cv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),t.update(p,n,_))}function u(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let g=0;g<_;g++)m+=p[g];t.update(m,n,1)}function h(f,p,_,y){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,p[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,y,0,_);let g=0;for(let z=0;z<_;z++)g+=p[z]*y[z];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],z=a.morphAttributes.color||[],k=0;p===!0&&(k=1),_===!0&&(k=2),y===!0&&(k=3);let d=a.attributes.position.count*k,M=1;d>e.maxTextureSize&&(M=Math.ceil(d/e.maxTextureSize),d=e.maxTextureSize);let x=new Float32Array(d*M*4*h),O=new Ao(x,d,M,h);O.type=Hn,O.needsUpdate=!0;let N=k*4;for(let w=0;w<h;w++){let E=m[w],W=g[w],K=z[w],F=d*M*4*w;for(let Q=0;Q<E.count;Q++){let te=Q*N;p===!0&&(s.fromBufferAttribute(E,Q),x[F+te+0]=s.x,x[F+te+1]=s.y,x[F+te+2]=s.z,x[F+te+3]=0),_===!0&&(s.fromBufferAttribute(W,Q),x[F+te+4]=s.x,x[F+te+5]=s.y,x[F+te+6]=s.z,x[F+te+7]=0),y===!0&&(s.fromBufferAttribute(K,Q),x[F+te+8]=s.x,x[F+te+9]=s.y,x[F+te+10]=s.z,x[F+te+11]=K.itemSize===4?s.w:1)}}f={count:h,texture:O,size:new qe(d,M)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var pg=new Ut,Jp=new Zo(1,1),gg=new Ao,mg=new yc,_g=new Io,Bp=[],Hp=[],$p=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bp[s];if(r===void 0&&(r=new Float32Array(s),Bp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=Hp[e];t===void 0&&(t=new Int32Array(e),Hp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;tg.set(n),i.uniformMatrix2fv(this.addr,!1,tg),Ht(t,n)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;eg.set(n),i.uniformMatrix3fv(this.addr,!1,eg),Ht(t,n)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),Ht(t,n)}}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jp.compareFunction=wh,r=Jp):r=pg,t.setTexture2D(e||r,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mg,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_g,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gg,s)}function Tv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return gv;case 35674:return mv;case 35675:return _v;case 35676:return yv;case 5124:case 35670:return wv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return Ov;case 5125:return Sv;case 36294:return Mv;case 36295:return zv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Gv(i,e){i.uniform1fv(this.addr,e)}function Wv(i,e){let t=io(e,this.size,2);i.uniform2fv(this.addr,t)}function qv(i,e){let t=io(e,this.size,3);i.uniform3fv(this.addr,t)}function Av(i,e){let t=io(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){let t=io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lv(i,e){let t=io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rv(i,e){let t=io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vv(i,e){i.uniform1iv(this.addr,e)}function Iv(i,e){i.uniform2iv(this.addr,e)}function Pv(i,e){i.uniform3iv(this.addr,e)}function jv(i,e){i.uniform4iv(this.addr,e)}function Xv(i,e){i.uniform1uiv(this.addr,e)}function Kv(i,e){i.uniform2uiv(this.addr,e)}function Fv(i,e){i.uniform3uiv(this.addr,e)}function Yv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pg,r[o])}function Qv(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mg,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_g,r[o])}function Jv(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gg,r[o])}function Bv(i){switch(i){case 5126:return Gv;case 35664:return Wv;case 35665:return qv;case 35666:return Av;case 35674:return Uv;case 35675:return Lv;case 35676:return Rv;case 5124:case 35670:return Vv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return jv;case 5125:return Xv;case 36294:return Kv;case 36295:return Fv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Jv}}var qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function ng(i,e){i.seq.push(e),i.map[e.id]=e}function Hv(i,e,t){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ng(t,l===void 0?new qh(a,i,e):new Ah(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Uh(a),ng(t,h)),t=h}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Hv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ig(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $v=37297,eO=0;function tO(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sg=new $e;function nO(i){at._getMatrix(sg,at.workingColorSpace,i);let e=`mat3( ${sg.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Wo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tO(i.getShaderSource(e),a)}else return r}function iO(i,e){let t=nO(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sO(i,e){let t;switch(e){case vp:t="Linear";break;case Op:t="Reinhard";break;case Sp:t="Cineon";break;case Ic:t="ACESFilmic";break;case zp:t="AgX";break;case kp:t="Neutral";break;case Mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new A;function rO(){at.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oO(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function aO(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cO(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ga(i){return i!==""}function og(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ag(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lO=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(lO,hO)}var uO=new Map;function hO(i,e){let t=tt[e];if(t===void 0){let n=uO.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var fO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(i){return i.replace(fO,dO)}function dO(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function pO(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ra?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===oa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function gO(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case Hs:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mO(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function _O(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case wp:e="ENVMAP_BLENDING_MIX";break;case xp:e="ENVMAP_BLENDING_ADD";break}return e}function yO(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function wO(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=pO(t),l=gO(t),u=mO(t),h=_O(t),f=yO(t),p=oO(t),_=aO(r),y=s.createProgram(),m,g,z=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ga).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(m=[lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?tt.tonemapping_pars_fragment:"",t.toneMapping!==$i?sO("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,iO("linearToOutputTexel",t.outputColorSpace),rO(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=Lh(o),o=og(o,t),o=ag(o,t),a=Lh(a),a=og(a,t),a=ag(a,t),o=cg(o),a=cg(a),t.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let k=z+m+o,d=z+g+a,M=ig(s,s.VERTEX_SHADER,k),x=ig(s,s.FRAGMENT_SHADER,d);s.attachShader(y,M),s.attachShader(y,x),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function O(E){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(y)||"",K=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(x)||"",Q=W.trim(),te=K.trim(),ae=F.trim(),$=!0,me=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,M,x);else{let ve=rg(s,M,"vertex"),Te=rg(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+Q+`
`+ve+`
`+Te)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(te===""||ae==="")&&(me=!1);me&&(E.diagnostics={runnable:$,programLog:Q,vertexShader:{log:te,prefix:m},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(M),s.deleteShader(x),N=new to(s,y),v=cO(s,y)}let N;this.getUniforms=function(){return N===void 0&&O(this),N};let v;this.getAttributes=function(){return v===void 0&&O(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,$v)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eO++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=x,this}var xO=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=xO++,this.code=e,this.usedTimes=0}};function vO(i,e,t,n,s,r,o){let a=new Uo,c=new Rh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,E,W,K){let F=W.fog,Q=K.geometry,te=v.isMeshStandardMaterial?W.environment:null,ae=(v.isMeshStandardMaterial?t:e).get(v.envMap||te),$=ae&&ae.mapping===ca?ae.image.height:null,me=_[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Te=ve!==void 0?ve.length:0,He=0;Q.morphAttributes.position!==void 0&&(He=1),Q.morphAttributes.normal!==void 0&&(He=2),Q.morphAttributes.color!==void 0&&(He=3);let dt,zt,ct,re;if(me){let xe=Ci[me];dt=xe.vertexShader,zt=xe.fragmentShader}else dt=v.vertexShader,zt=v.fragmentShader,c.update(v),ct=c.getVertexShaderID(v),re=c.getFragmentShaderID(v);let ce=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Xe=K.isInstancedMesh===!0,we=K.isBatchedMesh===!0,Ve=!!v.map,kt=!!v.matcap,q=!!ae,vt=!!v.aoMap,Ye=!!v.lightMap,Ie=!!v.bumpMap,Ce=!!v.normalMap,Ot=!!v.displacementMap,Ne=!!v.emissiveMap,Je=!!v.metalnessMap,It=!!v.roughnessMap,bt=v.anisotropy>0,T=v.clearcoat>0,S=v.dispersion>0,Y=v.iridescence>0,ne=v.sheen>0,ue=v.transmission>0,ee=bt&&!!v.anisotropyMap,Ge=T&&!!v.clearcoatMap,ge=T&&!!v.clearcoatNormalMap,ke=T&&!!v.clearcoatRoughnessMap,be=Y&&!!v.iridescenceMap,G=Y&&!!v.iridescenceThicknessMap,U=ne&&!!v.sheenColorMap,oe=ne&&!!v.sheenRoughnessMap,D=!!v.specularMap,Z=!!v.specularColorMap,le=!!v.specularIntensityMap,C=ue&&!!v.transmissionMap,B=ue&&!!v.thicknessMap,X=!!v.gradientMap,se=!!v.alphaMap,I=v.alphaTest>0,j=!!v.alphaHash,ie=!!v.extensions,de=$i;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(de=i.toneMapping);let Oe={shaderID:me,shaderType:v.type,shaderName:v.name,vertexShader:dt,fragmentShader:zt,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:we,batchingColor:we&&K._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&K.instanceColor!==null,instancingMorph:Xe&&K.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:on,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:kt,envMap:q,envMapMode:q&&ae.mapping,envMapCubeUVHeight:$,aoMap:vt,lightMap:Ye,bumpMap:Ie,normalMap:Ce,displacementMap:f&&Ot,emissiveMap:Ne,normalMapObjectSpace:Ce&&v.normalMapType===Tp,normalMapTangentSpace:Ce&&v.normalMapType===yh,metalnessMap:Je,roughnessMap:It,anisotropy:bt,anisotropyMap:ee,clearcoat:T,clearcoatMap:Ge,clearcoatNormalMap:ge,clearcoatRoughnessMap:ke,dispersion:S,iridescence:Y,iridescenceMap:be,iridescenceThicknessMap:G,sheen:ne,sheenColorMap:U,sheenRoughnessMap:oe,specularMap:D,specularColorMap:Z,specularIntensityMap:le,transmission:ue,transmissionMap:C,thicknessMap:B,gradientMap:X,opaque:v.transparent===!1&&v.blending===Rs&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:I,alphaHash:j,combine:v.combine,mapUv:Ve&&y(v.map.channel),aoMapUv:vt&&y(v.aoMap.channel),lightMapUv:Ye&&y(v.lightMap.channel),bumpMapUv:Ie&&y(v.bumpMap.channel),normalMapUv:Ce&&y(v.normalMap.channel),displacementMapUv:Ot&&y(v.displacementMap.channel),emissiveMapUv:Ne&&y(v.emissiveMap.channel),metalnessMapUv:Je&&y(v.metalnessMap.channel),roughnessMapUv:It&&y(v.roughnessMap.channel),anisotropyMapUv:ee&&y(v.anisotropyMap.channel),clearcoatMapUv:Ge&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:ge&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:G&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:U&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(v.sheenRoughnessMap.channel),specularMapUv:D&&y(v.specularMap.channel),specularColorMapUv:Z&&y(v.specularColorMap.channel),specularIntensityMapUv:le&&y(v.specularIntensityMap.channel),transmissionMapUv:C&&y(v.transmissionMap.channel),thicknessMapUv:B&&y(v.thicknessMap.channel),alphaMapUv:se&&y(v.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ce||bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Q.attributes.uv&&(Ve||se),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ze,skinning:K.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:He,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===gt,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gn,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function g(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)w.push(E),w.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(z(w,v),k(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function z(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function k(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function d(v){let w=_[v.type],E;if(w){let W=Ci[w];E=pa.clone(W.uniforms)}else E=v.uniforms;return E}function M(v,w){let E;for(let W=0,K=u.length;W<K;W++){let F=u[W];if(F.cacheKey===w){E=F,++E.usedTimes;break}}return E===void 0&&(E=new wO(i,w,v,r),u.push(E)),E}function x(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function O(v){c.remove(v)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:d,acquireProgram:M,releaseProgram:x,releaseShaderCache:O,programs:u,dispose:N}}function OO(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function SO(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,p,_,y,m){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:f,material:p,groupOrder:_,renderOrder:h.renderOrder,z:y,group:m},i[e]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=p,g.groupOrder=_,g.renderOrder=h.renderOrder,g.z=y,g.group=m),e++,g}function a(h,f,p,_,y,m){let g=o(h,f,p,_,y,m);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):t.push(g)}function c(h,f,p,_,y,m){let g=o(h,f,p,_,y,m);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function l(h,f){t.length>1&&t.sort(h||SO),n.length>1&&n.sort(f||ug),s.length>1&&s.sort(f||ug)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function MO(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hg,i.set(n,[o])):s>=r.length?(o=new hg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zO(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new We};break;case"SpotLight":t={position:new A,direction:new A,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function kO(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bO=0;function CO(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function NO(i){let e=new zO,t=kO(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new De,o=new De;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,_=0,y=0,m=0,g=0,z=0,k=0,d=0,M=0,x=0,O=0;l.sort(CO);for(let v=0,w=l.length;v<w;v++){let E=l[v],W=E.color,K=E.intensity,F=E.distance,Q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=W.r*K,h+=W.g*K,f+=W.b*K;else if(E.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(E.sh.coefficients[te],K);O++}else if(E.isDirectionalLight){let te=e.get(E);if(te.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ae=E.shadow,$=t.get(E);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=E.shadow.matrix,z++}n.directional[p]=te,p++}else if(E.isSpotLight){let te=e.get(E);te.position.setFromMatrixPosition(E.matrixWorld),te.color.copy(W).multiplyScalar(K),te.distance=F,te.coneCos=Math.cos(E.angle),te.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),te.decay=E.decay,n.spot[y]=te;let ae=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,ae.updateMatrices(E),E.castShadow&&x++),n.spotLightMatrix[y]=ae.matrix,E.castShadow){let $=t.get(E);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=Q,d++}y++}else if(E.isRectAreaLight){let te=e.get(E);te.color.copy(W).multiplyScalar(K),te.halfWidth.set(E.width*.5,0,0),te.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=te,m++}else if(E.isPointLight){let te=e.get(E);if(te.color.copy(E.color).multiplyScalar(E.intensity),te.distance=E.distance,te.decay=E.decay,E.castShadow){let ae=E.shadow,$=t.get(E);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,$.shadowCameraNear=ae.camera.near,$.shadowCameraFar=ae.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=E.shadow.matrix,k++}n.point[_]=te,_++}else if(E.isHemisphereLight){let te=e.get(E);te.skyColor.copy(E.color).multiplyScalar(K),te.groundColor.copy(E.groundColor).multiplyScalar(K),n.hemi[g]=te,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==p||N.pointLength!==_||N.spotLength!==y||N.rectAreaLength!==m||N.hemiLength!==g||N.numDirectionalShadows!==z||N.numPointShadows!==k||N.numSpotShadows!==d||N.numSpotMaps!==M||N.numLightProbes!==O)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.pointShadow.length=k,n.pointShadowMap.length=k,n.spotShadow.length=d,n.spotShadowMap.length=d,n.directionalShadowMatrix.length=z,n.pointShadowMatrix.length=k,n.spotLightMatrix.length=d+M-x,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=O,N.directionalLength=p,N.pointLength=_,N.spotLength=y,N.rectAreaLength=m,N.hemiLength=g,N.numDirectionalShadows=z,N.numPointShadows=k,N.numSpotShadows=d,N.numSpotMaps=M,N.numLightProbes=O,n.version=bO++)}function c(l,u){let h=0,f=0,p=0,_=0,y=0,m=u.matrixWorldInverse;for(let g=0,z=l.length;g<z;g++){let k=l[g];if(k.isDirectionalLight){let d=n.directional[h];d.direction.setFromMatrixPosition(k.matrixWorld),s.setFromMatrixPosition(k.target.matrixWorld),d.direction.sub(s),d.direction.transformDirection(m),h++}else if(k.isSpotLight){let d=n.spot[p];d.position.setFromMatrixPosition(k.matrixWorld),d.position.applyMatrix4(m),d.direction.setFromMatrixPosition(k.matrixWorld),s.setFromMatrixPosition(k.target.matrixWorld),d.direction.sub(s),d.direction.transformDirection(m),p++}else if(k.isRectAreaLight){let d=n.rectArea[_];d.position.setFromMatrixPosition(k.matrixWorld),d.position.applyMatrix4(m),o.identity(),r.copy(k.matrixWorld),r.premultiply(m),o.extractRotation(r),d.halfWidth.set(k.width*.5,0,0),d.halfHeight.set(0,k.height*.5,0),d.halfWidth.applyMatrix4(o),d.halfHeight.applyMatrix4(o),_++}else if(k.isPointLight){let d=n.point[f];d.position.setFromMatrixPosition(k.matrixWorld),d.position.applyMatrix4(m),f++}else if(k.isHemisphereLight){let d=n.hemi[y];d.direction.setFromMatrixPosition(k.matrixWorld),d.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function fg(i){let e=new NO(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function EO(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fg(i),e.set(s,[a])):r>=o.length?(a=new fg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var TO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GO=`uniform sampler2D shadow_pass;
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
}`;function WO(i,e,t){let n=new Xr,s=new qe,r=new qe,o=new ht,a=new Mc({depthPacking:Ep}),c=new zc,l={},u=t.maxTextureSize,h={[li]:an,[an]:li,[gn]:gn},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:TO,fragmentShader:GO}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new lt;_.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new et(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let g=this.type;this.render=function(x,O,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;let v=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Hi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let K=g!==bi&&this.type===bi,F=g===bi&&this.type!==bi;for(let Q=0,te=x.length;Q<te;Q++){let ae=x[Q],$=ae.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let me=$.getFrameExtents();if(s.multiply(me),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,$.mapSize.y=r.y)),$.map===null||K===!0||F===!0){let Te=this.type!==bi?{minFilter:rn,magFilter:rn}:{};$.map!==null&&$.map.dispose(),$.map=new tn(s.x,s.y,Te),$.map.texture.name=ae.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ve=$.getViewportCount();for(let Te=0;Te<ve;Te++){let He=$.getViewport(Te);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),W.viewport(o),$.updateMatrices(ae,Te),n=$.getFrustum(),d(O,N,$.camera,ae,this.type)}$.isPointLightShadow!==!0&&this.type===bi&&z($,N),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(v,w,E)};function z(x,O){let N=e.update(y);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new tn(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(O,null,N,f,y,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(O,null,N,p,y,null)}function k(x,O,N,v){let w=null,E=N.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(E!==void 0)w=E;else if(w=N.isPointLight===!0?c:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let W=w.uuid,K=O.uuid,F=l[W];F===void 0&&(F={},l[W]=F);let Q=F[K];Q===void 0&&(Q=w.clone(),F[K]=Q,O.addEventListener("dispose",M)),w=Q}if(w.visible=O.visible,w.wireframe=O.wireframe,v===bi?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:h[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let W=i.properties.get(w);W.light=N}return w}function d(x,O,N,v,w){if(x.visible===!1)return;if(x.layers.test(O.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&w===bi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,x.matrixWorld);let K=e.update(x),F=x.material;if(Array.isArray(F)){let Q=K.groups;for(let te=0,ae=Q.length;te<ae;te++){let $=Q[te],me=F[$.materialIndex];if(me&&me.visible){let ve=k(x,me,v,w);x.onBeforeShadow(i,x,O,N,K,ve,$),i.renderBufferDirect(N,null,K,ve,x,$),x.onAfterShadow(i,x,O,N,K,ve,$)}}}else if(F.visible){let Q=k(x,F,v,w);x.onBeforeShadow(i,x,O,N,K,Q,null),i.renderBufferDirect(N,null,K,Q,x,null),x.onAfterShadow(i,x,O,N,K,Q,null)}}let W=x.children;for(let K=0,F=W.length;K<F;K++)d(W[K],O,N,v,w)}function M(x){x.target.removeEventListener("dispose",M);for(let N in l){let v=l[N],w=x.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}var qO={[Wc]:qc,[Ac]:Rc,[Uc]:Vc,[Vs]:Lc,[qc]:Wc,[Rc]:Ac,[Vc]:Uc,[Lc]:Vs};function AO(i,e){function t(){let C=!1,B=new ht,X=null,se=new ht(0,0,0,0);return{setMask:function(I){X!==I&&!C&&(i.colorMask(I,I,I,I),X=I)},setLocked:function(I){C=I},setClear:function(I,j,ie,de,Oe){Oe===!0&&(I*=de,j*=de,ie*=de),B.set(I,j,ie,de),se.equals(B)===!1&&(i.clearColor(I,j,ie,de),se.copy(B))},reset:function(){C=!1,X=null,se.set(-1,0,0,0)}}}function n(){let C=!1,B=!1,X=null,se=null,I=null;return{setReversed:function(j){if(B!==j){let ie=e.get("EXT_clip_control");j?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),B=j;let de=I;I=null,this.setClear(de)}},getReversed:function(){return B},setTest:function(j){j?ce(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(j){X!==j&&!C&&(i.depthMask(j),X=j)},setFunc:function(j){if(B&&(j=qO[j]),se!==j){switch(j){case Wc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Uc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=j}},setLocked:function(j){C=j},setClear:function(j){I!==j&&(B&&(j=1-j),i.clearDepth(j),I=j)},reset:function(){C=!1,X=null,se=null,I=null,B=!1}}}function s(){let C=!1,B=null,X=null,se=null,I=null,j=null,ie=null,de=null,Oe=null;return{setTest:function(xe){C||(xe?ce(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(xe){B!==xe&&!C&&(i.stencilMask(xe),B=xe)},setFunc:function(xe,nt,it){(X!==xe||se!==nt||I!==it)&&(i.stencilFunc(xe,nt,it),X=xe,se=nt,I=it)},setOp:function(xe,nt,it){(j!==xe||ie!==nt||de!==it)&&(i.stencilOp(xe,nt,it),j=xe,ie=nt,de=it)},setLocked:function(xe){C=xe},setClear:function(xe){Oe!==xe&&(i.clearStencil(xe),Oe=xe)},reset:function(){C=!1,B=null,X=null,se=null,I=null,j=null,ie=null,de=null,Oe=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],_=null,y=!1,m=null,g=null,z=null,k=null,d=null,M=null,x=null,O=new We(0,0,0),N=0,v=!1,w=null,E=null,W=null,K=null,F=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ae=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),te=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),te=ae>=2);let me=null,ve={},Te=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),dt=new ht().fromArray(Te),zt=new ht().fromArray(He);function ct(C,B,X,se){let I=new Uint8Array(4),j=i.createTexture();i.bindTexture(C,j),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<X;ie++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(B+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return j}let re={};re[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Vs),Ie(!1),Ce(oh),ce(i.CULL_FACE),vt(Hi);function ce(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function ze(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Xe(C,B){return h[C]!==B?(i.bindFramebuffer(C,B),h[C]=B,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=B),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=B),!0):!1}function we(C,B){let X=p,se=!1;if(C){X=f.get(B),X===void 0&&(X=[],f.set(B,X));let I=C.textures;if(X.length!==I.length||X[0]!==i.COLOR_ATTACHMENT0){for(let j=0,ie=I.length;j<ie;j++)X[j]=i.COLOR_ATTACHMENT0+j;X.length=I.length,se=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,se=!0);se&&i.drawBuffers(X)}function Ve(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let kt={[_s]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};kt[sp]=i.MIN,kt[rp]=i.MAX;let q={[op]:i.ZERO,[ap]:i.ONE,[cp]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[fp]:i.DST_COLOR,[up]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[_p]:i.CONSTANT_ALPHA,[yp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,B,X,se,I,j,ie,de,Oe,xe){if(C===Hi){y===!0&&(ze(i.BLEND),y=!1);return}if(y===!1&&(ce(i.BLEND),y=!0),C!==tp){if(C!==m||xe!==v){if((g!==_s||d!==_s)&&(i.blendEquation(i.FUNC_ADD),g=_s,d=_s),xe)switch(C){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case aa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case aa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}z=null,k=null,M=null,x=null,O.set(0,0,0),N=0,m=C,v=xe}return}I=I||B,j=j||X,ie=ie||se,(B!==g||I!==d)&&(i.blendEquationSeparate(kt[B],kt[I]),g=B,d=I),(X!==z||se!==k||j!==M||ie!==x)&&(i.blendFuncSeparate(q[X],q[se],q[j],q[ie]),z=X,k=se,M=j,x=ie),(de.equals(O)===!1||Oe!==N)&&(i.blendColor(de.r,de.g,de.b,Oe),O.copy(de),N=Oe),m=C,v=!1}function Ye(C,B){C.side===gn?ze(i.CULL_FACE):ce(i.CULL_FACE);let X=C.side===an;B&&(X=!X),Ie(X),C.blending===Rs&&C.transparent===!1?vt(Hi):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let se=C.stencilWrite;a.setTest(se),se&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(C){w!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),w=C)}function Ce(C){C!==$d?(ce(i.CULL_FACE),C!==E&&(C===oh?i.cullFace(i.BACK):C===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),E=C}function Ot(C){C!==W&&(te&&i.lineWidth(C),W=C)}function Ne(C,B,X){C?(ce(i.POLYGON_OFFSET_FILL),(K!==B||F!==X)&&(i.polygonOffset(B,X),K=B,F=X)):ze(i.POLYGON_OFFSET_FILL)}function Je(C){C?ce(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function It(C){C===void 0&&(C=i.TEXTURE0+Q-1),me!==C&&(i.activeTexture(C),me=C)}function bt(C,B,X){X===void 0&&(me===null?X=i.TEXTURE0+Q-1:X=me);let se=ve[X];se===void 0&&(se={type:void 0,texture:void 0},ve[X]=se),(se.type!==C||se.texture!==B)&&(me!==X&&(i.activeTexture(X),me=X),i.bindTexture(C,B||re[C]),se.type=C,se.texture=B)}function T(){let C=ve[me];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ne(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ue(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ge(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ke(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function be(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function G(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function U(C){dt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),dt.copy(C))}function oe(C){zt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),zt.copy(C))}function D(C,B){let X=l.get(B);X===void 0&&(X=new WeakMap,l.set(B,X));let se=X.get(C);se===void 0&&(se=i.getUniformBlockIndex(B,C.name),X.set(C,se))}function Z(C,B){let se=l.get(B).get(C);c.get(B)!==se&&(i.uniformBlockBinding(B,se,C.__bindingPointIndex),c.set(B,se))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,ve={},h={},f=new WeakMap,p=[],_=null,y=!1,m=null,g=null,z=null,k=null,d=null,M=null,x=null,O=new We(0,0,0),N=0,v=!1,w=null,E=null,W=null,K=null,F=null,dt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:ze,bindFramebuffer:Xe,drawBuffers:we,useProgram:Ve,setBlending:vt,setMaterial:Ye,setFlipSided:Ie,setCullFace:Ce,setLineWidth:Ot,setPolygonOffset:Ne,setScissorTest:Je,activeTexture:It,bindTexture:bt,unbindTexture:T,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:be,texImage3D:G,updateUBOMapping:D,uniformBlockBinding:Z,texStorage2D:ge,texStorage3D:ke,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ge,scissor:U,viewport:oe,reset:le}}function UO(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,S){return p?new OffscreenCanvas(T,S):Ur("canvas")}function y(T,S,Y){let ne=1,ue=bt(T);if((ue.width>Y||ue.height>Y)&&(ne=Y/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ee=Math.floor(ne*ue.width),Ge=Math.floor(ne*ue.height);h===void 0&&(h=_(ee,Ge));let ge=S?_(ee,Ge):h;return ge.width=ee,ge.height=Ge,ge.getContext("2d").drawImage(T,0,0,ee,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+Ge+")."),ge}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),T;return T}function m(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function z(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function k(T,S,Y,ne,ue=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=S;if(S===i.RED&&(Y===i.FLOAT&&(ee=i.R32F),Y===i.HALF_FLOAT&&(ee=i.R16F),Y===i.UNSIGNED_BYTE&&(ee=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.R8UI),Y===i.UNSIGNED_SHORT&&(ee=i.R16UI),Y===i.UNSIGNED_INT&&(ee=i.R32UI),Y===i.BYTE&&(ee=i.R8I),Y===i.SHORT&&(ee=i.R16I),Y===i.INT&&(ee=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(ee=i.RG32F),Y===i.HALF_FLOAT&&(ee=i.RG16F),Y===i.UNSIGNED_BYTE&&(ee=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RG16UI),Y===i.UNSIGNED_INT&&(ee=i.RG32UI),Y===i.BYTE&&(ee=i.RG8I),Y===i.SHORT&&(ee=i.RG16I),Y===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),Y===i.UNSIGNED_INT&&(ee=i.RGB32UI),Y===i.BYTE&&(ee=i.RGB8I),Y===i.SHORT&&(ee=i.RGB16I),Y===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ee=i.RGBA32UI),Y===i.BYTE&&(ee=i.RGBA8I),Y===i.SHORT&&(ee=i.RGBA16I),Y===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let Ge=ue?Wo:at.getTransfer(ne);Y===i.FLOAT&&(ee=i.RGBA32F),Y===i.HALF_FLOAT&&(ee=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ee=Ge===gt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function d(T,S){let Y;return T?S===null||S===xs||S===Jr?Y=i.DEPTH24_STENCIL8:S===Hn?Y=i.DEPTH32F_STENCIL8:S===Dr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xs||S===Jr?Y=i.DEPTH_COMPONENT24:S===Hn?Y=i.DEPTH_COMPONENT32F:S===Dr&&(Y=i.DEPTH_COMPONENT16),Y}function M(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==rn&&T.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function x(T){let S=T.target;S.removeEventListener("dispose",x),N(S),S.isVideoTexture&&u.delete(S)}function O(T){let S=T.target;S.removeEventListener("dispose",O),w(S)}function N(T){let S=n.get(T);if(S.__webglInit===void 0)return;let Y=T.source,ne=f.get(Y);if(ne){let ue=ne[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&v(T),Object.keys(ne).length===0&&f.delete(Y)}n.remove(T)}function v(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let Y=T.source,ne=f.get(Y);delete ne[S.__cacheKey],o.memory.textures--}function w(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let ue=0;ue<S.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[ne]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=T.textures;for(let ne=0,ue=Y.length;ne<ue;ne++){let ee=n.get(Y[ne]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(Y[ne])}n.remove(T)}let E=0;function W(){E=0}function K(){let T=E;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),E+=1,T}function F(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Q(T,S){let Y=n.get(T);if(T.isVideoTexture&&Je(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&Y.__version!==T.version){let ne=T.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(Y,T,S);return}}else T.isExternalTexture&&(Y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function te(T,S){let Y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){re(Y,T,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function ae(T,S){let Y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){re(Y,T,S);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function $(T,S){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){ce(Y,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let me={[Sn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},ve={[rn]:i.NEAREST,[jc]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Te={[Gp]:i.NEVER,[Rp]:i.ALWAYS,[Wp]:i.LESS,[wh]:i.LEQUAL,[qp]:i.EQUAL,[Lp]:i.GEQUAL,[Ap]:i.GREATER,[Up]:i.NOTEQUAL};function He(T,S){if(S.type===Hn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Jt||S.magFilter===Qr||S.magFilter===$s||S.magFilter===jn||S.minFilter===Jt||S.minFilter===Qr||S.minFilter===$s||S.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,me[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ve[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ve[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==$s&&S.minFilter!==jn||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function dt(T,S){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",x));let ne=S.source,ue=f.get(ne);ue===void 0&&(ue={},f.set(ne,ue));let ee=F(S);if(ee!==T.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ue[ee].usedTimes++;let Ge=ue[T.__cacheKey];Ge!==void 0&&(ue[T.__cacheKey].usedTimes--,Ge.usedTimes===0&&v(S)),T.__cacheKey=ee,T.__webglTexture=ue[ee].texture}return Y}function zt(T,S,Y){return Math.floor(Math.floor(T/Y)/S)}function ct(T,S,Y,ne){let ee=T.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,ne,S.data);else{ee.sort((G,U)=>G.start-U.start);let Ge=0;for(let G=1;G<ee.length;G++){let U=ee[Ge],oe=ee[G],D=U.start+U.count,Z=zt(oe.start,S.width,4),le=zt(U.start,S.width,4);oe.start<=D+1&&Z===le&&zt(oe.start+oe.count-1,S.width,4)===Z?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++Ge,ee[Ge]=oe)}ee.length=Ge+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let G=0,U=ee.length;G<U;G++){let oe=ee[G],D=Math.floor(oe.start/4),Z=Math.ceil(oe.count/4),le=D%S.width,C=Math.floor(D/S.width),B=Z,X=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,le,C,B,X,Y,ne,S.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function re(T,S,Y){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);let ue=dt(T,S),ee=S.source;t.bindTexture(ne,T.__webglTexture,i.TEXTURE0+Y);let Ge=n.get(ee);if(ee.version!==Ge.__version||ue===!0){t.activeTexture(i.TEXTURE0+Y);let ge=at.getPrimaries(at.workingColorSpace),ke=S.colorSpace===hi?null:at.getPrimaries(S.colorSpace),be=S.colorSpace===hi||ge===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let G=y(S.image,!1,s.maxTextureSize);G=It(S,G);let U=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),D=k(S.internalFormat,U,oe,S.colorSpace,S.isVideoTexture);He(ne,S);let Z,le=S.mipmaps,C=S.isVideoTexture!==!0,B=Ge.__version===void 0||ue===!0,X=ee.dataReady,se=M(S,G);if(S.isDepthTexture)D=d(S.format===Br,S.type),B&&(C?t.texStorage2D(i.TEXTURE_2D,1,D,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,D,G.width,G.height,0,U,oe,null));else if(S.isDataTexture)if(le.length>0){C&&B&&t.texStorage2D(i.TEXTURE_2D,se,D,le[0].width,le[0].height);for(let I=0,j=le.length;I<j;I++)Z=le[I],C?X&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,U,oe,Z.data):t.texImage2D(i.TEXTURE_2D,I,D,Z.width,Z.height,0,U,oe,Z.data);S.generateMipmaps=!1}else C?(B&&t.texStorage2D(i.TEXTURE_2D,se,D,G.width,G.height),X&&ct(S,G,U,oe)):t.texImage2D(i.TEXTURE_2D,0,D,G.width,G.height,0,U,oe,G.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){C&&B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,D,le[0].width,le[0].height,G.depth);for(let I=0,j=le.length;I<j;I++)if(Z=le[I],S.format!==Xn)if(U!==null)if(C){if(X)if(S.layerUpdates.size>0){let ie=bh(Z.width,Z.height,S.format,S.type);for(let de of S.layerUpdates){let Oe=Z.data.subarray(de*ie/Z.data.BYTES_PER_ELEMENT,(de+1)*ie/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,de,Z.width,Z.height,1,U,Oe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Z.width,Z.height,G.depth,U,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,D,Z.width,Z.height,G.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Z.width,Z.height,G.depth,U,oe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,D,Z.width,Z.height,G.depth,0,U,oe,Z.data)}else{C&&B&&t.texStorage2D(i.TEXTURE_2D,se,D,le[0].width,le[0].height);for(let I=0,j=le.length;I<j;I++)Z=le[I],S.format!==Xn?U!==null?C?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,U,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,I,D,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?X&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Z.width,Z.height,U,oe,Z.data):t.texImage2D(i.TEXTURE_2D,I,D,Z.width,Z.height,0,U,oe,Z.data)}else if(S.isDataArrayTexture)if(C){if(B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,D,G.width,G.height,G.depth),X)if(S.layerUpdates.size>0){let I=bh(G.width,G.height,S.format,S.type);for(let j of S.layerUpdates){let ie=G.data.subarray(j*I/G.data.BYTES_PER_ELEMENT,(j+1)*I/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,G.width,G.height,1,U,oe,ie)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,U,oe,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,G.width,G.height,G.depth,0,U,oe,G.data);else if(S.isData3DTexture)C?(B&&t.texStorage3D(i.TEXTURE_3D,se,D,G.width,G.height,G.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,U,oe,G.data)):t.texImage3D(i.TEXTURE_3D,0,D,G.width,G.height,G.depth,0,U,oe,G.data);else if(S.isFramebufferTexture){if(B)if(C)t.texStorage2D(i.TEXTURE_2D,se,D,G.width,G.height);else{let I=G.width,j=G.height;for(let ie=0;ie<se;ie++)t.texImage2D(i.TEXTURE_2D,ie,D,I,j,0,U,oe,null),I>>=1,j>>=1}}else if(le.length>0){if(C&&B){let I=bt(le[0]);t.texStorage2D(i.TEXTURE_2D,se,D,I.width,I.height)}for(let I=0,j=le.length;I<j;I++)Z=le[I],C?X&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,U,oe,Z):t.texImage2D(i.TEXTURE_2D,I,D,U,oe,Z);S.generateMipmaps=!1}else if(C){if(B){let I=bt(G);t.texStorage2D(i.TEXTURE_2D,se,D,I.width,I.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,oe,G)}else t.texImage2D(i.TEXTURE_2D,0,D,U,oe,G);m(S)&&g(ne),Ge.__version=ee.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ce(T,S,Y){if(S.image.length!==6)return;let ne=dt(T,S),ue=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let ee=n.get(ue);if(ue.version!==ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+Y);let Ge=at.getPrimaries(at.workingColorSpace),ge=S.colorSpace===hi?null:at.getPrimaries(S.colorSpace),ke=S.colorSpace===hi||Ge===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,U=[];for(let j=0;j<6;j++)!be&&!G?U[j]=y(S.image[j],!0,s.maxCubemapSize):U[j]=G?S.image[j].image:S.image[j],U[j]=It(S,U[j]);let oe=U[0],D=r.convert(S.format,S.colorSpace),Z=r.convert(S.type),le=k(S.internalFormat,D,Z,S.colorSpace),C=S.isVideoTexture!==!0,B=ee.__version===void 0||ne===!0,X=ue.dataReady,se=M(S,oe);He(i.TEXTURE_CUBE_MAP,S);let I;if(be){C&&B&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,le,oe.width,oe.height);for(let j=0;j<6;j++){I=U[j].mipmaps;for(let ie=0;ie<I.length;ie++){let de=I[ie];S.format!==Xn?D!==null?C?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie,0,0,de.width,de.height,D,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie,le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie,0,0,de.width,de.height,D,Z,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie,le,de.width,de.height,0,D,Z,de.data)}}}else{if(I=S.mipmaps,C&&B){I.length>0&&se++;let j=bt(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,le,j.width,j.height)}for(let j=0;j<6;j++)if(G){C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,U[j].width,U[j].height,D,Z,U[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,le,U[j].width,U[j].height,0,D,Z,U[j].data);for(let ie=0;ie<I.length;ie++){let Oe=I[ie].image[j].image;C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie+1,0,0,Oe.width,Oe.height,D,Z,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie+1,le,Oe.width,Oe.height,0,D,Z,Oe.data)}}else{C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,D,Z,U[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,le,D,Z,U[j]);for(let ie=0;ie<I.length;ie++){let de=I[ie];C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie+1,0,0,D,Z,de.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie+1,le,D,Z,de.image[j])}}}m(S)&&g(i.TEXTURE_CUBE_MAP),ee.__version=ue.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ze(T,S,Y,ne,ue,ee){let Ge=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),ke=k(Y.internalFormat,Ge,ge,Y.colorSpace),be=n.get(S),G=n.get(Y);if(G.__renderTarget=S,!be.__hasExternalTextures){let U=Math.max(1,S.width>>ee),oe=Math.max(1,S.height>>ee);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ee,ke,U,oe,S.depth,0,Ge,ge,null):t.texImage2D(ue,ee,ke,U,oe,0,Ge,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ue,G.__webglTexture,0,Ot(S)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ue,G.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let ne=S.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,ee=d(S.stencilBuffer,ue),Ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ot(S);Ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,ee,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,T)}else{let ne=S.textures;for(let ue=0;ue<ne.length;ue++){let ee=ne[ue],Ge=r.convert(ee.format,ee.colorSpace),ge=r.convert(ee.type),ke=k(ee.internalFormat,Ge,ge,ee.colorSpace),be=Ot(S);Y&&Ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ke,S.width,S.height):Ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ke,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ke,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Q(S.depthTexture,0);let ue=ne.__webglTexture,ee=Ot(S);if(S.depthTexture.format===Ar)Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(S.depthTexture.format===Br)Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ve(T){let S=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let ue=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),S.__depthDisposeCallback=ue}S.__boundDepthTexture=ne}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ne=T.texture.mipmaps;ne&&ne.length>0?we(S.__webglFramebuffer[0],T):we(S.__webglFramebuffer,T)}else if(Y){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),Xe(S.__webglDepthbuffer[ne],T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}else{let ne=T.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xe(S.__webglDepthbuffer,T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,S,Y){let ne=n.get(T);S!==void 0&&ze(ne.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ve(T)}function q(T){let S=T.texture,Y=n.get(T),ne=n.get(S);T.addEventListener("dispose",O);let ue=T.textures,ee=T.isWebGLCubeRenderTarget===!0,Ge=ue.length>1;if(Ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,o.memory.textures++),ee){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let ke=0;ke<S.mipmaps.length;ke++)Y.__webglFramebuffer[ge][ke]=i.createFramebuffer()}else Y.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<S.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let ge=0,ke=ue.length;ge<ke;ge++){let be=n.get(ue[ge]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ne(T)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ge=0;ge<ue.length;ge++){let ke=ue[ge];Y.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ge]);let be=r.convert(ke.format,ke.colorSpace),G=r.convert(ke.type),U=k(ke.internalFormat,be,G,ke.colorSpace,T.isXRRenderTarget===!0),oe=Ot(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,U,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),He(i.TEXTURE_CUBE_MAP,S);for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ze(Y.__webglFramebuffer[ge][ke],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke);else ze(Y.__webglFramebuffer[ge],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let ge=0,ke=ue.length;ge<ke;ge++){let be=ue[ge],G=n.get(be),U=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,G.__webglTexture),He(U,be),ze(Y.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+ge,U,0),m(be)&&g(U)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ne.__webglTexture),He(ge,S),S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ze(Y.__webglFramebuffer[ke],T,S,i.COLOR_ATTACHMENT0,ge,ke);else ze(Y.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,ge,0);m(S)&&g(ge),t.unbindTexture()}T.depthBuffer&&Ve(T)}function vt(T){let S=T.textures;for(let Y=0,ne=S.length;Y<ne;Y++){let ue=S[Y];if(m(ue)){let ee=z(T),Ge=n.get(ue).__webglTexture;t.bindTexture(ee,Ge),g(ee),t.unbindTexture()}}}let Ye=[],Ie=[];function Ce(T){if(T.samples>0){if(Ne(T)===!1){let S=T.textures,Y=T.width,ne=T.height,ue=i.COLOR_BUFFER_BIT,ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(T),ge=S.length>1;if(ge)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let ke=T.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let be=0;be<S.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[be]);let G=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Y,ne,0,0,Y,ne,ue,i.NEAREST),c===!0&&(Ye.length=0,Ie.length=0,Ye.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ye.push(ee),Ie.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[be]);let G=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(T){return Math.min(s.maxSamples,T.samples)}function Ne(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(T){let S=o.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function It(T,S){let Y=T.colorSpace,ne=T.format,ue=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Y!==on&&Y!==hi&&(at.getTransfer(Y)===gt?(ne!==Xn||ue!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=W,this.setTexture2D=Q,this.setTexture2DArray=te,this.setTexture3D=ae,this.setTextureCube=$,this.rebindTextures=kt,this.setupRenderTarget=q,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ne}function LO(i,e){function t(n,s=hi){let r,o=at.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===hh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===gh)return i.RGB;if(n===Xn)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===mh)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===la||n===ua||n===ha||n===fa)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Bc||n===Hc||n===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===gl||n===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===yl||n===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===vl||n===Ol||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var RO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VO=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:RO,fragmentShader:VO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,_=null,y=typeof XRWebGLBinding<"u",m=new Ih,g={},z=t.getContextAttributes(),k=null,d=null,M=[],x=[],O=new qe,N=null,v=new Zt;v.viewport=new ht;let w=new Zt;w.viewport=new ht;let E=[v,w],W=new Gc,K=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=M[re];return ce===void 0&&(ce=new Vr,M[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=M[re];return ce===void 0&&(ce=new Vr,M[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=M[re];return ce===void 0&&(ce=new Vr,M[re]=ce),ce.getHandSpace()};function Q(re){let ce=x.indexOf(re.inputSource);if(ce===-1)return;let ze=M[ce];ze!==void 0&&(ze.update(re.inputSource,re.frame,l||o),ze.dispatchEvent({type:re.type,data:re.inputSource}))}function te(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ae);for(let re=0;re<M.length;re++){let ce=x[re];ce!==null&&(x[re]=null,M[re].disconnect(ce))}K=null,F=null,m.reset();for(let re in g)delete g[re];e.setRenderTarget(k),p=null,f=null,h=null,s=null,d=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(k=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ae),z.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(O),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Xe=null,we=null;z.depth&&(we=z.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=z.stencil?Br:Ar,Xe=z.stencil?Jr:xs);let Ve={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new tn(f.textureWidth,f.textureHeight,{format:Xn,type:ui,depthTexture:new Zo(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ze={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new tn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(re){for(let ce=0;ce<re.removed.length;ce++){let ze=re.removed[ce],Xe=x.indexOf(ze);Xe>=0&&(x[Xe]=null,M[Xe].disconnect(ze))}for(let ce=0;ce<re.added.length;ce++){let ze=re.added[ce],Xe=x.indexOf(ze);if(Xe===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=x.length){x.push(ze),Xe=Ve;break}else if(x[Ve]===null){x[Ve]=ze,Xe=Ve;break}if(Xe===-1)break}let we=M[Xe];we&&we.connect(ze)}}let $=new A,me=new A;function ve(re,ce,ze){$.setFromMatrixPosition(ce.matrixWorld),me.setFromMatrixPosition(ze.matrixWorld);let Xe=$.distanceTo(me),we=ce.projectionMatrix.elements,Ve=ze.projectionMatrix.elements,kt=we[14]/(we[10]-1),q=we[14]/(we[10]+1),vt=(we[9]+1)/we[5],Ye=(we[9]-1)/we[5],Ie=(we[8]-1)/we[0],Ce=(Ve[8]+1)/Ve[0],Ot=kt*Ie,Ne=kt*Ce,Je=Xe/(-Ie+Ce),It=Je*-Ie;if(ce.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(It),re.translateZ(Je),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),we[10]===-1)re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let bt=kt+Je,T=q+Je,S=Ot-It,Y=Ne+(Xe-It),ne=vt*q/T*bt,ue=Ye*q/T*bt;re.projectionMatrix.makePerspective(S,Y,ne,ue,bt,T),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Te(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let ce=re.near,ze=re.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ze=m.depthFar)),W.near=w.near=v.near=ce,W.far=w.far=v.far=ze,(K!==W.near||F!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),K=W.near,F=W.far),W.layers.mask=re.layers.mask|6,v.layers.mask=W.layers.mask&3,w.layers.mask=W.layers.mask&5;let Xe=re.parent,we=W.cameras;Te(W,Xe);for(let Ve=0;Ve<we.length;Ve++)Te(we[Ve],Xe);we.length===2?ve(W,v,w):W.projectionMatrix.copy(v.projectionMatrix),He(re,W,Xe)};function He(re,ce,ze){ze===null?re.matrix.copy(ce.matrixWorld):(re.matrix.copy(ze.matrixWorld),re.matrix.invert(),re.matrix.multiply(ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=js*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(re){return g[re]};let dt=null;function zt(re,ce){if(u=ce.getViewerPose(l||o),_=ce,u!==null){let ze=u.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Xe=!1;ze.length!==W.cameras.length&&(W.cameras.length=0,Xe=!0);for(let q=0;q<ze.length;q++){let vt=ze[q],Ye=null;if(p!==null)Ye=p.getViewport(vt);else{let Ce=h.getViewSubImage(f,vt);Ye=Ce.viewport,q===0&&(e.setRenderTargetTextures(d,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(d))}let Ie=E[q];Ie===void 0&&(Ie=new Zt,Ie.layers.enable(q),Ie.viewport=new ht,E[q]=Ie),Ie.matrix.fromArray(vt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(vt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),q===0&&(W.matrix.copy(Ie.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Xe===!0&&W.cameras.push(Ie)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let q=h.getDepthInformation(ze[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let q=0;q<ze.length;q++){let vt=ze[q].camera;if(vt){let Ye=g[vt];Ye||(Ye=new Qo,g[vt]=Ye);let Ie=h.getCameraImage(vt);Ye.sourceTexture=Ie}}}}for(let ze=0;ze<M.length;ze++){let Xe=x[ze],we=M[ze];Xe!==null&&we!==void 0&&we.update(Xe,ce,l||o)}dt&&dt(re,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let ct=new dg;ct.setAnimationLoop(zt),this.setAnimationLoop=function(re){dt=re},this.dispose=function(){}}},nr=new In,IO=new De;function PO(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,z,k,d){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,d)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,z,k):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let z=e.get(g),k=z.envMap,d=z.envMapRotation;k&&(m.envMap.value=k,nr.copy(d),nr.x*=-1,nr.y*=-1,nr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(IO.makeRotationFromEuler(nr)),m.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,z,k){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*z,m.scale.value=k*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,z){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=z.texture,m.transmissionSamplerSize.value.set(z.width,z.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let z=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(z.matrixWorld),m.nearDistance.value=z.shadow.camera.near,m.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jO(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(z,k){let d=k.program;n.uniformBlockBinding(z,d)}function l(z,k){let d=s[z.id];d===void 0&&(_(z),d=u(z),s[z.id]=d,z.addEventListener("dispose",m));let M=k.program;n.updateUBOMapping(z,M);let x=e.render.frame;r[z.id]!==x&&(f(z),r[z.id]=x)}function u(z){let k=h();z.__bindingPointIndex=k;let d=i.createBuffer(),M=z.__size,x=z.usage;return i.bindBuffer(i.UNIFORM_BUFFER,d),i.bufferData(i.UNIFORM_BUFFER,M,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,k,d),d}function h(){for(let z=0;z<a;z++)if(o.indexOf(z)===-1)return o.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(z){let k=s[z.id],d=z.uniforms,M=z.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let x=0,O=d.length;x<O;x++){let N=Array.isArray(d[x])?d[x]:[d[x]];for(let v=0,w=N.length;v<w;v++){let E=N[v];if(p(E,x,v,M)===!0){let W=E.__offset,K=Array.isArray(E.value)?E.value:[E.value],F=0;for(let Q=0;Q<K.length;Q++){let te=K[Q],ae=y(te);typeof te=="number"||typeof te=="boolean"?(E.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,W+F,E.__data)):te.isMatrix3?(E.__data[0]=te.elements[0],E.__data[1]=te.elements[1],E.__data[2]=te.elements[2],E.__data[3]=0,E.__data[4]=te.elements[3],E.__data[5]=te.elements[4],E.__data[6]=te.elements[5],E.__data[7]=0,E.__data[8]=te.elements[6],E.__data[9]=te.elements[7],E.__data[10]=te.elements[8],E.__data[11]=0):(te.toArray(E.__data,F),F+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(z,k,d,M){let x=z.value,O=k+"_"+d;if(M[O]===void 0)return typeof x=="number"||typeof x=="boolean"?M[O]=x:M[O]=x.clone(),!0;{let N=M[O];if(typeof x=="number"||typeof x=="boolean"){if(N!==x)return M[O]=x,!0}else if(N.equals(x)===!1)return N.copy(x),!0}return!1}function _(z){let k=z.uniforms,d=0,M=16;for(let O=0,N=k.length;O<N;O++){let v=Array.isArray(k[O])?k[O]:[k[O]];for(let w=0,E=v.length;w<E;w++){let W=v[w],K=Array.isArray(W.value)?W.value:[W.value];for(let F=0,Q=K.length;F<Q;F++){let te=K[F],ae=y(te),$=d%M,me=$%ae.boundary,ve=$+me;d+=me,ve!==0&&M-ve<ae.storage&&(d+=M-ve),W.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=d,d+=ae.storage}}}let x=d%M;return x>0&&(d+=M-x),z.__size=d,z.__cache={},this}function y(z){let k={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(k.boundary=4,k.storage=4):z.isVector2?(k.boundary=8,k.storage=8):z.isVector3||z.isColor?(k.boundary=16,k.storage=12):z.isVector4?(k.boundary=16,k.storage=16):z.isMatrix3?(k.boundary=48,k.storage=48):z.isMatrix4?(k.boundary=64,k.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),k}function m(z){let k=z.target;k.removeEventListener("dispose",m);let d=o.indexOf(k.__bindingPointIndex);o.splice(d,1),i.deleteBuffer(s[k.id]),delete s[k.id],delete r[k.id]}function g(){for(let z in s)i.deleteBuffer(s[z]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var bl=class{constructor(e={}){let{canvas:t=Vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),y=new Int32Array(4),m=null,g=null,z=[],k=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let d=this,M=!1;this._outputColorSpace=Nt;let x=0,O=0,N=null,v=-1,w=null,E=new ht,W=new ht,K=null,F=new We(0),Q=0,te=t.width,ae=t.height,$=1,me=null,ve=null,Te=new ht(0,0,te,ae),He=new ht(0,0,te,ae),dt=!1,zt=new Xr,ct=!1,re=!1,ce=new De,ze=new A,Xe=new ht,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function kt(){return N===null?$:1}let q=n;function vt(b,L){return t.getContext(b,L)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",I,!1),q===null){let L="webgl2";if(q=vt(L,b),q===null)throw vt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ye,Ie,Ce,Ot,Ne,Je,It,bt,T,S,Y,ne,ue,ee,Ge,ge,ke,be,G,U,oe,D,Z,le;function C(){Ye=new ov(q),Ye.init(),D=new LO(q,Ye),Ie=new $x(q,Ye,e,D),Ce=new AO(q,Ye),Ie.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),Ot=new lv(q),Ne=new OO,Je=new UO(q,Ye,Ce,Ne,Ie,D,Ot),It=new tv(d),bt=new rv(d),T=new gy(q),Z=new Bx(q,T),S=new av(q,T,Ot,Z),Y=new hv(q,S,T,Ot),G=new uv(q,Ie,Je),ge=new ev(Ne),ne=new vO(d,It,bt,Ye,Ie,Z,ge),ue=new PO(d,Ne),ee=new MO,Ge=new EO(Ye),be=new Jx(d,It,bt,Ce,Y,p,c),ke=new WO(d,Y,Ie),le=new jO(q,Ot,Ie,Ce),U=new Hx(q,Ye,Ot),oe=new cv(q,Ye,Ot),Ot.programs=ne.programs,d.capabilities=Ie,d.extensions=Ye,d.properties=Ne,d.renderLists=ee,d.shadowMap=ke,d.state=Ce,d.info=Ot}C();let B=new Ph(d,q);this.xr=B,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(te,ae,!1))},this.getSize=function(b){return b.set(te,ae)},this.setSize=function(b,L,J=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=b,ae=L,t.width=Math.floor(b*$),t.height=Math.floor(L*$),J===!0&&(t.style.width=b+"px",t.style.height=L+"px"),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(te*$,ae*$).floor()},this.setDrawingBufferSize=function(b,L,J){te=b,ae=L,$=J,t.width=Math.floor(b*J),t.height=Math.floor(L*J),this.setViewport(0,0,b,L)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,L,J,H){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,L,J,H),Ce.viewport(E.copy(Te).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,L,J,H){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,L,J,H),Ce.scissor(W.copy(He).multiplyScalar($).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(b){Ce.setScissorTest(dt=b)},this.setOpaqueSort=function(b){me=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,J=!0){let H=0;if(b){let R=!1;if(N!==null){let he=N.texture.format;R=he===Dc||he===Qc||he===Zc}if(R){let he=N.texture.type,ye=he===ui||he===xs||he===Dr||he===Jr||he===Kc||he===Fc,Ee=be.getClearColor(),Me=be.getClearAlpha(),Pe=Ee.r,Ke=Ee.g,Ue=Ee.b;ye?(_[0]=Pe,_[1]=Ke,_[2]=Ue,_[3]=Me,q.clearBufferuiv(q.COLOR,0,_)):(y[0]=Pe,y[1]=Ke,y[2]=Ue,y[3]=Me,q.clearBufferiv(q.COLOR,0,y))}else H|=q.COLOR_BUFFER_BIT}L&&(H|=q.DEPTH_BUFFER_BIT),J&&(H|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",I,!1),be.dispose(),ee.dispose(),Ge.dispose(),Ne.dispose(),It.dispose(),bt.dispose(),Y.dispose(),Z.dispose(),le.dispose(),ne.dispose(),B.dispose(),B.removeEventListener("sessionstart",it),B.removeEventListener("sessionend",Be),yt.stop()};function X(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=Ot.autoReset,L=ke.enabled,J=ke.autoUpdate,H=ke.needsUpdate,R=ke.type;C(),Ot.autoReset=b,ke.enabled=L,ke.autoUpdate=J,ke.needsUpdate=H,ke.type=R}function I(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function j(b){let L=b.target;L.removeEventListener("dispose",j),ie(L)}function ie(b){de(b),Ne.remove(b)}function de(b){let L=Ne.get(b).programs;L!==void 0&&(L.forEach(function(J){ne.releaseProgram(J)}),b.isShaderMaterial&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,J,H,R,he){L===null&&(L=we);let ye=R.isMesh&&R.matrixWorld.determinant()<0,Ee=l_(b,L,J,H,R);Ce.setMaterial(H,ye);let Me=J.index,Pe=1;if(H.wireframe===!0){if(Me=S.getWireframeAttribute(J),Me===void 0)return;Pe=2}let Ke=J.drawRange,Ue=J.attributes.position,ot=Ke.start*Pe,_t=(Ke.start+Ke.count)*Pe;he!==null&&(ot=Math.max(ot,he.start*Pe),_t=Math.min(_t,(he.start+he.count)*Pe)),Me!==null?(ot=Math.max(ot,0),_t=Math.min(_t,Me.count)):Ue!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,Ue.count));let Pt=_t-ot;if(Pt<0||Pt===1/0)return;Z.setup(R,H,Ee,J,Me);let Ct,wt=U;if(Me!==null&&(Ct=T.get(Me),wt=oe,wt.setIndex(Ct)),R.isMesh)H.wireframe===!0?(Ce.setLineWidth(H.wireframeLinewidth*kt()),wt.setMode(q.LINES)):wt.setMode(q.TRIANGLES);else if(R.isLine){let Le=H.linewidth;Le===void 0&&(Le=1),Ce.setLineWidth(Le*kt()),R.isLineSegments?wt.setMode(q.LINES):R.isLineLoop?wt.setMode(q.LINE_LOOP):wt.setMode(q.LINE_STRIP)}else R.isPoints?wt.setMode(q.POINTS):R.isSprite&&wt.setMode(q.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))wt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Le=R._multiDrawStarts,qt=R._multiDrawCounts,ut=R._multiDrawCount,An=Me?T.get(Me).bytesPerElement:1,yr=Ne.get(H).currentProgram.getUniforms();for(let Un=0;Un<ut;Un++)yr.setValue(q,"_gl_DrawID",Un),wt.render(Le[Un]/An,qt[Un])}else if(R.isInstancedMesh)wt.renderInstances(ot,Pt,R.count);else if(J.isInstancedBufferGeometry){let Le=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,qt=Math.min(J.instanceCount,Le);wt.renderInstances(ot,Pt,qt)}else wt.render(ot,Pt)};function Oe(b,L,J){b.transparent===!0&&b.side===gn&&b.forceSinglePass===!1?(b.side=an,b.needsUpdate=!0,Pa(b,L,J),b.side=li,b.needsUpdate=!0,Pa(b,L,J),b.side=gn):Pa(b,L,J)}this.compile=function(b,L,J=null){J===null&&(J=b),g=Ge.get(J),g.init(L),k.push(g),J.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(g.pushLight(R),R.castShadow&&g.pushShadow(R))}),b!==J&&b.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(g.pushLight(R),R.castShadow&&g.pushShadow(R))}),g.setupLights();let H=new Set;return b.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let he=R.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let Ee=he[ye];Oe(Ee,J,R),H.add(Ee)}else Oe(he,J,R),H.add(he)}),g=k.pop(),H},this.compileAsync=function(b,L,J=null){let H=this.compile(b,L,J);return new Promise(R=>{function he(){if(H.forEach(function(ye){Ne.get(ye).currentProgram.isReady()&&H.delete(ye)}),H.size===0){R(b);return}setTimeout(he,10)}Ye.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let xe=null;function nt(b){xe&&xe(b)}function it(){yt.stop()}function Be(){yt.start()}let yt=new dg;yt.setAnimationLoop(nt),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(b){xe=b,B.setAnimationLoop(b),b===null?yt.stop():yt.start()},B.addEventListener("sessionstart",it),B.addEventListener("sessionend",Be),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(L),L=B.getCamera()),b.isScene===!0&&b.onBeforeRender(d,b,L,N),g=Ge.get(b,k.length),g.init(L),k.push(g),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),zt.setFromProjectionMatrix(ce,ai,L.reversedDepth),re=this.localClippingEnabled,ct=ge.init(this.clippingPlanes,re),m=ee.get(b,z.length),m.init(),z.push(m),B.enabled===!0&&B.isPresenting===!0){let he=d.xr.getDepthSensingMesh();he!==null&&Wt(he,L,-1/0,d.sortObjects)}Wt(b,L,0,d.sortObjects),m.finish(),d.sortObjects===!0&&m.sort(me,ve),Ve=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Ve&&be.addToRenderList(m,b),this.info.render.frame++,ct===!0&&ge.beginShadows();let J=g.state.shadowsArray;ke.render(J,b,L),ct===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,R=m.transmissive;if(g.setupLights(),L.isArrayCamera){let he=L.cameras;if(R.length>0)for(let ye=0,Ee=he.length;ye<Ee;ye++){let Me=he[ye];vo(H,R,b,Me)}Ve&&be.render(b);for(let ye=0,Ee=he.length;ye<Ee;ye++){let Me=he[ye];xo(m,b,Me,Me.viewport)}}else R.length>0&&vo(H,R,b,L),Ve&&be.render(b),xo(m,b,L);N!==null&&O===0&&(Je.updateMultisampleRenderTarget(N),Je.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(d,b,L),Z.resetDefaultState(),v=-1,w=null,k.pop(),k.length>0?(g=k[k.length-1],ct===!0&&ge.setGlobalState(d.clippingPlanes,g.state.camera)):g=null,z.pop(),z.length>0?m=z[z.length-1]:m=null};function Wt(b,L,J,H){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||zt.intersectsSprite(b)){H&&Xe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ce);let ye=Y.update(b),Ee=b.material;Ee.visible&&m.push(b,ye,Ee,J,Xe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||zt.intersectsObject(b))){let ye=Y.update(b),Ee=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Xe.copy(b.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Xe.copy(ye.boundingSphere.center)),Xe.applyMatrix4(b.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){let Me=ye.groups;for(let Pe=0,Ke=Me.length;Pe<Ke;Pe++){let Ue=Me[Pe],ot=Ee[Ue.materialIndex];ot&&ot.visible&&m.push(b,ye,ot,J,Xe.z,Ue)}}else Ee.visible&&m.push(b,ye,Ee,J,Xe.z,null)}}let he=b.children;for(let ye=0,Ee=he.length;ye<Ee;ye++)Wt(he[ye],L,J,H)}function xo(b,L,J,H){let R=b.opaque,he=b.transmissive,ye=b.transparent;g.setupLightsView(J),ct===!0&&ge.setGlobalState(d.clippingPlanes,J),H&&Ce.viewport(E.copy(H)),R.length>0&&Ts(R,L,J),he.length>0&&Ts(he,L,J),ye.length>0&&Ts(ye,L,J),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function vo(b,L,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[H.id]===void 0&&(g.state.transmissionRenderTarget[H.id]=new tn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Cn:ui,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let he=g.state.transmissionRenderTarget[H.id],ye=H.viewport||E;he.setSize(ye.z*d.transmissionResolutionScale,ye.w*d.transmissionResolutionScale);let Ee=d.getRenderTarget(),Me=d.getActiveCubeFace(),Pe=d.getActiveMipmapLevel();d.setRenderTarget(he),d.getClearColor(F),Q=d.getClearAlpha(),Q<1&&d.setClearColor(16777215,.5),d.clear(),Ve&&be.render(J);let Ke=d.toneMapping;d.toneMapping=$i;let Ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),g.setupLightsView(H),ct===!0&&ge.setGlobalState(d.clippingPlanes,H),Ts(b,J,H),Je.updateMultisampleRenderTarget(he),Je.updateRenderTargetMipmap(he),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,Pt=L.length;_t<Pt;_t++){let Ct=L[_t],wt=Ct.object,Le=Ct.geometry,qt=Ct.material,ut=Ct.group;if(qt.side===gn&&wt.layers.test(H.layers)){let An=qt.side;qt.side=an,qt.needsUpdate=!0,pd(wt,J,H,Le,qt,ut),qt.side=An,qt.needsUpdate=!0,ot=!0}}ot===!0&&(Je.updateMultisampleRenderTarget(he),Je.updateRenderTargetMipmap(he))}d.setRenderTarget(Ee,Me,Pe),d.setClearColor(F,Q),Ue!==void 0&&(H.viewport=Ue),d.toneMapping=Ke}function Ts(b,L,J){let H=L.isScene===!0?L.overrideMaterial:null;for(let R=0,he=b.length;R<he;R++){let ye=b[R],Ee=ye.object,Me=ye.geometry,Pe=ye.group,Ke=ye.material;Ke.allowOverride===!0&&H!==null&&(Ke=H),Ee.layers.test(J.layers)&&pd(Ee,L,J,Me,Ke,Pe)}}function pd(b,L,J,H,R,he){b.onBeforeRender(d,L,J,H,R,he),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),R.onBeforeRender(d,L,J,H,b,he),R.transparent===!0&&R.side===gn&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,d.renderBufferDirect(J,L,H,R,b,he),R.side=li,R.needsUpdate=!0,d.renderBufferDirect(J,L,H,R,b,he),R.side=gn):d.renderBufferDirect(J,L,H,R,b,he),b.onAfterRender(d,L,J,H,R,he)}function Pa(b,L,J){L.isScene!==!0&&(L=we);let H=Ne.get(b),R=g.state.lights,he=g.state.shadowsArray,ye=R.state.version,Ee=ne.getParameters(b,R.state,he,L,J),Me=ne.getProgramCacheKey(Ee),Pe=H.programs;H.environment=b.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(b.isMeshStandardMaterial?bt:It).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",j),Pe=new Map,H.programs=Pe);let Ke=Pe.get(Me);if(Ke!==void 0){if(H.currentProgram===Ke&&H.lightsStateVersion===ye)return md(b,Ee),Ke}else Ee.uniforms=ne.getUniforms(b),b.onBeforeCompile(Ee,d),Ke=ne.acquireProgram(Ee,Me),Pe.set(Me,Ke),H.uniforms=Ee.uniforms;let Ue=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ue.clippingPlanes=ge.uniform),md(b,Ee),H.needsLights=h_(b),H.lightsStateVersion=ye,H.needsLights&&(Ue.ambientLightColor.value=R.state.ambient,Ue.lightProbe.value=R.state.probe,Ue.directionalLights.value=R.state.directional,Ue.directionalLightShadows.value=R.state.directionalShadow,Ue.spotLights.value=R.state.spot,Ue.spotLightShadows.value=R.state.spotShadow,Ue.rectAreaLights.value=R.state.rectArea,Ue.ltc_1.value=R.state.rectAreaLTC1,Ue.ltc_2.value=R.state.rectAreaLTC2,Ue.pointLights.value=R.state.point,Ue.pointLightShadows.value=R.state.pointShadow,Ue.hemisphereLights.value=R.state.hemi,Ue.directionalShadowMap.value=R.state.directionalShadowMap,Ue.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ue.spotShadowMap.value=R.state.spotShadowMap,Ue.spotLightMatrix.value=R.state.spotLightMatrix,Ue.spotLightMap.value=R.state.spotLightMap,Ue.pointShadowMap.value=R.state.pointShadowMap,Ue.pointShadowMatrix.value=R.state.pointShadowMatrix),H.currentProgram=Ke,H.uniformsList=null,Ke}function gd(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=to.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function md(b,L){let J=Ne.get(b);J.outputColorSpace=L.outputColorSpace,J.batching=L.batching,J.batchingColor=L.batchingColor,J.instancing=L.instancing,J.instancingColor=L.instancingColor,J.instancingMorph=L.instancingMorph,J.skinning=L.skinning,J.morphTargets=L.morphTargets,J.morphNormals=L.morphNormals,J.morphColors=L.morphColors,J.morphTargetsCount=L.morphTargetsCount,J.numClippingPlanes=L.numClippingPlanes,J.numIntersection=L.numClipIntersection,J.vertexAlphas=L.vertexAlphas,J.vertexTangents=L.vertexTangents,J.toneMapping=L.toneMapping}function l_(b,L,J,H,R){L.isScene!==!0&&(L=we),Je.resetTextureUnits();let he=L.fog,ye=H.isMeshStandardMaterial?L.environment:null,Ee=N===null?d.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:on,Me=(H.isMeshStandardMaterial?bt:It).get(H.envMap||ye),Pe=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ke=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,_t=!!J.morphAttributes.color,Pt=$i;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Pt=d.toneMapping);let Ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,Le=Ne.get(H),qt=g.state.lights;if(ct===!0&&(re===!0||b!==w)){let yn=b===w&&H.id===v;ge.setState(H,b,yn)}let ut=!1;H.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==qt.state.version||Le.outputColorSpace!==Ee||R.isBatchedMesh&&Le.batching===!1||!R.isBatchedMesh&&Le.batching===!0||R.isBatchedMesh&&Le.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Le.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Le.instancing===!1||!R.isInstancedMesh&&Le.instancing===!0||R.isSkinnedMesh&&Le.skinning===!1||!R.isSkinnedMesh&&Le.skinning===!0||R.isInstancedMesh&&Le.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Le.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Le.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Le.instancingMorph===!1&&R.morphTexture!==null||Le.envMap!==Me||H.fog===!0&&Le.fog!==he||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ge.numPlanes||Le.numIntersection!==ge.numIntersection)||Le.vertexAlphas!==Pe||Le.vertexTangents!==Ke||Le.morphTargets!==Ue||Le.morphNormals!==ot||Le.morphColors!==_t||Le.toneMapping!==Pt||Le.morphTargetsCount!==wt)&&(ut=!0):(ut=!0,Le.__version=H.version);let An=Le.currentProgram;ut===!0&&(An=Pa(H,L,R));let yr=!1,Un=!1,Oo=!1,At=An.getUniforms(),Qn=Le.uniforms;if(Ce.useProgram(An.program)&&(yr=!0,Un=!0,Oo=!0),H.id!==v&&(v=H.id,Un=!0),yr||w!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),At.setValue(q,"projectionMatrix",b.projectionMatrix),At.setValue(q,"viewMatrix",b.matrixWorldInverse);let On=At.map.cameraPosition;On!==void 0&&On.setValue(q,ze.setFromMatrixPosition(b.matrixWorld)),Ie.logarithmicDepthBuffer&&At.setValue(q,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&At.setValue(q,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Un=!0,Oo=!0)}if(R.isSkinnedMesh){At.setOptional(q,R,"bindMatrix"),At.setOptional(q,R,"bindMatrixInverse");let yn=R.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),At.setValue(q,"boneTexture",yn.boneTexture,Je))}R.isBatchedMesh&&(At.setOptional(q,R,"batchingTexture"),At.setValue(q,"batchingTexture",R._matricesTexture,Je),At.setOptional(q,R,"batchingIdTexture"),At.setValue(q,"batchingIdTexture",R._indirectTexture,Je),At.setOptional(q,R,"batchingColorTexture"),R._colorsTexture!==null&&At.setValue(q,"batchingColorTexture",R._colorsTexture,Je));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&G.update(R,J,An),(Un||Le.receiveShadow!==R.receiveShadow)&&(Le.receiveShadow=R.receiveShadow,At.setValue(q,"receiveShadow",R.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Qn.envMap.value=Me,Qn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Qn.envMapIntensity.value=L.environmentIntensity),Un&&(At.setValue(q,"toneMappingExposure",d.toneMappingExposure),Le.needsLights&&u_(Qn,Oo),he&&H.fog===!0&&ue.refreshFogUniforms(Qn,he),ue.refreshMaterialUniforms(Qn,H,$,ae,g.state.transmissionRenderTarget[b.id]),to.upload(q,gd(Le),Qn,Je)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(to.upload(q,gd(Le),Qn,Je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&At.setValue(q,"center",R.center),At.setValue(q,"modelViewMatrix",R.modelViewMatrix),At.setValue(q,"normalMatrix",R.normalMatrix),At.setValue(q,"modelMatrix",R.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let yn=H.uniformsGroups;for(let On=0,vu=yn.length;On<vu;On++){let Gs=yn[On];le.update(Gs,An),le.bind(Gs,An)}}return An}function u_(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function h_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,L,J){let H=Ne.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ne.get(b.texture).__webglTexture=L,Ne.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let J=Ne.get(b);J.__webglFramebuffer=L,J.__useDefaultFramebuffer=L===void 0};let f_=q.createFramebuffer();this.setRenderTarget=function(b,L=0,J=0){N=b,x=L,O=J;let H=!0,R=null,he=!1,ye=!1;if(b){let Me=Ne.get(b);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(q.FRAMEBUFFER,null),H=!1;else if(Me.__webglFramebuffer===void 0)Je.setupRenderTarget(b);else if(Me.__hasExternalTextures)Je.rebindTextures(b,Ne.get(b.texture).__webglTexture,Ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ue=b.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&Ne.has(Ue)&&(b.width!==Ue.image.width||b.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);let Ke=Ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[L])?R=Ke[L][J]:R=Ke[L],he=!0):b.samples>0&&Je.useMultisampledRTT(b)===!1?R=Ne.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?R=Ke[J]:R=Ke,E.copy(b.viewport),W.copy(b.scissor),K=b.scissorTest}else E.copy(Te).multiplyScalar($).floor(),W.copy(He).multiplyScalar($).floor(),K=dt;if(J!==0&&(R=f_),Ce.bindFramebuffer(q.FRAMEBUFFER,R)&&H&&Ce.drawBuffers(b,R),Ce.viewport(E),Ce.scissor(W),Ce.setScissorTest(K),he){let Me=Ne.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,J)}else if(ye){let Me=L;for(let Pe=0;Pe<b.textures.length;Pe++){let Ke=Ne.get(b.textures[Pe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Pe,Ke.__webglTexture,J,Me)}}else if(b!==null&&J!==0){let Me=Ne.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Me.__webglTexture,J)}v=-1},this.readRenderTargetPixels=function(b,L,J,H,R,he,ye,Ee=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){Ce.bindFramebuffer(q.FRAMEBUFFER,Me);try{let Pe=b.textures[Ee],Ke=Pe.format,Ue=Pe.type;if(!Ie.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-H&&J>=0&&J<=b.height-R&&(b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ee),q.readPixels(L,J,H,R,D.convert(Ke),D.convert(Ue),he))}finally{let Pe=N!==null?Ne.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(q.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,L,J,H,R,he,ye,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me)if(L>=0&&L<=b.width-H&&J>=0&&J<=b.height-R){Ce.bindFramebuffer(q.FRAMEBUFFER,Me);let Pe=b.textures[Ee],Ke=Pe.format,Ue=Pe.type;if(!Ie.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ot),q.bufferData(q.PIXEL_PACK_BUFFER,he.byteLength,q.STREAM_READ),b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ee),q.readPixels(L,J,H,R,D.convert(Ke),D.convert(Ue),0);let _t=N!==null?Ne.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(q.FRAMEBUFFER,_t);let Pt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ip(q,Pt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ot),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,he),q.deleteBuffer(ot),q.deleteSync(Pt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,J=0){let H=Math.pow(2,-J),R=Math.floor(b.image.width*H),he=Math.floor(b.image.height*H),ye=L!==null?L.x:0,Ee=L!==null?L.y:0;Je.setTexture2D(b,0),q.copyTexSubImage2D(q.TEXTURE_2D,J,0,0,ye,Ee,R,he),Ce.unbindTexture()};let d_=q.createFramebuffer(),p_=q.createFramebuffer();this.copyTextureToTexture=function(b,L,J=null,H=null,R=0,he=null){he===null&&(R!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=R,R=0):he=0);let ye,Ee,Me,Pe,Ke,Ue,ot,_t,Pt,Ct=b.isCompressedTexture?b.mipmaps[he]:b.image;if(J!==null)ye=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Me=J.isBox3?J.max.z-J.min.z:1,Pe=J.min.x,Ke=J.min.y,Ue=J.isBox3?J.min.z:0;else{let Dn=Math.pow(2,-R);ye=Math.floor(Ct.width*Dn),Ee=Math.floor(Ct.height*Dn),b.isDataArrayTexture?Me=Ct.depth:b.isData3DTexture?Me=Math.floor(Ct.depth*Dn):Me=1,Pe=0,Ke=0,Ue=0}H!==null?(ot=H.x,_t=H.y,Pt=H.z):(ot=0,_t=0,Pt=0);let wt=D.convert(L.format),Le=D.convert(L.type),qt;L.isData3DTexture?(Je.setTexture3D(L,0),qt=q.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Je.setTexture2DArray(L,0),qt=q.TEXTURE_2D_ARRAY):(Je.setTexture2D(L,0),qt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,L.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,L.unpackAlignment);let ut=q.getParameter(q.UNPACK_ROW_LENGTH),An=q.getParameter(q.UNPACK_IMAGE_HEIGHT),yr=q.getParameter(q.UNPACK_SKIP_PIXELS),Un=q.getParameter(q.UNPACK_SKIP_ROWS),Oo=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ct.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ct.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Pe),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ke),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ue);let At=b.isDataArrayTexture||b.isData3DTexture,Qn=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let Dn=Ne.get(b),yn=Ne.get(L),On=Ne.get(Dn.__renderTarget),vu=Ne.get(yn.__renderTarget);Ce.bindFramebuffer(q.READ_FRAMEBUFFER,On.__webglFramebuffer),Ce.bindFramebuffer(q.DRAW_FRAMEBUFFER,vu.__webglFramebuffer);for(let Gs=0;Gs<Me;Gs++)At&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(b).__webglTexture,R,Ue+Gs),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,he,Pt+Gs)),q.blitFramebuffer(Pe,Ke,ye,Ee,ot,_t,ye,Ee,q.DEPTH_BUFFER_BIT,q.NEAREST);Ce.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(R!==0||b.isRenderTargetTexture||Ne.has(b)){let Dn=Ne.get(b),yn=Ne.get(L);Ce.bindFramebuffer(q.READ_FRAMEBUFFER,d_),Ce.bindFramebuffer(q.DRAW_FRAMEBUFFER,p_);for(let On=0;On<Me;On++)At?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dn.__webglTexture,R,Ue+On):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dn.__webglTexture,R),Qn?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,yn.__webglTexture,he,Pt+On):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yn.__webglTexture,he),R!==0?q.blitFramebuffer(Pe,Ke,ye,Ee,ot,_t,ye,Ee,q.COLOR_BUFFER_BIT,q.NEAREST):Qn?q.copyTexSubImage3D(qt,he,ot,_t,Pt+On,Pe,Ke,ye,Ee):q.copyTexSubImage2D(qt,he,ot,_t,Pe,Ke,ye,Ee);Ce.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Qn?b.isDataTexture||b.isData3DTexture?q.texSubImage3D(qt,he,ot,_t,Pt,ye,Ee,Me,wt,Le,Ct.data):L.isCompressedArrayTexture?q.compressedTexSubImage3D(qt,he,ot,_t,Pt,ye,Ee,Me,wt,Ct.data):q.texSubImage3D(qt,he,ot,_t,Pt,ye,Ee,Me,wt,Le,Ct):b.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,he,ot,_t,ye,Ee,wt,Le,Ct.data):b.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,he,ot,_t,Ct.width,Ct.height,wt,Ct.data):q.texSubImage2D(q.TEXTURE_2D,he,ot,_t,ye,Ee,wt,Le,Ct);q.pixelStorei(q.UNPACK_ROW_LENGTH,ut),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,An),q.pixelStorei(q.UNPACK_SKIP_PIXELS,yr),q.pixelStorei(q.UNPACK_SKIP_ROWS,Un),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Oo),he===0&&L.generateMipmaps&&q.generateMipmap(qt),Ce.unbindTexture()},this.initRenderTarget=function(b){Ne.get(b).__webglFramebuffer===void 0&&Je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Je.setTextureCube(b,0):b.isData3DTexture?Je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Je.setTexture2DArray(b,0):Je.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){x=0,O=0,N=null,Ce.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Qt=[{id:"pass",name:"Mountain Pass",env:"desert",laps:0,out:635.1,stars:0,pts:[[0,0,20],[0,250,20],[87,480,24],[319,640,32],[609,700,40],[870,820,46],[928,1020,44],[783,1200,38],[551,1330,36],[493,1520,42],[667,1700,50],[986,1760,52],[1276,1860,44],[1392,2060,34],[1305,2280,28],[1276,2520,26],[1305,2760,26],[1350,3010,26],[1420,3230,26]]},{id:"pine",name:"Pine Valley",env:"forest",laps:2,stars:2,pts:[[0,0,10],[0,220,10],[-20,420,14],[-130,560,20],[-300,590,26],[-420,490,28],[-460,320,24],[-570,200,18],[-720,120,14],[-760,-40,12],[-650,-170,10],[-470,-170,9],[-320,-120,9],[-170,-200,8],[-30,-180,8]]},{id:"coast",name:"Sunset Coast",env:"coast",laps:0,out:622.8,stars:5,pts:[[0,0,14],[0,260,14],[-88,500,18],[-315,680,26],[-420,880,32],[-280,1080,30],[-35,1220,22],[70,1420,14],[-70,1620,12],[-385,1740,16],[-665,1880,24],[-735,2090,30],[-595,2290,26],[-350,2450,16],[-280,2660,10],[-315,2900,9],[-332,3100,9],[-360,3340,9],[-430,3560,9]]},{id:"neon",name:"Neon Harbour",env:"city",laps:2,stars:9,pts:[[0,0,6],[0,300,6],[30,480,6],[170,570,6],[380,570,6],[520,480,6],[560,320,6],[680,210,6],[860,180,6],[950,60,6],[900,-100,6],[740,-170,6],[520,-160,6],[370,-220,6],[190,-270,6],[40,-200,6]]},{id:"snow",name:"Snow Summit",env:"snow",laps:0,out:618.8,stars:13,pts:[[0,0,30],[0,240,30],[108,440,38],[324,560,50],[594,560,62],[796,660,72],[810,850,80],[621,980,86],[364,1020,92],[202,1160,96],[243,1350,92],[459,1460,82],[729,1480,70],[945,1580,58],[999,1780,48],[878,1970,42],[756,2150,38],[756,2380,36],[756,2600,36],[770,2840,36],[830,3060,36]]},{id:"storm",name:"Storm Ridge",env:"storm",laps:2,stars:18,pts:[[0,0,40],[0,260,42],[60,450,50],[230,540,60],[410,480,66],[520,330,64],[690,260,58],[860,340,50],[1010,240,44],[1020,50,40],[880,-80,38],[690,-60,40],[540,-160,44],[380,-260,44],[180,-270,42],[40,-180,40]]}],je=(i,e,t)=>i<e?e:i>t?t:i,Qe=(i,e,t)=>i+(e-i)*t,Nn=(i,e,t)=>(t=je((t-i)/(e-i),0,1),t*t*(3-2*t));function xn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function XO(i,e){let t=i.length,n=[],s=r=>e?i[(r+t)%t]:r<0?i[0].map((o,a)=>2*o-i[1][a]):r>=t?i[t-1].map((o,a)=>2*o-i[t-2][a]):i[r];for(let r=0;r<(e?t:t-1);r++){let o=[s(r-1),s(r),s(r+1),s(r+2)],a=[0];for(let c=1;c<4;c++)a[c]=a[c-1]+Math.sqrt(Math.hypot(o[c][0]-o[c-1][0],o[c][1]-o[c-1][1]));for(let c=0;c<60;c++){let l=Qe(a[1],a[2],c/60),u=(_,y,m,g)=>_.map((z,k)=>z+(y[k]-z)*(l-a[m])/(a[g]-a[m])),h=u(o[0],o[1],0,1),f=u(o[1],o[2],1,2),p=u(o[2],o[3],2,3);n.push(u(u(h,f,0,2),u(f,p,1,3),1,2))}}return n.push(e?n[0]:i[t-1]),n}function yg(i){let e=i.laps>0,t=XO(i.pts,e),n=[0];for(let x=1;x<t.length;x++)n[x]=n[x-1]+Math.hypot(t[x][0]-t[x-1][0],t[x][1]-t[x-1][1]);let s=Math.round(n.at(-1)/2),r=n.at(-1)/s,o=e?s:s+1,a=new Float64Array(o),c=new Float64Array(o),l=new Float64Array(o);for(let x=0,O=0;x<o;x++){let N=x*r;for(;O<n.length-2&&n[O+1]<N;)O++;let v=(N-n[O])/(n[O+1]-n[O]||1);a[x]=Qe(t[O][0],t[O+1][0],v),c[x]=-Qe(t[O][1],t[O+1][1],v),l[x]=Qe(t[O][2],t[O+1][2],v)}let u=x=>e?(x%o+o)%o:je(x,0,o-1),h=(x,O,N)=>{for(let v=0;v<N;v++){let w=new Float64Array(o),E=0;for(let W=-O;W<=O;W++)E+=x[u(W)];for(let W=0;W<o;W++)w[W]=E/(2*O+1),E+=x[u(W+O+1)]-x[u(W-O)];x=w}return x},f=[a[0],c[0],a[o-1],c[o-1]];a=h(a,6,2),c=h(c,6,2),l=h(l,22,2),e||(a[0]=f[0],c[0]=f[1],a[o-1]=f[2],c[o-1]=f[3]);let p=new Float64Array(o),_=0;for(let x=0;x<o;x++){let O=u(x-1),N=u(x+1),v=Math.atan2(-(a[N]-a[O]),-(c[N]-c[O]));for(;v-_>Math.PI;)v-=2*Math.PI;for(;v-_<-Math.PI;)v+=2*Math.PI;p[x]=_=v}let y=new Float64Array(o),m=new Float64Array(o);for(let x=0;x<o;x++){let O=u(x-1),N=u(x+1),v=Math.hypot(a[N]-a[O],c[N]-c[O])||1,w=p[N]-p[O];w=Math.atan2(Math.sin(w),Math.cos(w)),y[x]=-w/v,m[x]=(l[N]-l[O])/v}y=h(y,7,2);let g=Float64Array.from(y,x=>je(x*9,-.085,.085)),z=s*r,k={def:i,id:i.id,closed:e,N:o,ds:r,len:z,X:a,Y:l,Z:c,H:p,K:y,G:m,B:g,start:e?0:70,wrap:x=>e?(x%z+z)%z:je(x,0,z-.01),at(x,O={}){x=k.wrap(x)/r;let N=Math.min(Math.floor(x),o-1),v=u(N+1),w=x-N;O.x=Qe(a[N],a[v],w),O.y=Qe(l[N],l[v],w),O.z=Qe(c[N],c[v],w);let E=p[v]-p[N];return E>3&&(E-=2*Math.PI),E<-3&&(E+=2*Math.PI),O.h=p[N]+E*w,O.k=Qe(y[N],y[v],w),O.g=Qe(m[N],m[v],w),O.b=Qe(g[N],g[v],w),O},point(x,O,N={}){return k.at(x,N),N.x+=Math.cos(N.h)*O,N.z-=Math.sin(N.h)*O,N.y-=O*N.b,N},k:x=>y[Math.min(Math.floor(k.wrap(x)/r),o-1)]};k.total=e?z*i.laps:z-k.start-i.out;let d=48,M=new Map;for(let x=0;x<o;x+=2){let O=Math.floor(a[x]/d)+","+Math.floor(c[x]/d);(M.get(O)||M.set(O,[]).get(O)).push(x)}return k.near=(x,O,N=6)=>{let v=Math.floor(x/d),w=Math.floor(O/d),E=1e12,W=-1;for(let F=0;F<=N;F++){for(let Q=-F;Q<=F;Q++)for(let te=-F;te<=F;te++){if(Math.max(Math.abs(Q),Math.abs(te))!==F)continue;let ae=M.get(v+Q+","+(w+te));if(ae)for(let $ of ae){let me=(a[$]-x)**2+(c[$]-O)**2;me<E&&(E=me,W=$)}}if(W>=0&&E<(F*d)**2)break}if(W<0)return null;let K=(x-a[W])*Math.cos(p[W])-(O-c[W])*Math.sin(p[W]);return{i:W,d:Math.sqrt(E),a:K,s:W*r}},k}var ma=1/120,Kh=[{top:78,acc:15,grip:25,nitro:3.2},{top:84,acc:19.8,grip:25.2,nitro:3.4},{top:95,acc:21.8,grip:30,nitro:4.8}],El=4.6,Xh=2.02,KO={steer:0,gas:0,brake:1},FO=.5,YO=300,ZO=12,QO=i=>Math.round(i.total/130),DO=20,Fh=[{top:76.5,acc:14.6,grip:24.6,nitro:3,skill:.9},{top:84,acc:17,grip:26.6,nitro:3.2,skill:.92},{top:93,acc:20,grip:29,nitro:3.6,skill:.95}],rr={hit:.1,scrape:5,drag:.19,wait:.05,chase:.085,self:3.1,easy:.6},wg=(i,e,t)=>({go:i,base:i,lead:.1,wall:t-(e-i),at(n){return(n-this.go)/1e3},hear(n,s,r,o){let a=Math.min(n,(r-this.wall)/1e3+.5)-(s-this.base)/1e3;a>this.lead&&(this.lead=a,this.go=this.base-a*1e3-Math.min(o,400)/2)}});function so(i,e={}){return{spec:i,s:0,prog:0,a:0,v:0,psi:0,st:0,slip:0,nitro:1,boost:!1,drift:!1,driftT:0,touch:0,hit:0,bump:0,air:0,draft:!1,brake:!1,thr:0,fin:0,rank:1,...e}}var JO=(i,e)=>je((i.k(e+30)+i.k(e+65))*.5*620,-5.2,5.2);function BO(i,e,t,n){let s=200;for(let r=0;r<230;r+=14){let o=Math.abs(i.k(e+r))+1e-5;s=Math.min(s,Math.sqrt(t/o+2*n*r))}return s}function Yh(i,e,t,{skill:n=1,seed:s=1,easy:r=rr.easy,duel:o=""}={}){let a=xn(s),c=[e,...t],l=c.length;c.forEach((d,M)=>{let x=o?M<2?4:M-2:d===e?l-1:M-1;d.prog=-7-x*8.5,d.a=o&&M<2?M===0==(o==="host")?-3.3:3.3:x%2?3.3:-3.3,d.remote=!!o&&(M===1||M>1&&o==="guest"),d.s=i.start+d.prog,d.lane=(a()-.5)*3.4,d.ph=a()*9,d.pace=n*(1+(.018*(l-2-(M-1))-.03)),d.fin=0});let u={T:i,cars:c,player:e,duel:o,t:-3.2,ends:0,events:[],near:0};u.order=[...c].sort((d,M)=>M.prog-d.prog),u.order.forEach((d,M)=>d.rank=M+1);let h=(d,M,x)=>{M===e&&u.events.push({type:d,x})};function f(d,M){let x=Math.sign(d.a);if(Math.abs(d.a)<8.75){d.touch=Math.max(0,d.touch-M*4);return}let O=Math.max(0,d.v*Math.sin(d.psi*x));d.a=x*8.75,d.touch<=0&&O>1.2?(d.v-=Math.min(O*.8+d.v*rr.hit,d.v*.25),d.hit=Math.min(1,O/16),h("rail",d,d.hit)):d.v>12&&(d.v-=M*(rr.scrape+d.v*rr.drag)),d.touch=.3,d.psi=x*Math.min(d.psi*x,0)-x*Math.min(.05,O*.004),d.v=Math.max(d.v,6*(d.thr>0))}function p(d,M,x){let O=d.spec,N=i.at(d.s),v=M.drift&&Math.abs(d.st)>.25&&d.v>17;d.thr=M.gas,d.brake=M.brake>0,d.st+=je(M.steer-d.st,-x*(M.steer?5.5:8),x*(M.steer?5.5:8)),!M.nitro||d.nitro>FO?d.dry=!1:d.nitro<=.01&&(d.dry=!0),d.boost=!!(M.nitro&&!d.dry&&d.nitro>.01&&d.v>4&&!M.brake),v?(d.drift||(d.driftSide=Math.sign(d.st)),d.driftT+=x):d.drift&&(d.driftT>.8&&(d.nitro=Math.min(1,d.nitro+.06),h("driftEnd",d,d.driftT)),d.driftT=0),d.drift=v,d.nitro=je(d.nitro+x*(d.boost?-1/O.nitro:v?.13:d.draft?.06:.022),0,1);let w=O.top*(d.boost?1.2:1)*(d.draft?1.045:1),E=M.brake?-36:M.gas?O.acc*(1-(d.v/w)**1.7)+(d.boost?13*(1-(d.v/w)**4):0):-4-d.v*.05;d.v>w&&(E=Math.min(E,-9)),E-=N.g*6,v&&(E-=3.6),d.v=Math.max(0,d.v+E*x);let W=N.k*d.v,K=O.grip*(v?1.42:1)*(M.brake?.9:1)/Math.max(d.v,9),F=W*r+d.st*Math.min(1.25,.34+19/Math.max(d.v,10))*(v?1.25:1);F=je(F,-K,K);let Q=Math.max(0,Math.abs(W)-K),te=F-W;Math.abs(d.st)<.12&&(te-=d.psi*rr.self),d.psi=je(d.psi+te*x,-.5,.5),d.slide=Q,d.slip=Qe(d.slip,v?d.st*.52:d.st*.05*Math.min(1,d.v/30)+je(Q*2,0,.1)*Math.sign(N.k),1-Math.exp(-x*(v?5:7))),d.a+=d.v*Math.sin(d.psi)*x,d.prog+=d.v*Math.cos(d.psi)/(1-je(d.a*N.k,-.4,.4))*x}function _(d,M){let x=d.spec,O=i.at(d.s),N=(o?Math.max(e.prog,c[1].prog):e.prog)-d.prog,v=je(N/420,-rr.wait,rr.chase),w=Math.min(x.top*d.pace*(1+v),BO(i,d.s,x.grip*1.12*d.pace*(1+v*.6),24)),E=JO(i,d.s)+d.lane+Math.sin(u.t*.35+d.ph)*.7;for(let F of c)if(F!==d){let Q=F.prog-d.prog;Q>0&&Q<9+d.v*.35&&Math.abs(F.a-d.a)<2.7&&F.v<d.v+2&&(E=F.a+(F.a>0?-3.3:3.3),Q<El+2.2&&(w=Math.min(w,F.v-.5)))}d.boost=d.nitro>.3&&N>25&&Math.abs(O.k)<.002||d.boost&&d.nitro>.02&&N>5,d.nitro=je(d.nitro+M*(d.boost?-1/x.nitro:.04),0,1),d.boost&&(w*=1.08);let W=w-d.v;d.brake=W<-3,d.v+=je(W*3,-27,x.acc*(1-(d.v/(x.top*1.25))**2)+(d.boost?6:0))*M,d.v=Math.max(0,d.v),E=je(E,-7.6,7.6);let K=je((E-d.a)*.9,-1,1)*Math.min(5.5,d.v*.16);d.lat=Qe(d.lat||0,K,1-Math.exp(-M*3)),d.a+=d.lat*M,d.psi=d.v>3?Math.atan2(d.lat,d.v):0,d.st=je(O.k*90+d.psi*3,-1,1),d.slip=Qe(d.slip,je(O.k*d.v*d.v/x.grip,-1,1)*.06,M*4),d.prog+=d.v*Math.cos(d.psi)/(1-je(d.a*O.k,-.4,.4))*M}let y=d=>{let M=c.indexOf(d);return o==="guest"&&M<2?1-M:M};function m(d,M){let x=0;for(let W of c)W!==d&&W.fin&&(W.fin<d.fin||W.fin===d.fin&&y(W)<y(d))&&x++;d.home||(d.home=!0,d.lat=d.v*Math.sin(d.psi));let O=i.at(d.s),N=i.total+YO-x*ZO-d.prog,v=Math.sqrt(Math.max(0,N)*26),w=d.v;d.v=w>v?Math.max(v,w-34*M):w>42?w-8*M:Math.min(v,w+9*M,Math.max(w,42)),N<.05&&d.v<1&&(d.v=0),d.thr=d.v>w?.5:0,d.brake=d.v<w-10*M,d.boost=d.drift=!1,d.driftT=0;let E=je(((x%2?3.4:-3.4)-d.a)*.9,-1,1)*Math.min(4.5,d.v*.12);d.lat=je(Qe(d.lat,E,1-Math.exp(-M*3)),-d.v*.2,d.v*.2),d.a+=d.lat*M,d.v>.5&&(d.psi=Math.atan2(d.lat,d.v)),d.st=je(O.k*90+d.psi*3,-1,1),d.slip=Qe(d.slip,0,1-Math.exp(-M*5)),d.prog+=Math.min(d.v*Math.cos(d.psi)/(1-je(d.a*O.k,-.4,.4))*M,Math.max(0,N)||d.v*M)}function g(d,M){let x=d.net;if(!x)return;let O=u.t-x.t,N=je(O,0,1),v=Math.min(N,.25);O>1&&(x.v=Math.max(0,x.v-22*M)),d.v=Qe(d.v,Math.max(0,x.v+x.acc*v),1-Math.exp(-M*14)),d.psi=Qe(d.psi,x.psi,1-Math.exp(-M*12)),d.slip=Qe(d.slip,x.slip,1-Math.exp(-M*12)),d.st=Qe(d.st,x.st,1-Math.exp(-M*12));let w=1-Math.exp(-M*7),E=x.prog+x.v*N+x.acc*v*v*.5-d.prog,W=je(x.a+x.v*Math.sin(x.psi)*v,-8.75,8.75);d.prog+=Math.abs(E)>30?E:d.v*M+E*w,d.a=je(d.a+d.v*Math.sin(d.psi)*M+(W-d.a)*w,-8.75,8.75),d.lat=d.v*Math.sin(d.psi)}u.report=(d,M,x)=>{if(!d||!d.remote||!Array.isArray(x)||x.length<8||![M,...x].every(Number.isFinite))return;let O=d.net;if(O&&M<=O.t)return;let N=je(x[2],0,140);d.net={t:Math.min(M,u.t+.5),prog:je(x[0],-80,i.total+900),a:je(x[1],-8.75,8.75),v:N,psi:je(x[3],-.5,.5),slip:je(x[4],-1,1),st:je(x[5],-1,1),acc:O?je((N-O.v)/Math.max(M-O.t,.02),-36,22):0},d.brake=!!(x[6]&1),d.boost=!!(x[6]&2),d.drift=!!(x[6]&4),d.thr=x[6]&8?1:0,x[7]>0&&!d.fin&&(d.fin=x[7])},u.pack=d=>[+d.prog.toFixed(2),+d.a.toFixed(2),+d.v.toFixed(2),+d.psi.toFixed(3),+d.slip.toFixed(3),+d.st.toFixed(2),(d.brake?1:0)|(d.boost?2:0)|(d.drift?4:0)|(d.thr?8:0),+d.fin.toFixed(3)],u.adopt=()=>{for(let d of c)d.remote=!1};let z=d=>d.remote&&d.net&&u.t-d.net.t>1;function k(){for(let d=0;d<l;d++)for(let M=d+1;M<l;M++){let x=c[d],O=c[M],N=O.prog-x.prog,v=O.a-x.a;if(!(Math.abs(N)>=El||Math.abs(v)>=Xh||z(x)||z(O))){if(El-Math.abs(N)<(Xh-Math.abs(v))*1.4){let[w,E]=N>0?[x,O]:[O,x],W=w.v-E.v,K=El-Math.abs(N);if(w.remote||(w.prog-=K*.7),E.remote||(E.prog+=K*.3),W>0){w.remote||(w.v-=W*.72),E.remote||(E.v+=W*.34);let F=je(W/22,0,1);if(F>.06)for(let Q of[w,E])Q.bump=F,h("bump",Q,F)}}else{let w=(Xh-Math.abs(v))/2+.01,E=Math.sign(v)||1;x.remote||(x.a-=E*w),O.remote||(O.a+=E*w);for(let[W,K]of[[x,-E],[O,E]])W.remote||(W.psi+=K*.012,W.lat!==void 0&&(W.lat=K*2.6),W===e&&!W.bump&&(W.bump=.25,h("bump",W,.25)));x.v*=.9995,O.v*=.9995}for(let w of[x,O])w.a=je(w.a,-8.75,8.75)}}}return u.step=(d,M=ma)=>{if(u.t+=M,u.t<0)return;for(let O of c)O.remote?g(O,M):O.fin?m(O,M):O===e||O.dnf?p(O,O.dnf?KO:d,M):_(O,M),O.remote||f(O,M),O.hit=Math.max(0,O.hit-M*2.6),O.bump=Math.max(0,O.bump-M*3);if(k(),e.draft=!1,!e.fin){for(let O of c)if(O!==e&&!z(O)){let N=O.prog-e.prog;N>5&&N<26&&Math.abs(O.a-e.a)<1.7&&e.v>30&&(e.draft=!0);let v=O.gap;O.gap=N,v>0&&N<=0&&Math.abs(O.a-e.a)<2.9&&e.v>O.v+2&&e.v>35&&(u.near++,e.nitro=Math.min(1,e.nitro+.07),h("pass",e,1))}}for(let O of c)O.s=i.wrap(i.start+O.prog),!O.fin&&!O.remote&&O.prog>=i.total&&(O.fin=u.t,O===e&&u.events.push({type:"finish"}));let x=[...c].sort((O,N)=>(O.fin||1e9)-(N.fin||1e9)||N.prog-O.prog);x.forEach((O,N)=>O.rank=N+1),u.order=x,!e.fin&&!e.dnf&&(!u.ends&&(c.every(O=>O===e||O.fin||O.dnf)||u.t>i.total/DO)&&(u.ends=u.t+QO(i)),u.ends&&u.t>=u.ends&&(e.dnf=!0,u.events.push({type:"dnf"})))},u.lap=()=>i.closed?je(Math.floor(e.prog/i.len)+1,1,i.def.laps):0,u}var sn=()=>performance.now(),xg=()=>{var e;let i=(e=document.querySelector("meta[name=race-server]"))==null?void 0:e.content;return i?new URL(i,location.href).href.replace(/^http/,"ws"):""},Bh=()=>!!xg(),Hh=i=>{let e=document.querySelector("meta[name=race-server]");return e?(e.dataset.page||location.origin+location.pathname)+"?room="+i:""},pe={host:!1,code:"",peer:null,rtt:0,off:0,round:0,free:!0,swap:24e4},En=null,es={},or=[],Wl=0,vg=0,jt=null,vs=[],Og=0,$h=0,Gl=0,Tl=0,Zh=new Set,Qh=0,ro=0,ef=0,Ei=!1,Sg=i=>{es=i},Mg=["s","p","q","rtt","ok","out"],oo=i=>{(En==null?void 0:En.readyState)===1&&En.send(JSON.stringify(i))},Tn=i=>{if(pe.peer!==null){if(Mg.includes(i.k))return oo(i);vs.length>60||(i={...i,i:$h,n:++Og},vs.push(i),oo(i))}};function HO(i){if(i.i!==Gl){if(i.n!==1||Zh.has(i.i))return!1;Zh.add(Gl=i.i),Tl=0}let e=i.n===Tl+1;return e&&Tl++,oo({k:"ok",i:Gl,n:Tl}),e}var zg=()=>sn()+pe.off,kg=()=>sn()-ro;function $O(){clearInterval(Wl),clearInterval(vg),Object.assign(pe,{host:!1,code:"",peer:null,rtt:0,off:0,free:!0}),or=[],vs=[],Gl=0,Zh.clear(),jt=null,Ei=!1}function Ti(i,e){if(i){i.onopen=i.onclose=i.onmessage=i.onerror=null;try{e&&i.readyState===1&&i.send("!bye"),i.close()}catch{}}}function ya(){let i=En;En=null,$O(),Ti(i,!0)}var _a=i=>{ya(),es.fail(i)};function ql(){pe.peer=null,pe.free=!0,clearInterval(Wl),ef=sn(),pe.host||ya(),es.left()}var Dh=i=>new Promise(e=>setTimeout(e,i)),tf=(i=9e3)=>new Promise((e,t)=>{let n,s=()=>{clearTimeout(r),Ti(n),t(["no","offline"])},r=setTimeout(s,i);try{n=new WebSocket(xg())}catch{return s()}n.onopen=()=>{clearTimeout(r),e(n)},n.onclose=s}),Al=(i,e)=>new Promise(t=>{let n=r=>{clearTimeout(s),t(r)},s=setTimeout(()=>n(["no","offline"]),9e3);i.onclose=()=>n(["no","offline"]),i.onmessage=r=>{let o=String(r.data).slice(1).split(" ");["room","joined","again"].includes(o[0])?i.onmessage=a=>{jt&&nS(String(a.data),i)}:i.onmessage=null,n(o)},i.send(e)}),bg=(i,e,t,n)=>new Promise((s,r)=>{let o=sn()+e,a=!1,c=0,l=!0,u=(f,p)=>{a||(a=!0,f(p))},h=async()=>{c++;try{let f=await tf(n),p=a?["no","late"]:await Al(f,"!find "+i);if(p[0]==="here"&&!a)return u(s,f);Ti(f),p[1]!=="offline"&&(l=!1),p[2]==="sure"&&u(r,"none")}catch{}finally{c--}};(async()=>{for(let f=2;;f=Math.min(f+2,6)){for(let _=0;_<f&&c<12;_++)h();let p=sn();for(;!a&&c&&sn()-p<1500;)await Dh(50);if(a)return;if(sn()>o||!t())return u(r,l?"offline":"none");await Dh(250)}})()}),Jh=!1;function Cg(i){nf(i),Jh&&pe.peer===null?sf(jt.me):!Jh&&pe.peer!==null&&ql()}function nf(i){En=i,Qh=sn(),i.onclose=()=>{En===i&&(En=null,Eg())},vs.forEach(oo)}async function Ng(i,e){let t=await bg(pe.code,e,()=>jt===i,5e3);if(jt!==i)throw Ti(t),"gone";let n=await Al(t,`!back ${pe.code} ${i.side} ${i.key}`);if(n[0]!=="again"||jt!==i)throw Ti(t),n[1]==="offline"?"offline":"gone";return Jh=n[1]==="1",t}async function Eg(){let i=jt,e=sn()+11e3;if(!(!i||Ei)){for(Ei=!0;jt===i&&!En;)try{let t=await Ng(i,Math.max(0,e-sn()-1500));return Ei=!1,Cg(t)}catch(t){if(jt!==i)return;if(t==="gone"||sn()>e-600)break;await Dh(300)}if(jt===i){if(pe.host&&pe.peer===null)try{let t=await tf(),n=await Al(t,"!new "+pe.code);if(jt===i&&n[0]==="room")return i.key=n[2],pe.code=n[1],Ei=!1,nf(t),es.room();Ti(t,!0)}catch{}jt===i&&(Ei=!1,_a("lost"))}}}async function eS(){let i=jt,e=En;Ei=!0;try{let t=await Ng(i,8e3);Ei=!1,Cg(t),e&&(e.onclose=null,setTimeout(()=>Ti(e),3e3))}catch{if(jt!==i)return;Ei=!1,En||Eg()}}function tS(){let i=sn();if(jt){if(pe.peer!==null&&vs.forEach(oo),pe.peer!==null){if(i-ro>(pe.free?15e4:25e3))return ql()}else if(i-ef>20*6e4)return _a("idle");!En||Ei||(i-Qh>pe.swap*(pe.host?1:.8)||!pe.free&&pe.peer!==null&&i-Math.max(ro,Qh)>2500)&&eS()}}var sf=i=>{pe.peer={},ro=sn(),vs=[],Og=0,$h=1+Math.floor(Math.random()*1e9),Tn({k:"hi",v:1,...i})};async function rf(i,e){ya();let t={side:i?"g":"h",key:"",me:e};pe.host=!i,jt=t;try{let n=i?await bg(i,14e3,()=>jt===t):await tf();if(jt!==t)return Ti(n);let s=await Al(n,i?"!join "+i:"!new");if(jt!==t)return Ti(n,!0);if(s[0]==="no")return Ti(n),_a(s[1]);t.key=s[2],pe.code=s[1],ef=ro=sn(),nf(n),vg=setInterval(tS,700),pe.host?es.room():sf(e)}catch(n){jt===t&&_a(Array.isArray(n)?n[1]:String(n))}}function nS(i,e){if(i[0]==="!"){if(e!==En)return;i==="!peer"?sf(jt.me):i==="!left"&&(pe.peer!==null||!pe.host)&&ql();return}let t;try{t=JSON.parse(i)}catch{return}if(!(!t||typeof t!="object")){if(pe.peer===null){pe.host&&t.k==="p"&&oo({k:"out"});return}if(t.k==="out"){pe.host||ql();return}if(ro=sn(),t.k==="ok"){t.i===$h&&(vs=vs.filter(n=>n.n>t.n));return}if(!(!Mg.includes(t.k)&&!HO(t)))if(t.k==="hi"){if(t.v!==1)return _a("version");if(pe.peer={car:t.car|0,paint:t.paint|0},!pe.host){clearInterval(Wl);let n=()=>Tn({k:"p",a:sn()});n(),Wl=setInterval(n,1e3);for(let s=1;s<5;s++)setTimeout(n,s*150)}es.peer()}else if(t.k==="p")Tn({k:"q",a:t.a,b:sn()});else if(t.k==="q"){let n=sn(),s=n-t.a,r=t.b-(t.a+n)/2;if(!(s>=0&&s<9e3&&Number.isFinite(t.b)))return;or.length&&Math.abs(r-pe.off)>(s+pe.rtt)/2+50&&(or=[]),or.push([s,r]),or.length>12&&or.shift();let o=[...or].sort((a,c)=>a[0]-c[0])[0];pe.rtt=o[0],pe.off=o[1],Tn({k:"rtt",v:Math.round(o[0])}),es.ping()}else t.k==="rtt"?(pe.rtt=Math.min(9999,Math.max(0,+t.v||0)),es.ping()):es.msg(t)}}var Tg={desert:{sky:{top:2845880,mid:9420772,hor:15784120,low:11897954,sun:[-.55,.42,-.72],sunCol:16773328,sunSize:1,cloud:.42,cloudCol:16777215,cloudDark:11121860,ridge:[.085,11041372],stars:0},fog:[14929328,.00125],sun:[16769720,3.5],hemi:[13624319,11105354,.75],envI:.75,exp:1.02,soil:[14727564,.9],rock:[16763296,1.05],steep:[.16,.34],road:[12763325,.84],wall:38,wallW:16,bias:.25,drop:26,hills:34,strata:7.5,line:16760362,props:{cactus:5,rock:7,bush:16}},forest:{sky:{top:3900105,mid:11129580,hor:15397350,low:7309922,sun:[.5,.55,-.66],sunCol:16775910,sunSize:1,cloud:.52,cloudCol:16777215,cloudDark:10729158,ridge:[.07,7180166],stars:0},fog:[13623519,.00155],sun:[16773586,3.3],hemi:[13953535,5861436,.8],envI:.7,exp:1,soil:[8823372,.5],rock:[12170150,.45],steep:[.24,.42],road:[11909049,.86],wall:10,wallW:34,bias:.1,drop:10,hills:52,line:16777215,props:{pine:30,leaf:12,rock:3,tuft:60},kerb:1},coast:{sky:{top:3105453,mid:10335439,hor:16764820,low:6258572,sun:[.8,.2,-.58],sunCol:16765066,sunSize:1.7,cloud:.46,cloudCol:16769988,cloudDark:11111068,ridge:[.03,10841962],stars:0},fog:[15123362,85e-5],sun:[16763278,3.5],hemi:[12900080,8220501,.95],envI:.8,exp:1.04,soil:[11117160,.55],rock:[14205862,.5],steep:[.2,.38],road:[12235952,.8],wall:26,wallW:20,bias:.45,drop:0,hills:40,sea:1,line:16777215,props:{palm:7,rock:5,bush:12,tuft:26,lamp:1}},city:{sky:{top:330004,mid:1055288,hor:3877468,low:658712,sun:[-.4,.5,-.75],sunCol:11126015,sunSize:.9,cloud:.35,cloudCol:4867698,cloudDark:1184810,ridge:[0,0],stars:.8,skyline:1},fog:[2301762,.0019],sun:[10334975,.9],hemi:[7635148,3812424,1.5],envI:1.5,exp:1.3,soil:[3816774,.1],rock:[5593702,.1],steep:[.9,.99],road:[9278371,.34],wall:0,wallW:10,bias:0,drop:0,hills:0,flat:1,night:1,wet:.75,line:16777215,props:{building:1,lamp:1,box:1},kerb:1,concrete:1},snow:{sky:{top:5210040,mid:11849702,hor:15985897,low:13621732,sun:[-.62,.3,-.72],sunCol:16773340,sunSize:1.3,cloud:.55,cloudCol:16777215,cloudDark:10465992,ridge:[.11,11124436],stars:0},fog:[14543090,.0018],sun:[16771535,3],hemi:[14083839,11123148,1],envI:.7,exp:.95,soil:[16054527,.05],rock:[11120827,.25],steep:[.3,.44],road:[12831443,.66],snow:1,wall:26,wallW:24,bias:.1,drop:36,hills:80,line:16760362,props:{pineS:22,rock:4},fall:"snow"},storm:{sky:{top:1317412,mid:2897476,hor:5661035,low:1843494,sun:[.35,.5,-.8],sunCol:9413821,sunSize:.2,cloud:.95,cloudCol:6122362,cloudDark:1514790,ridge:[.1,2831421],stars:0},fog:[4937570,.0025],sun:[11847388,1.3],hemi:[9677250,4474428,1.5],envI:1.2,exp:1.22,soil:[6713420,.4],rock:[9277330,.3],steep:[.2,.38],road:[9146519,.3],wall:34,wallW:16,bias:.15,drop:44,hills:60,night:.6,wet:.9,line:16777215,props:{pine:14,rock:6,tuft:30,lamp:.34},fall:"rain",kerb:1}};var Gt=i=>new We(i),_n=A;tt.opaque_fragment+=`
if(!(gl_FragColor.r<1e4&&gl_FragColor.g<1e4&&gl_FragColor.b<1e4))gl_FragColor.rgb=vec3(0.);
`;var wa=new Uint8Array(512);{let i=xn(77),e=[...Array(256).keys()];for(let t=255;t;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let t=0;t<512;t++)wa[t]=e[t&255]}function ts(i,e){let t=Math.floor(i),n=Math.floor(e);i-=t,e-=n,i=i*i*(3-2*i),e=e*e*(3-2*e);let s=(r,o)=>wa[wa[t+r&255]+(n+o&255)]/255;return Qe(Qe(s(0,0),s(1,0),i),Qe(s(0,1),s(1,1),i),e)}var Gg=(i,e,t=4)=>{let n=0,s=.5,r=0;for(let o=0;o<t;o++)n+=s*ts(i,e),r+=s,i=i*2.03+17,e=e*2.03+9,s*=.5;return n/r},fi;function Ug(){if(fi)return fi;let i=256,e=new Uint8Array(i*i*4),t=(n,s,r,o)=>wa[wa[(n%r+r)%r+o]+(s%r+r)%r]/255;for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=0,o=.5,a=0;for(let l=8,u=0;l<=128;l*=2,u++){let h=s/i*l,f=n/i*l,p=Math.floor(h),_=Math.floor(f),y=h-p,m=f-_;y=y*y*(3-2*y),m=m*m*(3-2*m),r+=o*Qe(Qe(t(p,_,l,u),t(p+1,_,l,u),y),Qe(t(p,_+1,l,u),t(p+1,_+1,l,u),y),m),a+=o,o*=.5}let c=(n*i+s)*4;e[c]=e[c+1]=e[c+2]=je((r/a-.5)*1.5+.5,0,1)*255,e[c+3]=255}return fi=new Ks(e,i,i),fi.wrapS=fi.wrapT=Sn,fi.magFilter=Jt,fi.minFilter=jn,fi.generateMipmaps=!0,fi.anisotropy=4,fi.needsUpdate=!0,fi}var iS=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.07+vec2(13.1,7.7);a*=.5;}return s;}`;function sS(i,e){let t=new tn(2048,1024,{type:Cn,magFilter:Jt,minFilter:Jt});t.texture.mapping=Zr,t.texture.wrapS=Sn;let n=h=>({value:h}),s=new _n(...e.sun).normalize(),r=new Rt({depthTest:!1,uniforms:{top:n(Gt(e.top)),mid:n(Gt(e.mid)),hor:n(Gt(e.hor)),low:n(Gt(e.low)),sun:n(s),sc:n(Gt(e.sunCol)),ss:n(e.sunSize),cl:n(e.cloud),cc:n(Gt(e.cloudCol)),cd:n(Gt(e.cloudDark)),rh:n(e.ridge[0]),rc:n(Gt(e.ridge[1])),st:n(e.stars),sl:n(e.skyline||0)},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 top,mid,hor,low,sun,sc,cc,cd,rc;uniform float ss,cl,rh,st,sl;${iS}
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
  c=mix(c,low,smoothstep(.0,-.05,d.y));gl_FragColor=vec4(c,1.);}`}),o=new et(new pn(2,2),r),a=new Pn(-1,1,1,-1,0,1),c=i.getRenderTarget();i.setRenderTarget(t),i.render(o,a),i.setRenderTarget(c),r.dispose(),o.geometry.dispose();let l=new no(i),u=l.fromEquirectangular(t.texture);return l.dispose(),{rt:t,env:u,sun:s}}function Wg(i,e,t){let n=new Et({roughness:e.wet?.72:.95,metalness:0,envMapIntensity:e.night?.5:.45});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:Ug()},tS:{value:i.soil},tR:{value:i.rock},cS:{value:Gt(e.soil[0])},cR:{value:Gt(e.rock[0])},sat:{value:new qe(e.soil[1],e.rock[1])},steep:{value:new qe(...t?[-2,-1]:e.steep)},snow:{value:e.snow||0}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
    diffuseColor.rgb=mix(sc_,rc_,k);gK=k;`).replace("#include <normal_fragment_maps>","float far=BUMP*clamp(1.-length(vViewPosition)/90.,0.,1.);if(far>0.){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float h0=hh(wP,wN,gK),bx=hh(wP+dFdx(wP),wN,gK)-h0,by=hh(wP+dFdy(wP),wN,gK)-h0;vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);    vec3 nn=abs(det)*normal-sign(det)*(bx*r1+by*r2)*.42*far;float l2=dot(nn,nn);if(l2>1e-24)normal=nn*inversesqrt(l2);}")},n.customProgramCacheKey=()=>"ground"+!!i.bump,n}function rS(i,e){let t=new Et({map:i.road,normalMap:i.roadN,normalScale:new qe(.35,.35),roughness:e.road[1],color:e.road[0],envMapIntensity:e.wet?1.5:.8});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tN:{value:Ug()},line:{value:Gt(e.line)},wet:{value:e.wet||0},kerb:{value:e.kerb||0},snow:{value:e.snow||0}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
normal=normalize(mix(normal,nonPerturbedNormal,pud*.94));`)},t.customProgramCacheKey=()=>"road",t}function ao(i){let e=[],t=[],n=[],s=new We;for(let[o,a,c]of i)if(o=o.index?o.toNonIndexed():o,c&&o.applyMatrix4(c),o.attributes.normal||o.computeVertexNormals(),e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),o.attributes.color)n.push(...o.attributes.color.array);else{s.set(a);for(let l=0;l<o.attributes.position.count;l++)n.push(s.r,s.g,s.b)}let r=new lt;return r.setAttribute("position",new Re(e,3)),r.setAttribute("normal",new Re(t,3)),r.setAttribute("color",new Re(n,3)),r}var cn=(i,e,t,n=0,s=0,r=0,o=1)=>new De().compose(new _n(i,e,t),new Mn().setFromEuler(new In(n,s,r)),typeof o=="number"?new _n(o,o,o):new _n(...o)),Kn=(i,e,t)=>new vi(i,e,t),ar=(i,e,t,n=6,s=!1)=>new Fr(i,e,t,n,1,s);function qg(i,e){let t=xn(e),n=[[ar(.1,.2,2.4,5),4929576,cn(0,1.2,0)]],s=6,r=12;for(let o=0;o<s;o++){let a=o/s,c=(1.75*(1-a)+.25)*(.9+t()*.2),l=1.1+a*6.2,u=2*(1-a*.45),h=[],f=[],p=new _n(0,l+u,0),_=t()*6,y=[...Array(r)].map((d,M)=>{let x=_+M/r*6.2832,O=c*(M%2?.66:1)*(.86+t()*.28);return new _n(Math.cos(x)*O,l-(M%2?0:.32)+t()*.16,Math.sin(x)*O)}),m=Gt(i?3099196:1915424),g=Gt(i?15923199:5208629),z=Gt(i?12899554:3498026);for(let d=0;d<r;d++){let M=y[d],x=y[(d+1)%r];h.push(p.x,p.y,p.z,x.x,x.y,x.z,M.x,M.y,M.z),f.push(m.r,m.g,m.b,...(d%2?[g,z]:[z,g]).flatMap(O=>[O.r,O.g,O.b]))}let k=new lt;k.setAttribute("position",new Re(h,3)),k.setAttribute("color",new Re(f,3)),k.computeVertexNormals(),n.push([k])}return ao(n)}function Ag(i,e,t,n,s,r){let o=[],a=[],c=[],l=[],u=Gt(s),h=Gt(r),f=new _n,p=new _n,_=new _n,y=new _n,m=new _n(0,1,0);for(let[z,k,d,M]of e)for(let x=0;x<t;x++){let O=i()*2-1,N=i()*6.283,v=Math.sqrt(1-O*O),w=.72+i()*.3;_.set(v*Math.cos(N),O,v*Math.sin(N)),y.set(z,k,d).addScaledVector(_,M*w),f.crossVectors(m,_).normalize().applyAxisAngle(_,i()*6.3),p.crossVectors(_,f),_.y+=.35,_.normalize();let E=n*(.75+i()*.5),W=je(.5+(y.y-k)/M*.45+(i()-.5)*.3,0,1);for(let[K,F]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(y.x+(f.x*K+p.x*F)*E,y.y+(f.y*K+p.y*F)*E,y.z+(f.z*K+p.z*F)*E),a.push(_.x,_.y,_.z),c.push(K/2+.5,F/2+.5),l.push(Qe(u.r,h.r,W),Qe(u.g,h.g,W),Qe(u.b,h.b,W))}let g=new lt;for(let[z,k,d]of[["position",o,3],["normal",a,3],["uv",c,2],["color",l,3]])g.setAttribute(z,new Re(k,d));return g}var oS=()=>di(128,128,i=>{let e=xn(8);for(let t=0;t<120;t++){let n=e()*6.3,s=Math.sqrt(e())*50,r=150+e()*105|0;i.save(),i.translate(64+Math.cos(n)*s,64+Math.sin(n)*s),i.rotate(e()*6.3),i.fillStyle=`rgb(${r},${r},${r*.92|0})`,i.beginPath(),i.ellipse(0,0,8.5,3.6,0,0,7),i.fill(),i.restore()}}),aS=i=>ao([[ar(.12,.27,4.2,6),5521452,cn(0,2.1,0)],[ar(.05,.1,2,4),5521452,cn(.6,3.3,.2,.2,0,-.7)],[ar(.05,.1,2,4),5521452,cn(-.6,3.4,-.2,-.2,0,.7)]]);function cS(i){let e=xn(i),t=[],n=0,s=0;for(let r=0;r<7;r++){let o=n+.05+r*.035;t.push([ar(.15-r*.01,.19-r*.011,1.15,6),r%2?8414538:7164988,cn((n+o)/2,s+.52,0,0,0,-Math.atan2(o-n,1.05))]),n=o,s+=1.05}for(let r=0;r<11;r++){let o=r/11*6.283+e()*.3,a=2.9+e()*.7,c=.5+e()*.5,l=[],u=[],h=6,f=Gt(3099934),p=Gt(9085511),_=null;for(let m=0;m<=h;m++){let g=m/h,z=a*g,k=c*z*.75-z*z*.31,d=.42*Math.sin(Math.min(1,g*1.25+.12)*3)*(1-g*.55)+.02,M=Math.cos(o),x=Math.sin(o),O=[new _n(n+M*z-x*d,s+k-.16*d*2,x*z+M*d),new _n(n+M*z,s+k+.1,x*z),new _n(n+M*z+x*d,s+k-.16*d*2,x*z-M*d)];if(_)for(let[N,v]of[[0,1],[1,2]]){for(let w of[_[N],_[v],O[v],_[N],O[v],O[N]])l.push(w.x,w.y,w.z);for(let w=0;w<6;w++){let E=f.clone().lerp(p,g*.8+(v-1)*.15);u.push(E.r,E.g,E.b)}}_=O}let y=new lt;y.setAttribute("position",new Re(l,3)),y.setAttribute("color",new Re(u,3)),y.computeVertexNormals(),t.push([y])}return ao(t)}var lS=()=>ao([[new Zi(.24,2.6,3,9),6257987,cn(0,1.5,0)],[new Zi(.15,.8,3,8),5797184,cn(.62,1.95,0)],[new Zi(.14,.35,3,8),5797184,cn(.4,1.5,0,0,0,1.5)],[new Zi(.14,.6,3,8),6718281,cn(-.55,1.6,.1)],[new Zi(.13,.28,3,8),5797184,cn(-.33,1.28,.05,0,0,1.5)]]);function uS(i,e){let t=xn(5),n=[],s=[],r=Gt(i),o=Gt(e);for(let c=0;c<9;c++){let l=t()*6.3,u=t()*.22,h=Math.cos(l)*u,f=Math.sin(l)*u,p=.045,_=.35+t()*.4,y=.25*t(),m=t()*6.3;n.push(h-p*Math.cos(m),0,f-p*Math.sin(m),h+p*Math.cos(m),0,f+p*Math.sin(m),h+Math.cos(l)*y,_,f+Math.sin(l)*y),s.push(r.r,r.g,r.b,r.r,r.g,r.b,o.r,o.g,o.b)}let a=new lt;return a.setAttribute("position",new Re(n,3)),a.setAttribute("color",new Re(s,3)),a.setAttribute("normal",new Re(n.map((c,l)=>l%3===1?1:0),3)),a}function di(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Yo(s);return r.colorSpace=Nt,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Sn),r}var hS=()=>di(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffff88"),e.addColorStop(1,"#ffffff00"),i.fillStyle=e,i.fillRect(0,0,64,64)}),fS=(i,e,t,n=512,s=128,r="900 italic 84px Display,sans-serif")=>di(n,s,o=>{o.fillStyle=e,o.fillRect(0,0,n,s),o.fillStyle=t,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,n/2,s/2+4,n-40)});function Lg(i,e,t,n){let s=Tg[e.def.env],r=new Dt,o=xn(e.id.length*977+e.N),a=[],c=sS(i,s.sky),l=G=>(a.push(G),G),u=l(Wg(t,s)),h=l(Wg(t,s,!0)),f=l(rS(t,s)),p=l(new Et({vertexColors:!0,roughness:.9,side:gn,envMapIntensity:.5})),_=l(new Et({color:12172994,metalness:.65,roughness:.42,envMapIntensity:1.1,side:gn})),y=l(new Et({vertexColors:!0,roughness:.6,metalness:.1})),m=0,g=[];for(let G=0;G<e.N;G+=14)g.push([e.X[G],e.Z[G],e.Y[G]]);let z=(G,U)=>{let oe=0,D=0;for(let[Z,le,C]of g){let B=(Z-G)**2+(le-U)**2+300,X=1/(B*B);oe+=C*X,D+=X}return oe/D};function k(G,U,oe){let D=oe.i,Z=oe.d,le=oe.a>0?1:-1,C=e.Y[D]-je(oe.a,-11,11)*e.B[D];if(Z<10.6)return C-.3;if(s.flat)return C-.04;let B=Nn(10.6,13,Z),X=(ts(G*.0105+37,U*.0105+5)-.5)*2.4+s.bias,se=Nn(34,120,Z),I=se>0?Qe(C,z(G,U),se):C;if(s.sea){if(le>0){let it=Nn(15,62,Z);return Qe(C,-9+ts(G*.05,U*.05)*3,it)-.3+B*.3+ts(G*.11,U*.11)*2.2*Nn(15,24,Z)*(1-it)}X=Math.max(X,.3)}let j=Math.abs(ts(G*.021+4,U*.021)-.5)*2,ie=Gg(G*.017,U*.017,4),de=Math.max(0,X),Oe=Math.max(0,-X-.1),xe=de*s.wall*Nn(12.2,12.2+s.wallW,Z)*(.45+.8*ie+.35*j)+de*s.wall*.9*Nn(12.2+s.wallW*.8,90,Z)*ie,nt=de*Nn(13,17,Z);if(xe+=nt*((ts(G*.13+7,U*.13)-.5)*6+(ts(G*.33,U*.33)-.5)*2.4),s.strata){let it=xe/s.strata,Be=Math.floor(it),yt=it-Be;xe=Qe(xe,(Be+Nn(.55,.95,yt))*s.strata,.72*Math.min(1,nt*1.6))}return xe-=Oe*s.drop*Nn(14,64,Z)*(.7+.5*ie),xe+=s.hills*(Gg(G*.0048+9,U*.0048,5)-.36)*Nn(20,170,Z)*1.5,xe+=(ts(G*.16,U*.16)-.5)*1.1*Nn(12,20,Z)*(s.snow?.5:1),xe=Qe(C-.3,I+xe-.05,B),s.sea?Qe(xe,-9,Nn(120,230,Z)):xe}let d=1e9,M=-1e9,x=1e9,O=-1e9;for(let G=0;G<e.N;G++)d=Math.min(d,e.X[G]),M=Math.max(M,e.X[G]),x=Math.min(x,e.Z[G]),O=Math.max(O,e.Z[G]);let N=s.flat?190:290,v=s.flat?18:11,w=Math.ceil((M-d+2*N)/v)+1,E=Math.ceil((O-x+2*N)/v)+1,W=d-N,K=x-N,F=new Float32Array(w*E).fill(1e9),Q=new Int32Array(w*E).fill(-1),te=Math.ceil(N/v);for(let G=0;G<e.N;G+=4){let U=Math.round((e.X[G]-W)/v),oe=Math.round((e.Z[G]-K)/v);for(let D=Math.max(0,oe-te);D<=Math.min(E-1,oe+te);D++){let Z=(K+D*v-e.Z[G])**2;for(let le=Math.max(0,U-te),C=D*w+le;le<=Math.min(w-1,U+te);le++,C++){let B=W+le*v-e.X[G],X=B*B+Z;X<F[C]&&(F[C]=X,Q[C]=G)}}}let ae=new Float32Array(w*E),$={};for(let G=0;G<E;G++)for(let U=0;U<w;U++){let oe=G*w+U,D=Q[oe];if(D<0||F[oe]>N*N){Q[oe]=-1;continue}let Z=W+U*v,le=K+G*v,C=F[oe];for(let B=-3;B<=3;B++){let X=e.closed?(D+B+e.N)%e.N:je(D+B,0,e.N-1),se=(e.X[X]-Z)**2+(e.Z[X]-le)**2;se<C&&(C=se,Q[oe]=X)}D=Q[oe],$.i=D,$.d=Math.sqrt(C),$.a=(Z-e.X[D])*Math.cos(e.H[D])-(le-e.Z[D])*Math.sin(e.H[D]),ae[oe]=k(Z,le,$)-($.d<16?3.2:Qe(2.6,0,Nn(22,34,$.d)))}let me=(G,U)=>{let oe=(Z,le)=>(Z=je(Z,0,w-1),le=je(le,0,E-1),Q[le*w+Z]<0?ae[U*w+G]:ae[le*w+Z]);return new _n(oe(G-1,U)-oe(G+1,U),2*v,oe(G,U-1)-oe(G,U+1)).normalize()},ve=(G,U)=>{let oe=(G-W)/v,D=(U-K)/v,Z=Math.floor(oe),le=Math.floor(D);if(le<0||Z<0||le>E-2||Z>w-2)return null;let C=le*w+Z;if(Q[C]<0||Q[C+1]<0||Q[C+w]<0||Q[C+w+1]<0)return null;let B=oe-Z,X=D-le;return B+X<1?ae[C]+(ae[C+1]-ae[C])*B+(ae[C+w]-ae[C])*X:ae[C+w+1]+(ae[C+w]-ae[C+w+1])*(1-B)+(ae[C+1]-ae[C+w+1])*(1-X)},Te=24;for(let G=0;G<E-1;G+=Te)for(let U=0;U<w-1;U+=Te){let oe=[],D=[],Z=[],le=Math.min(Te,w-1-U),C=Math.min(Te,E-1-G);for(let se=0;se<=C;se++)for(let I=0;I<=le;I++){let j=(G+se)*w+U+I;oe.push(W+(U+I)*v,ae[j],K+(G+se)*v);let ie=Q[j]<0?{x:0,y:1,z:0}:me(U+I,G+se);if(D.push(ie.x,ie.y,ie.z),I<le&&se<C&&Q[j]>=0&&Q[j+1]>=0&&Q[j+w]>=0&&Q[j+w+1]>=0){let de=se*(le+1)+I;Z.push(de,de+le+1,de+1,de+1,de+le+1,de+le+2)}}if(!Z.length)continue;let B=new lt;B.setAttribute("position",new Re(oe,3)),B.setAttribute("normal",new Re(D,3)),B.setIndex(Z);let X=new et(B,u);X.receiveShadow=!0,r.add(X)}if(s.sea){let G=di(256,256,(oe,D,Z)=>{let le=oe.createImageData(D,Z),C=(B,X)=>{let se=0;for(let I=1;I<7;I++)se+=Math.sin((B*[1,2,3,-2,5,-4][I-1]+X*[2,-1,3,4,-3,5][I-1])/D*6.2832+I*1.9)/I**.7;return se};for(let B=0;B<Z;B++)for(let X=0;X<D;X++){let se=C(X-1,B)-C(X+1,B),I=C(X,B-1)-C(X,B+1),j=(B*D+X)*4;le.data[j]=128+se*190,le.data[j+1]=128+I*190,le.data[j+2]=235,le.data[j+3]=255}oe.putImageData(le,0,0)},!0);G.colorSpace=hi,G.repeat.set(330,330);let U=new et(new pn(9e3,9e3),l(new Et({color:879238,roughness:.16,metalness:0,normalMap:G,normalScale:new qe(.32,.32),envMapIntensity:1.1})));U.rotation.x=-Math.PI/2,U.position.set((d+M)/2,m,(x+O)/2),r.add(U),r.userData.water=G}let He=60,dt=[],zt=[];function ct(G,U,oe,D,Z,le,C){let B=[],X=[],se=[],I=[],j=[],ie=D.length,de={};for(let nt=U;nt<=oe;nt++){let it=e.closed?nt%e.N:Math.min(nt,e.N-1);for(let Be=0;Be<ie;Be++){e.point(it*e.ds+1e-4,D[Be],de);let yt=le?le(de,D[Be],it,Be):de.y;if(B.push(de.x,yt,de.z),se.push((D[Be]+10)/7.3,nt*e.ds/7.3),I.push(D[Be],nt*e.ds,e.K[it]),nt>U&&Be){let Wt=(nt-U)*ie+Be;j.push(Wt-ie-1,Wt-ie,Wt,Wt-ie-1,Wt,Wt-1)}}}let Oe=new lt;Oe.setAttribute("position",new Re(B,3)),Oe.setAttribute("uv",new Re(se,2)),C&&Oe.setAttribute("rd",new Re(I,3)),Oe.setIndex(j),Oe.computeVertexNormals();let xe=new et(Oe,Z);return xe.receiveShadow=!0,G.add(xe),xe}let re=[[0,.4],[.07,.46],[.07,.53],[0,.59],[0,.63],[.07,.69],[.07,.76],[0,.82]],ce=[[0,0],[-.34,.02],[-.26,.3],[-.1,.86],[.1,.86],[.16,0]];function ze(G,U,oe,D,Z,le,C){let B=[],X=[],se=[],I=le.length,j={};for(let Oe=U;Oe<=oe;Oe++){let xe=e.closed?Oe%e.N:Math.min(Oe,e.N-1),nt=xe*e.ds+1e-4;for(let it=0;it<I;it++){if(e.point(nt,D*(Z-le[it][0]*(le===ce?-1:1)),j),B.push(j.x,j.y+le[it][1],j.z),le===ce){let Be=Math.floor(Oe/3)%2;se.push(...it>1&&it<5&&Be?[.62,.05,.05]:it>1&&it<5?[.78,.78,.8]:[.3,.3,.33])}if(Oe>U&&it){let Be=(Oe-U)*I+it;D>0?X.push(Be-I-1,Be-I,Be,Be-I-1,Be,Be-1):X.push(Be-I-1,Be,Be-I,Be-I-1,Be-1,Be)}}}let ie=new lt;ie.setAttribute("position",new Re(B,3)),se.length&&ie.setAttribute("color",new Re(se,3)),ie.setIndex(X),ie.computeVertexNormals();let de=new et(ie,C);de.castShadow=!!n.shadows,de.receiveShadow=!0,G.add(de)}let Xe=l(new Et({map:l(oS()),alphaTest:.42,vertexColors:!0,side:gn,roughness:.85,envMapIntensity:.5})),we={post:[ao([[Kn(.1,.86,.14),9146516,cn(0,.34,0)],[Kn(.07,.16,.05),16774096,cn(0,.9,0)],[Kn(.075,.07,.055),16747039,cn(0,.9,0)]]),y]},Ve=s.props,kt=G=>[0,1,2].map(G);Ve.pine&&kt(G=>we["pine"+G]=[qg(0,G+3),p]),Ve.pineS&&kt(G=>we["pineS"+G]=[qg(1,G+3),p]),Ve.leaf&&kt(G=>{let U=xn(G+40);we["leaf"+G]=[aS(),p],we["leafC"+G]=[Ag(U,[[0,5,0,1.75],[1.25+U()*.4,4,.5,1.25],[-1.2,4.2,-.6,1.2],[.2,3.9,-1.2,1.1]],30,.62,1914130,[8824890,7839804,10135612][G]),Xe]}),Ve.palm&&kt(G=>we["palm"+G]=[cS(G+2),p]),Ve.cactus&&kt(G=>we["cactus"+G]=[lS(),p]),Ve.rock&&kt(G=>{let U=new Jo(1,1),oe=U.attributes.position,D=new _n;for(let Z=0;Z<oe.count;Z++)D.fromBufferAttribute(oe,Z),D.multiplyScalar(.55+.95*ts(D.x*1.7+G*9.3+D.y*1.3,D.z*1.7+G*4.1)),oe.setXYZ(Z,D.x*1.15,D.y*.85,D.z);U.computeVertexNormals(),we["rock"+G]=[U,h]}),Ve.bush&&kt(G=>we["bush"+G]=[Ag(xn(G+9),[[0,.3,0,.5],[.45,.22,.2,.36]],15,.26,s.sea?2898456:6179882,s.sea?9083472:12756840),Xe]),Ve.tuft&&kt(G=>we["tuft"+G]=[uS(s.sea?7234104:4151842,s.sea?13809779:10466634),p]);let q=l(new Lt({color:s.night?Gt(16767392).multiplyScalar(5):16118504}));Ve.lamp&&(we.lamp=[ao([[ar(.07,.12,7.6,6),4870232,cn(0,3.8,0)],[Kn(2.5,.09,.12),4870232,cn(-1.2,7.55,0,0,0,-.05)],[Kn(.8,.12,.3),3817286,cn(-2.4,7.6,0)]]),y],we.lampH=[Kn(.7,.05,.24).translate(-2.4,7.51,0),q]);let vt=l(new Lt({map:l(di(128,128,G=>{let U=G.createRadialGradient(64,64,0,64,64,63);for(let oe=0;oe<=10;oe++)U.addColorStop(oe/10,`rgba(255,255,255,${(Math.cos(oe/10*Math.PI)*.5+.5)**1.6})`);G.fillStyle=U,G.fillRect(0,0,128,128)})),color:Gt(16764826).multiplyScalar(s.flat?.26:.3),blending:Bn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Ve.lamp&&s.night&&(we.pool=[new pn(19,20).rotateX(-Math.PI/2),vt]);let Ye=[1,-1].map(G=>l(new Et({map:l(di(128,128,U=>{U.fillStyle="#f5b700",U.fillRect(0,0,128,128),U.translate(64,64),U.scale(G,1),U.lineWidth=28,U.strokeStyle="#15181b",U.beginPath(),U.moveTo(-32,-70),U.lineTo(28,0),U.lineTo(-32,70),U.stroke()})),roughness:.5,emissive:16777215,emissiveIntensity:s.night?.5:.08})));Ye.forEach(G=>{G.emissiveMap=G.map}),we.chevR=[Kn(1.3,1.3,.06).translate(0,1.65,0),Ye[0]],we.chevL=[Kn(1.3,1.3,.06).translate(0,1.65,0),Ye[1]];let Ie=s.flat&&[0,1,2].map(G=>l(di(128,256,(U,oe,D)=>{U.fillStyle="#000",U.fillRect(0,0,oe,D);let Z=xn(G+4);for(let le=0;le<16;le++)for(let C=0;C<8;C++)Z()<.42&&(U.fillStyle=[["#ffd59a","#ffc06a","#fff1d6"],["#9fd4ff","#d6ecff","#6fb7ff"],["#ffd0f0","#ffb36b","#a5e7ff"]][G][Math.floor(Z()*3)],U.globalAlpha=.35+Z()*.65,U.fillRect(C*16+3,le*16+4,10,8),U.globalAlpha=1)},!0))),Ce=Ie&&Ie.map(G=>l(new Et({color:1712176,roughness:.35,metalness:.4,emissive:16777215,emissiveMap:G,emissiveIntensity:1.5}))),Ot=[16723320,1692671,16756768,9067519,3014576],Ne=s.flat&&Ot.map(G=>l(new Lt({color:Gt(G).multiplyScalar(3.2)}))),Je=s.flat&&[10827820,2973583,3963472,12159533,7106936].map(G=>l(new Et({color:G,roughness:.7}))),It=["APEX RUSH","PIPKIN MOTORS","NITRO HOUR","TIDELINE GT","RIDGE RADIO"].map((G,U)=>l(new Et({map:l(fS(G,["#d8321c","#f5b700","#15181b","#0f5a46","#fffdf2"][U],["#fffdf2","#15181b","#f5b700","#fffdf2","#15181b"][U])),roughness:.6,emissive:16777215,emissiveIntensity:s.night?.75:0})));It.forEach(G=>G.emissiveMap=G.map);let bt=[],T=new De,S=n.props,Y=Math.ceil((e.N-(e.closed?0:1))/He);for(let G=0;G<Y;G++){let U=new Dt,oe=new Dt,D=G*He,Z=Math.min(D+He,e.closed?e.N:e.N-1),le={},C={};U.add(oe),r.add(U);{let X=e.at((D+He/2)*e.ds);dt.push([oe,X.x,X.z])}let B=(X,se,I,j,ie,de=1,Oe=0,xe=0)=>(le[X]||(le[X]=[])).push(cn(se,I,j,Oe,ie,xe,de).clone());ct(U,D,Z,[-10.02,-9.3,-5,0,5,9.3,10.02],f,null,1);for(let X of[-1,1]){let se=[9.98,11,12.3,13.4,14.6,16,17.6,19.5,22,25,28.5,33].map(I=>I*X);X<0&&se.reverse(),ct(U,D,Z,se,u,(I,j,ie,de)=>{let Oe=Math.abs(j);if(Oe<11.5)return e.Y[ie]-j*e.B[ie]-(Oe<10?.02:.03);let xe=e.near(I.x,I.z,1);return xe?xe.d<Oe-4?k(I.x,I.z,xe)-3:k(I.x,I.z,{i:ie,d:Oe,a:j})-(Oe>30?1.6:0):I.y-4}),s.concrete?ze(U,D,Z,X,9.95,ce,y):ze(U,D,Z,X,9.86,re,_)}for(let X=D;X<Z;X++){let se=X*e.ds;if(!s.concrete&&X%2===0)for(let j of[-1,1])e.point(se,j*9.98,C),B("post",C.x,C.y,C.z,C.h);let I=e.K[X%e.N];if(X%9===0&&Math.abs(I)>.0052){let j=-Math.sign(I);e.point(se,j*11.3,C),B(I>0?"chevR":"chevL",C.x,C.y-.1,C.z,C.h)}if(Ve.lamp&&X%Math.round(17/Ve.lamp)===0){let j=X/Math.round(17/Ve.lamp)%2?1:-1;e.point(se,j*11.2,C);let ie=C.h+(j<0?Math.PI:0);B("lamp",C.x,C.y-.1,C.z,ie),B("lampH",C.x,C.y-.1,C.z,ie),s.night&&(e.point(se,j*8.4,C),bt.push(C.x,C.y+7.4,C.z),e.point(se,j*6,C),B("pool",C.x,C.y+.05,C.z,C.h,1,0,0))}}for(let[X,se]of Object.entries(Ve)){if(["lamp","building","box"].includes(X))continue;let I=X==="tuft"||X==="bush";for(let j=0;j<se*2*S;j++){let ie=(D+o()*(Z-D))*e.ds,de=o()<.5?-1:1,Oe=de*(I?11.6+o()*o()*26:14+o()**1.5*(X==="rock"?60:110));e.point(ie,Oe,C);let xe=e.near(C.x,C.z,3);if(!xe||xe.d<(I?11.4:13.5))continue;let nt=k(C.x,C.z,xe);if(xe.d>33&&(nt=ve(C.x,C.z),nt===null))continue;let it=k(C.x+1.2,C.z,xe),Be=k(C.x,C.z+1.2,xe),yt=Math.hypot(it-nt,Be-nt)/1.2;if(yt>(X==="rock"?.55:X.startsWith("pine")?1.1:.75)||s.sea&&nt<2)continue;let Wt=I?.7+o()*.9:X==="rock"?.5+o()*o()*3.4:X==="palm"?.8+o()*.5:.75+o()*.75,xo=Math.floor(o()*3),vo=o()*6.3,Ts=nt-(X==="rock"?(.3+yt*.7)*Wt:.12);B(X+xo,C.x,Ts,C.z,vo,Wt),X==="leaf"&&B("leafC"+xo,C.x,Ts,C.z,vo,Wt)}}if(Ve.building)for(let X of[-1,1])for(let se=D;se<Z;se+=10+Math.floor(o()*5)){let I=X*(25+o()*9),j=13+o()*9,ie=16+o()**2*72+(o()<.1?40:0),de=12+o()*10;e.point(se*e.ds,I+X*j*.3,C);let Oe=e.near(C.x,C.z,3);if(!Oe||Oe.d<11.5+Math.hypot(j,de)/2)continue;if(o()<.22){let Be=Je[Math.floor(o()*5)];for(let yt=0;yt<5;yt++){let Wt=new et(new vi(6,2.5,2.4),Je[Math.floor(o()*5)]);Wt.position.set(C.x+Math.cos(C.h)*0,C.y+1.25+2.5*(yt%3),C.z+(yt>2?2.6:0)),Wt.rotation.y=C.h+1.57,U.add(Wt)}continue}let xe=new vi(j,ie,de),nt=xe.attributes.uv;for(let Be=0;Be<nt.count;Be++){let yt=Math.floor(Be/4),Wt=yt<2?de:j;yt===2||yt===3?nt.setXY(Be,.01,.01):nt.setXY(Be,nt.getX(Be)*Math.round(Wt/3.2)/8,nt.getY(Be)*Math.round(ie/3.4)/16)}let it=new et(xe,Ce[Math.floor(o()*3)]);if(it.position.set(C.x,C.y+ie/2-.2,C.z),it.rotation.y=C.h,U.add(it),o()<.55){let Be=Ne[Math.floor(o()*5)],yt=o()<.5,Wt=new et(yt?Kn(.35,ie*.7,.35):Kn(.3,.45,de*.92),Be);Wt.position.set(-X*(j/2+.1),yt?0:ie*(.05+o()*.35)-ie*.15,yt?de/2*(o()<.5?1:-1):0),it.add(Wt)}}if(G%3===1){let X=o()<.5?-1:1,se=(D+20)*e.ds;e.point(se,X*15.5,C);let I=e.near(C.x,C.z,2);if(I&&I.d>14){let j=Math.max(k(C.x,C.z,I),C.y-1),ie=new et(Kn(9,2.6,.18),[_,_,_,_,It[Math.floor(G/3)%5],It[Math.floor(G/3+2)%5]]);ie.position.set(C.x,j+3.6,C.z),ie.rotation.y=C.h+X*-.32,ie.castShadow=!!n.shadows,U.add(ie);for(let de of[-3.4,3.4]){let Oe=new et(ar(.085,.085,4.4),_);Oe.position.set(de,-3.4,0),ie.add(Oe)}}}for(let[X,se]of Object.entries(le)){let[I,j]=we[X],ie=new Fs(I,j,se.length);se.forEach((de,Oe)=>ie.setMatrixAt(Oe,de)),ie.computeBoundingSphere(),ie.castShadow=!!n.shadows&&!/tuft|pool|lampH|post/.test(X),ie.receiveShadow=!/pool|lampH/.test(X),X==="pool"&&(ie.renderOrder=1),(/post|lampH|pool|chev/.test(X)?U:oe).add(ie)}}if(bt.length){let G=new lt;G.setAttribute("position",new Re(bt,3));let U=new Oi(G,l(new ws({map:l(hS()),size:6.5,color:Gt(16763276).multiplyScalar(.75),blending:Bn,transparent:!0,depthWrite:!1})));U.frustumCulled=!1,r.add(U)}function ne(G,U,oe,D,Z){let le=e.point(G,0),C=new Dt;C.position.set(le.x,le.y,le.z),C.rotation.y=le.h;let B=l(di(1024,128,(I,j,ie)=>{if(I.fillStyle=oe,I.fillRect(0,0,j,ie),Z)for(let de=0;de<j/32;de++)for(let Oe=0;Oe<4;Oe++)de>7&&de<24||(I.fillStyle=(de+Oe)%2?"#fffdf2":"#15181b",I.fillRect(de*32,Oe*32,32,32));I.fillStyle=D,I.font="900 italic 104px Display,sans-serif",I.textAlign="center",I.textBaseline="middle",I.fillText(U,j/2,ie/2+6)})),X=l(new Et({map:B,roughness:.6,emissive:16777215,emissiveMap:B,emissiveIntensity:s.night?.8:.05})),se=new et(Kn(23,2.5,.5),[_,_,_,_,X,X]);se.position.y=6.9,C.add(se);for(let I of[-11.1,11.1])for(let j of[-.5,.5]){let ie=new et(Kn(.28,8.2,.28),_);ie.position.set(I,4.05,j),C.add(ie)}if(C.traverse(I=>{I.castShadow=!!n.shadows}),r.add(C),Z){let I=l(di(512,64,(ie,de,Oe)=>{for(let xe=0;xe<32;xe++)for(let nt=0;nt<4;nt++)ie.fillStyle=(xe+nt)%2?"#f4f2ea":"#17191b",ie.fillRect(xe*16,nt*16,16,16)})),j=ue(G,I);r.add(j)}}function ue(G,U){let oe=new pn(18.4,2.4).rotateX(-Math.PI/2),D=e.at(G),Z=new et(oe,l(new Et({map:U,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2})));return Z.position.set(D.x,D.y+.02,D.z),Z.rotation.set(Math.atan(D.g),D.h,-D.b,"YXZ"),Z}e.closed?ne(2,e.name||"APEX RUSH","#15181b","#f5b700",!0):(ne(e.start+4,"START","#0f5a46","#fffdf2"),ne(e.start+e.total,"FINISH","#15181b","#fffdf2",!0));let ee=new Js(s.sun[0],s.sun[1]),Ge=new ta(...s.hemi);if(r.add(ee,ee.target,Ge),n.shadows){ee.castShadow=!0,ee.shadow.mapSize.set(n.shadows,n.shadows);let G=ee.shadow.camera;G.left=G.bottom=-58,G.right=G.top=58,G.near=10,G.far=420,ee.shadow.bias=-6e-4,ee.shadow.normalBias=.12}let ge=l(new Lt({map:c.rt.texture,side:an,fog:!1,depthWrite:!1})),ke=new et(new Bo(1e3,48,32),ge);ge.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 dr;`).replace("#include <begin_vertex>",`#include <begin_vertex>
dr=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 dr;`).replace("#include <map_fragment>","{vec3 d=normalize(dr);vec2 k=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);diffuseColor.rgb=textureGrad(map,k,vec2(0.),vec2(0.)).rgb;}")},ke.renderOrder=-10,ke.frustumCulled=!1,r.add(ke);let be=c.sun.clone();return be.y<.22&&(be.y=.26),be.normalize(),{root:r,e:s,envMap:c.env.texture,sun:ee,hemi:Ge,height:k,dir:be,update(G,U,oe,D){for(let[Z,le,C]of dt)Z.visible=(le-U.position.x)**2+(C-U.position.z)**2<n.far*n.far;ke.position.copy(U.position),ee.target.position.copy(oe),ee.position.copy(oe).addScaledVector(be,180),r.userData.water&&r.userData.water.offset.set(D*.012,D*.007)},dispose(){var G,U,oe;r.traverse(D=>{var Z;(Z=D.geometry)==null||Z.dispose(),D.isInstancedMesh&&D.dispose()});for(let D of a)(G=D.map)!=null&&G.isCanvasTexture&&D.map.dispose(),D.dispose();c.rt.dispose(),c.env.dispose(),(oe=(U=ee.shadow)==null?void 0:U.map)==null||oe.dispose()}}}function of(i,e){if(e===_h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Hr||e===da){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Hr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ul=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new bf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);o=Bi.resolveURL(l,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Yr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jg){try{o[rt.KHR_BINARY_GLTF]=new Cf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Af(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new hf;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Nf(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Ef;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new Tf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function dS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uf=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new We(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],on);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Js(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ia(u),l.distance=h;break;case"spot":l=new Ds(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},hf=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(a,a)}return Promise.all(r)}},pf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],on),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(r)}},vf=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Mf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},zf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},kf=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}},bf=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let _ of h){let y=new De,m=new A,g=new Mn,z=new A(1,1,1),k=new Fs(_.geometry,_.material,f);for(let d=0;d<f;d++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,d),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,d),c.SCALE&&z.fromBufferAttribute(c.SCALE,d),k.setMatrixAt(d,y.compose(m,g,z));for(let d in c)if(d==="_COLOR_0"){let M=c[d];k.instanceColor=new ys(M.array,M.itemSize,M.normalized)}else d!=="TRANSLATION"&&d!=="ROTATION"&&d!=="SCALE"&&_.geometry.setAttribute(d,c[d]);Tt.prototype.copy.call(k,_),this.parser.assignFinalMaterial(k),p.push(k)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},jg="glTF",xa=12,Rg={JSON:1313821514,BIN:5130562},Cf=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xa,r=new DataView(e,xa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Rg.JSON){let l=new Uint8Array(e,xa+o,a);this.content=n.decode(l)}else if(c===Rg.BIN){let l=xa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Wf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Wf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=co[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(let _ in p.attributes){let y=p.attributes[_],m=c[_];m!==void 0&&(y.normalized=m)}h(p)},a,l,on,f)})})}},Ef=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Tf=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Ll=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,_=e*l,y=_-l,m=-2*p+3*f,g=p-f,z=1-m,k=g-f+h;for(let d=0;d!==a;d++){let M=o[y+d+a],x=o[y+d+c]*u,O=o[_+d+a],N=o[_+d]*u;r[d]=z*M+k*x+m*O+g*N}return r}},pS=new Mn,Gf=class extends Ll{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return pS.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vg={9728:rn,9729:Jt,9984:jc,9985:Qr,9986:$s,9987:jn},Ig={33071:wi,33648:qr,10497:Sn},af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gS={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Is},cf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),i.DefaultMaterial}function cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _S(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function yS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wS(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lf(t.attributes):e=i.indices+":"+lf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+lf(i.targets[n]);return e}function lf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vS=new De,Af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ea(this.options.manager):this.textureLoader=new sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return cr(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=af[s.type],a=co[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new St(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=af[s.type],l=co[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,y,m;if(p&&p!==h){let g=Math.floor(f/p),z="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,k=t.cache.get(z);k||(y=new l(a,g*p,s.count*p/u),k=new Ir(y,p/u),t.cache.add(z,k)),m=new Pr(k,c,f%p/u,_)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),m=new St(y,c,_);if(s.sparse!==void 0){let g=af.SCALAR,z=co[s.sparse.indices.componentType],k=s.sparse.indices.byteOffset||0,d=s.sparse.values.byteOffset||0,M=new z(o[1],k,s.sparse.count*g),x=new l(o[2],d,s.sparse.count*c);a!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let O=0,N=M.length;O<N;O++){let v=M[O];if(m.setX(v,x[O*c]),c>=2&&m.setY(v,x[O*c+1]),c>=3&&m.setZ(v,x[O*c+2]),c>=4&&m.setW(v,x[O*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Vg[f.magFilter]||Jt,u.minFilter=Vg[f.minFilter]||jn,u.wrapS=Ig[f.wrapS]||Sn,u.wrapT=Ig[f.wrapT]||Sn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==rn&&u.minFilter!==Jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(y){let m=new Ut(y);m.needsUpdate=!0,f(m)}),t.load(Bi.resolveURL(h,r.path),_,void 0,p)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Gi(h,o),h.userData.mimeType=o.mimeType||xS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ws,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Kr,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Nt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);let u=r.alphaMode||cf.OPAQUE;if(u===cf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===cf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Lt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Lt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Lt){let h=r.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],on)}return r.emissiveTexture!==void 0&&o!==Lt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&cr(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Pg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=wS(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Pg(new lt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?mS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,_=u.length;p<_;p++){let y=u[p],m=o[p],g,z=l[p];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Xo(y,z):new et(y,z),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?g.geometry=of(g.geometry,da):m.mode===$n.TRIANGLE_FAN&&(g.geometry=of(g.geometry,Hr));else if(m.mode===$n.LINES)g=new Zs(y,z);else if(m.mode===$n.LINE_STRIP)g=new Ys(y,z);else if(m.mode===$n.LINE_LOOP)g=new Fo(y,z);else if(m.mode===$n.POINTS)g=new Oi(y,z);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&yS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Gi(g,r),m.extensions&&cr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,_=h.length;p<_;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&cr(s,h[0],r),h[0];let f=new Dt;r.extensions&&cr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,_=h.length;p<_;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(Oh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ko(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let p=s.channels[h],_=s.samplers[p.sampler],y=p.target,m=y.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,z=s.parameters!==void 0?s.parameters[_.output]:_.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",z)),l.push(_),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],_=h[2],y=h[3],m=h[4],g=[];for(let k=0,d=f.length;k<d;k++){let M=f[k],x=p[k],O=_[k],N=y[k],v=m[k];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,x,O,N,v);if(w)for(let E=0;E<w.length;E++)g.push(w[E])}let z=new $o(r,void 0,g);return Gi(z,s),z})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,vS)});for(let p=0,_=h.length;p<_;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new jr:l.length>1?u=new Dt:l.length===1?u=l[0]:u=new Tt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&cr(n,u,r),r.matrix!==void 0){let h=new De;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&cr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,p]of s.associations)(f instanceof kn||f instanceof Ut)&&h.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Os[r.path]===Os.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Os[r.path]){case Os.weights:l=Si;break;case Os.rotation:l=Mi;break;case Os.translation:case Os.scale:l=zi;break;default:switch(n.itemSize){case 1:l=Si;break;case 2:case 3:default:l=zi;break}break}let u=s.interpolation!==void 0?gS[s.interpolation]:Ps,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let _=new l(c[f]+"."+Os[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?Gf:Ll;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function OS(i,e,t){let n=e.attributes,s=new Vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){let u=qf(co[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,c=new A;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){let y=qf(co[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Pg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Wf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Gi(i,e),OS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_S(i,e.targets,t):i})}var Xg="./a/apex-hi-KZAYDHTR.gz";var Kg="./a/apex-lo-DBJSGS5X.gz";var Fg="./a/apex-sh-DAK2ST4L.png";var Yg="./a/pipkin-hi-XXV7J7MF.gz";var Zg="./a/pipkin-lo-MVLXQK3N.gz";var Qg="./a/pipkin-sh-O35DQV6C.png";var Dg="./a/bulwark-hi-IECUI2CQ.gz";var Jg="./a/bulwark-lo-Y5H4CWB7.gz";var Bg="./a/bulwark-sh-IEF45P4N.png";var Hg="./a/tideline-hi-TDK7PDCS.gz";var $g="./a/tideline-lo-AURKHDYG.gz";var em="./a/tideline-sh-GTECZ7KG.png";var tm="./a/nyx-hi-TFROKVCR.gz";var nm="./a/nyx-lo-2PM6W3AN.gz";var im="./a/nyx-sh-IRTRDQUM.png";var sm="./a/road-WCXRCND5.webp";var rm="./a/roadN-DPJIWLCE.webp";var om="./a/soil-IV5B7G3C.webp";var am="./a/rock-JS5LNG6O.webp";var Uf={road:sm,roadN:rm,soil:om,rock:am},Rl={apex:{hi:Xg,lo:Kg,sh:Fg,meta:{length:4.551,width:1.989,height:1.161,wheelRadiusF:.35,wheelRadiusR:.362,exhausts:[[.105,.455,2.21],[-.105,.455,2.21]],plate:[0,.6,2.182,.38,.1],plateTilt:0,shadow:[2.9,5.5],headlights:[[.63,.59,-1.93],[-.63,.59,-1.93]]}},pipkin:{hi:Yg,lo:Zg,sh:Qg,meta:{length:3.75,width:1.771,height:1.451,wheelRadiusF:.318,wheelRadiusR:.318,exhausts:[[.4,.285,1.872],[-.4,.285,1.872]],plate:[0,.65,1.778,.44,.1],plateTilt:0,shadow:[2.7,4.7],headlights:[[.57,.66,-1.7],[-.57,.66,-1.7]]}},bulwark:{hi:Dg,lo:Jg,sh:Bg,meta:{length:4.825,width:2.068,height:1.3,wheelRadiusF:.358,wheelRadiusR:.378,exhausts:[[.58,.285,2.3],[-.58,.285,2.3]],plate:[0,.768,2.242,.42,.105],plateTilt:0,shadow:[3,5.8],headlights:[[.68,.62,-2.22],[-.68,.62,-2.22]]}},tideline:{hi:Hg,lo:$g,sh:em,meta:{length:4.776,width:1.928,height:1.235,wheelRadiusF:.362,wheelRadiusR:.368,exhausts:[[.45,.335,2.262],[.6,.335,2.211],[-.45,.335,2.262],[-.6,.335,2.211]],plate:[0,.565,2.36,.44,.1],plateTilt:0,shadow:[2.85,5.75],headlights:[[.63,.575,-1.98],[-.63,.575,-1.98]]}},nyx:{hi:tm,lo:nm,sh:im,meta:{length:5.012,width:2.027,height:1.165,wheelRadiusF:.342,wheelRadiusR:.358,exhausts:[[.078,.645,2.375],[-.078,.645,2.375]],plate:[0,.4,2.352,.4,.09],plateTilt:0,shadow:[3,5.9],headlights:[[.72,.5,-2.1],[-.72,.5,-2.1]]}}};var cm=i=>new Promise(e=>setTimeout(e,i)),Vl={stall:7e3,total:12e3,pause:[400,1200]},Lf=0;async function jS(i,e){let t=new AbortController,n=performance.now(),s=setInterval(()=>{performance.now()-Math.max(n,Lf)>Vl.stall&&t.abort()},400);try{let r=await fetch(i,{signal:t.signal,...e&&!i.startsWith("data:")?{cache:"reload"}:{}});if(!r.ok)throw new Error(i+" "+r.status);if(Lf=performance.now(),!r.body)return await r.blob();let o=[],a=r.body.getReader();for(;;){let{done:c,value:l}=await a.read();if(c)break;Lf=performance.now(),o.push(l)}return new Blob(o,{type:r.headers.get("content-type")||""})}finally{clearInterval(s)}}async function Rf(i,e=t=>t){let t=performance.now();for(let n=0;;n++)try{return await e(await jS(i,n>0))}catch(s){if(n>=Vl.pause.length||navigator.onLine===!1||performance.now()-t>Vl.total)throw s;await cm(Vl.pause[n])}}var va=i=>Rf(i,async e=>{let t=URL.createObjectURL(e);try{let n=new Image;return n.src=t,await n.decode(),n}finally{URL.revokeObjectURL(t)}}),Oa=(i,e)=>Promise.race([i.catch(()=>null),cm(e).then(()=>null)]);var $t=[{id:"apex",name:"Apex 01",note:"Balanced mid-engine coupe",price:0,top:78,acc:15,grip:25,nitro:3.2},{id:"pipkin",name:"Pipkin",note:"Small, light, sticks in every corner",price:2500,top:75,acc:16.5,grip:28.6,nitro:3},{id:"bulwark",name:"Bulwark",note:"Huge punch, needs a firm hand",price:6e3,top:82,acc:19,grip:24,nitro:3},{id:"tideline",name:"Tideline GT",note:"Built for long fast bends",price:14e3,top:87,acc:17,grip:26.5,nitro:3.8},{id:"nyx",name:"Nyx 9",note:"The fastest thing on the mountain",price:3e4,top:94,acc:20.5,grip:29,nitro:4.3}],pi=[["Azure",485080],["Signal red",13638162],["Chevron yellow",15902976],["Pearl",15328989],["Graphite",2303790],["Pine",875068],["Violet",5906368],["Copper",11685916]],Il=[["engine","Engine"],["tyres","Tyres"],["nitro","Nitro"]],Vf=(i,e)=>Math.round((500+i.price*.07)*(e+1)/50)*50,If=(i,e={})=>({top:i.top*(1+.02*(e.engine||0)),acc:i.acc*(1+.055*(e.engine||0)),grip:i.grip*(1+.04*(e.tyres||0)),nitro:i.nitro*(1+.13*(e.nitro||0))});var XS=new Ul,Pf={},Xf={},Pl={},jl=(i,e)=>i+(e?"-lo":""),KS=i=>Rf(i,async e=>{let t=new Uint8Array(await e.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139&&(e=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),(await XS.parseAsync(await e.arrayBuffer(),"")).scene});function lr(i,e){let t=jl(i,e);return Pf[t]||(Pf[t]=KS(Rl[i][e?"lo":"hi"]).then(n=>Xf[t]=n,n=>{throw delete Pf[t],Pl[t]=performance.now(),n}))}var Kf=(i,e)=>performance.now()-(Pl[jl(i,e)]??-1e9)<3e4;addEventListener("online",()=>{for(let i in Pl)delete Pl[i]});var ur=(i,e)=>Xf[jl(i,e)]?e?1:2:Xf[jl(i,!e)]?e?2:1:0,Ff=async(i,e)=>Kf(i,e)&&ur(i,e)||lr(i,e).catch(t=>ur(i,e)||lr(i,!e).catch(()=>{throw t})),jf={},FS=i=>jf[i]||(jf[i]=va(Rl[i].sh).then(e=>{let t=new Ut(e);return t.colorSpace=Nt,t.needsUpdate=!0,t},()=>(setTimeout(()=>delete jf[i],3e4),null))),lo=i=>new Et({vertexColors:!0,...i});P=i=>new nn({vertexColors:!0,...i});var lm;function YS(i){return lm??={glass:new nn({color:921878,metalness:.35,roughness:.07,clearcoat:1,envMapIntensity:1.5,vertexColors:!0}),plastic:P({color:1118481,roughness:.66,specularIntensity:.25}),carbon:P({color:1645084,roughness:.42,specularIntensity:.45}),tire:lo({color:1315860,roughness:.86}),rim:lo({color:11382446,roughness:.26,metalness:.85,envMapIntensity:1.6}),chrome:lo({color:12961221,roughness:.16,metalness:1,envMapIntensity:1.6}),brake:lo({color:7895160,roughness:.4,metalness:.8}),caliper:lo({color:15105570,roughness:.45}),accent:lo({color:15855590,roughness:.3,metalness:.1}),lights_white:new Et({color:15267071,emissive:13624319,emissiveIntensity:1,roughness:.2})},{...lm,body:new nn({color:i,metalness:.34,roughness:.27,clearcoat:.9,clearcoatRoughness:.07,envMapIntensity:1.15,vertexColors:!0}),lights_red:new Et({color:9045520,emissive:16711698,emissiveIntensity:.5,roughness:.2})}}var ZS=new Do(.055,1,10,1,!0).translate(0,.5,0).rotateX(Math.PI/2);async function Yf(i,e,t,n){let s=Rl[i].meta,[r,o]=await Promise.all([lr(i,t<2),Oa(FS(i),3e3)]),a=new Dt,c=r.clone(!0),l=YS(e),u=[];c.traverse(y=>{if(/^wheel_/.test(y.name)&&(y.rotation.order="YXZ",y.userData.front=y.name[6]==="f",y.userData.r=y.userData.front?s.wheelRadiusF:s.wheelRadiusR,u.push(y)),y.isMesh){let m=y.name.replace(/_(fl|fr|rl|rr)(_\d+)?$/,"").replace(/_\d+$/,"");y.material=l[m]||l.plastic,y.castShadow=!!n}});let h=new Dt;h.add(c),a.add(h);let f=new et(new pn(...s.shadow),new Lt({map:o,transparent:!0,blending:aa,premultipliedAlpha:!0,toneMapped:!1,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.035,f.renderOrder=2,o&&a.add(f);let p=new Lt({color:new We(.35,1.5,4),blending:Bn,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!0}),_=s.exhausts.map(y=>{let m=new et(ZS,p);return m.position.set(...y),m.visible=!1,a.add(m),m});return a.rotation.order="YXZ",a.userData={id:i,meta:s,wheels:u,tilt:h,mats:l,flames:_,spin:0,sh:f},a}function Xl(i){var e;i&&(i.userData.mats.body.dispose(),i.userData.mats.lights_red.dispose(),i.userData.sh.material.dispose(),(e=i.userData.flames[0])==null||e.material.dispose(),i.removeFromParent())}function Zf(i,e,t,n,s,r,o,a,c={}){let l=i.userData,u=e.point(e.start+t,n,c);i.position.set(u.x,u.y+.01,u.z),i.rotation.set(Math.atan(u.g),u.h-s-r,-u.b),l.spin-=o.v*a/.355;for(let h of l.wheels)h.rotation.x=l.spin%6.28318,h.rotation.y=h.userData.front?-o.st*.32+r*.8:0;l.roll=(l.roll||0)+(o.st*-.02*Math.min(1,o.v/40)-r*.05-(l.roll||0))*Math.min(1,a*8),l.dive=(l.dive||0)+((o.brake?-.022:o.boost?.016:o.thr?.007:0)*Math.min(1,o.v/12)-(l.dive||0))*Math.min(1,a*6),l.tilt.rotation.z=-l.roll,l.tilt.rotation.x=l.dive,l.mats.lights_red.emissiveIntensity=o.brake?2.2:.55;for(let h of l.flames)h.visible=!!o.boost,o.boost&&h.scale.set(1,1,.55+Math.random()*.55);return u}var Kl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},QS=new Pn(-1,1,1,-1,0,1),Qf=class extends lt{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},DS=new Qf,Fl=class{constructor(e){this._mesh=new et(DS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var um={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var uo=class i extends Kl{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:Cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new tn(r,o,{type:Cn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new tn(r,o,{type:Cn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=um;this.highPassUniforms=pa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new qe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pa.clone(Yl.uniforms),this.blendMaterial=new Rt({uniforms:this.copyUniforms,vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Lt,this._fsQuad=new Fl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};uo.BlurDirectionX=new qe(1,0);uo.BlurDirectionY=new qe(0,1);function hm(i=420){let e=new lt,t=new Float32Array(i*3),n=new Float32Array(i*4),s=new Float32Array(i),r=[],o=0;e.setAttribute("position",new St(t,3)),e.setAttribute("col",new St(n,4)),e.setAttribute("siz",new St(s,1));let a=new Rt({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float siz;varying vec4 c;varying float k;uniform float h;void main(){c=col;k=siz;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(abs(siz)*h/-p.z,h*.5);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=k>.18?smoothstep(1.,.1,r):smoothstep(1.,.5,r);if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb,a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),c=new Oi(e,a);c.frustumCulled=!1,c.renderOrder=5;for(let l=0;l<i;l++)r.push({t:0});return c.userData={mat:a,smoke(l,u,h,f,p,_,y=1,m=.16){let g=r[o];o=(o+1)%i,Object.assign(g,{t:1,life:.9+Math.random()*.6,x:l,y:u,z:h,vx:f+(Math.random()-.5)*1.6,vy:.7+Math.random()*.8,vz:p+(Math.random()-.5)*1.6,s:.5*y,g:2.9*y,a:m,c:_,f:0})},spark(l,u,h,f,p,_){let y=r[o];o=(o+1)%i,Object.assign(y,{t:1,life:.35+Math.random()*.4,x:l,y:u,z:h,vx:f,vy:p,vz:_,s:.07,g:-.06,a:1,c:-1,f:14})},step(l){for(let u=0;u<i;u++){let h=r[u];if(h.t<=0){s[u]=0,n[u*4+3]=0;continue}h.t-=l/h.life,h.vy-=h.f*l,h.x+=h.vx*l,h.y+=h.vy*l,h.z+=h.vz*l;let f=Math.max(h.t,0);t[u*3]=h.x,t[u*3+1]=h.y,t[u*3+2]=h.z,s[u]=Math.max(.02,h.s+h.g*(1-f)),h.c<0?(n[u*4]=6,n[u*4+1]=2.6*f+.6,n[u*4+2]=.7*f):n[u*4]=n[u*4+1]=n[u*4+2]=h.c,n[u*4+3]=h.a*(h.c<0?1:f)}e.attributes.position.needsUpdate=e.attributes.col.needsUpdate=e.attributes.siz.needsUpdate=!0}},c}function fm(i=360){let e=new Float32Array(i*12),t=new Float32Array(i*4),n=[];for(let l=0;l<i;l++){let u=l*4;n.push(u,u+1,u+2,u+1,u+3,u+2)}let s=new lt;s.setAttribute("position",new St(e,3)),s.setAttribute("al",new St(t,1)),s.setIndex(n);let r=new Rt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}"}),o=new et(s,r);o.frustumCulled=!1;let a=0,c=[null,null];return o.userData.add=(l,u,h,f)=>{let p=c[l];if(c[l]=f>0?[u,h,f]:null,!p||f<=0)return;let _=a;a=(a+1)%i,e.set([p[0].x,p[0].y,p[0].z,p[1].x,p[1].y,p[1].z,u.x,u.y,u.z,h.x,h.y,h.z],_*12),t.set([p[2],p[2],f,f],_*4),s.attributes.position.needsUpdate=s.attributes.al.needsUpdate=!0},o.userData.clear=()=>{t.fill(0),s.attributes.al.needsUpdate=!0,c[0]=c[1]=null},o}function dm(i,e){let t=new lt,n=[],s=[],r=i==="rain";for(let c=0;c<e;c++){let l=Math.random()*40,u=Math.random()*22,h=Math.random()*40;r?(n.push(l,u,h,l,u,h),s.push(0,1)):(n.push(l,u,h),s.push(Math.random()))}t.setAttribute("position",new Re(n,3)),t.setAttribute("e",new Re(s,1));let o=new Rt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},cam:{value:new A},vel:{value:new A},h:{value:700}},vertexShader:`attribute float e;uniform float t,h;uniform vec3 cam,vel;varying float a;void main(){vec3 fall=vec3(${r?"1.5,-24.,.5":".8*sin(t*.7+e*30.),-2.6,.6*cos(t*.5+e*20.)"});vec3 q=position+fall*${r?"t":"vec3(1.,t,1.)"};vec3 o=cam-vec3(20.,9.,20.);q=mod(q-o,vec3(40.,22.,40.))+o;${r?"q+=e*(fall-vel)*.022;":""}vec4 v=viewMatrix*vec4(q,1.);a=clamp(1.-length(v.xyz)/22.,0.,1.)*smoothstep(.6,2.5,-v.z);${r?"":"gl_PointSize=clamp(h*.055/-v.z,1.,9.);"}gl_Position=projectionMatrix*v;}`,fragmentShader:`varying float a;void main(){${r?"gl_FragColor=vec4(.62,.72,.82,a*.34);":"float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,1.,1.,a*smoothstep(1.,.3,r)*.95);"}}`}),a=r?new Zs(t,o):new Oi(t,o);return a.frustumCulled=!1,a.renderOrder=6,a}function pm(i){let e=new tn(4,4,{type:Cn,samples:4}),t=new uo(new qe(4,4),.5,.5,1),n=new Pn(-1,1,1,-1,0,1),s=new Rt({depthTest:!1,depthWrite:!1,uniforms:{f:{value:e.texture},blur:{value:0},vig:{value:.24},hit:{value:0},warp:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D f;uniform float blur,vig,hit,warp;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec2 v=u-vec2(.5,.56);float e=smoothstep(.13,.58,length(v*vec2(1.25,1.)));vec3 s=vec3(0.);float j=h(gl_FragCoord.xy);if(blur*e<.0006)s=texture2D(f,u).rgb;else{for(int i=0;i<10;i++)s+=texture2D(f,u-v*e*blur*(float(i)+j)/10.).rgb;s*=.1;}
   float d=length((u-.5)*vec2(1.1,1.));s*=1.-vig*smoothstep(.35,.85,d);s=mix(s,vec3(.9,.12,.06),hit*smoothstep(.34,.8,d)*.5);s+=vec3(.02,.09,.16)*warp*smoothstep(.4,.9,d);gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}),r=new et(new pn(2,2),s);return r.frustumCulled=!1,{u:s.uniforms,bloom:t,msaa(o){e.samples!==o&&(e.samples=o,e.dispose())},size(o,a){e.setSize(o,a),t.setSize(o>>1,a>>1)},render(o,a,c){i.setRenderTarget(e),i.render(o,a),c&&t.render(i,null,e,0,!1),i.setRenderTarget(null),i.render(r,n)}}}var Ae,Wi,Sa,Jl,Bl,is,Dl,Ma={sound:!0,music:!0},JS=null,ho=0,ns=0,gi=(i,e,t=.05)=>i.setTargetAtTime(e,Ae.currentTime,t);function Df(){if(!window.AudioContext)return;if(Ae){Ae.state==="suspended"&&Ae.resume();return}Ae=new AudioContext,Wi=Ae.createGain();let i=Ae.createDynamicsCompressor();Wi.connect(i).connect(Ae.destination),Wi.gain.value=.9,Dl=Ae.createBuffer(1,Ae.sampleRate*2,Ae.sampleRate);let e=Dl.getChannelData(0);for(let c=0;c<e.length;c++)e[c]=Math.random()*2-1;let t=(c,l,u)=>{let h=Ae.createBufferSource(),f=Ae.createBiquadFilter(),p=Ae.createGain();return h.buffer=Dl,h.loop=!0,f.type=c,f.frequency.value=l,f.Q.value=u,p.gain.value=0,h.connect(f).connect(p).connect(Wi),h.start(),{b:f,g:p}};Jl=t("bandpass",950,3.5),Bl=t("lowpass",420,.4);let n=Ae.createGain(),s=Ae.createBiquadFilter(),r=Ae.createWaveShaper(),o=new Float32Array(512);for(let c=0;c<512;c++){let l=c/256-1;o[c]=Math.tanh(l*2.6)}r.curve=o,s.type="lowpass",s.frequency.value=600,s.Q.value=1.1,n.gain.value=0;let a=Ae.createGain();a.gain.value=.42,a.connect(r).connect(s).connect(n).connect(Wi),Sa={out:n,lp:s,o:[["sawtooth",1,.5],["sawtooth",.5,.55],["square",1.5,.16],["triangle",.25,.5]].map(([c,l,u])=>{let h=Ae.createOscillator(),f=Ae.createGain();return h.type=c,f.gain.value=u,h.connect(f).connect(a),h.start(),[h,l]})},is=Ae.createGain(),is.gain.value=0,is.connect(Wi),ns=Ae.currentTime+.1,JS=setInterval(BS,60),gm()}function gm(){Ae&&(gi(Wi.gain,Ma.sound?.9:0),gi(is.gain,Ma.music?.17:0,.3))}function Hl(i){Object.assign(Ma,i),gm()}function mm(){Ae&&(gi(Sa.out.gain,0),gi(Jl.g.gain,0),gi(Bl.g.gain,0))}var za=i=>{Ae&&(i?Ae.suspend():Ae.resume())},Zl=1,Ql=0;function _m(i,e,t){let n=i.v/e,s=[0,.16,.31,.47,.64,.82,1.3],r=1;for(;r<6&&n>s[r];)r++;if(r!==Zl&&(Ql=.14,Zl=r),Ql=Math.max(0,Ql-t),!Ae)return Zl;let o=s[r-1],a=s[r],c=Math.min(1,(n-o)/(a-o)),l=(r===1?.22:.48)+c*(r===1?.78:.52),u=46+l*150+(i.boost?12:0);for(let[h,f]of Sa.o)h.frequency.setTargetAtTime(u*f,Ae.currentTime,.03);return gi(Sa.lp.frequency,380+l*(i.thr?2600:900)+(i.boost?1400:0)),gi(Sa.out.gain,(i.thr?.2:.1)*(Ql>0?.35:1),.03),gi(Jl.g.gain,i.drift?.16:Math.min(.14,(i.slide||0)*.7)+(i.brake&&i.v>12?.05:0)),gi(Jl.b.frequency,820+i.v*6),gi(Bl.g.gain,Math.min(.24,i.v*i.v*4e-5)+(i.boost?.16:0)),gi(Bl.b.frequency,300+i.v*9+(i.boost?900:0)),Zl}function Fn(i,e,t,n="sine",s=.4,r=Ae.currentTime,o=Wi){let a=Ae.createOscillator(),c=Ae.createGain();a.type=n,a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(e,r+t),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(c).connect(o),a.start(r),a.stop(r+t+.02)}function fo(i,e,t,n=Ae.currentTime,s=Wi,r="bandpass"){let o=Ae.createBufferSource(),a=Ae.createBiquadFilter(),c=Ae.createGain();o.buffer=Dl,a.type=r,a.frequency.value=i,c.gain.setValueAtTime(t,n),c.gain.exponentialRampToValueAtTime(8e-4,n+e),o.connect(a).connect(c).connect(s),o.start(n,Math.random()),o.stop(n+e+.02)}var Xt={count:()=>Ae&&Fn(440,438,.22,"square",.16),go:()=>Ae&&(Fn(880,876,.6,"square",.18),Fn(1320,1316,.6,"square",.08)),rail:i=>Ae&&(fo(1600,.3,.25+.5*i),Fn(150,45,.25,"triangle",.5*i+.1)),bump:i=>Ae&&(Fn(130,40,.22,"triangle",.3+.5*i),fo(700,.14,.3*i)),pass:()=>Ae&&fo(600,.35,.2),drift:()=>Ae&&Fn(660,990,.16,"triangle",.18),click:()=>Ae&&Fn(520,700,.06,"triangle",.14),buy:()=>Ae&&[523,659,784].forEach((i,e)=>Fn(i,i,.25,"triangle",.2,Ae.currentTime+e*.08)),no:()=>Ae&&Fn(170,120,.18,"square",.12),win:()=>Ae&&[523,659,784,1047].forEach((i,e)=>Fn(i,i,.5,"triangle",.22,Ae.currentTime+e*.13)),thunder:()=>Ae&&fo(120,2.6,.9,Ae.currentTime+.25,Wi,"lowpass")};function BS(){if(!Ae||!Ma.music||!Ma.sound){ns=Ae?Ae.currentTime+.1:0;return}let i=60/118/4,e=[[55,[220,261.6,329.6]],[43.65,[174.6,220,261.6]],[65.4,[196,261.6,329.6]],[49,[196,246.9,293.7]]];for(;ns<Ae.currentTime+.25;){let t=Math.floor(ho/16)%4,n=ho%16,[s,r]=e[t],o=Math.floor(ho/128)%4;n%4===0&&Fn(140,42,.16,"sine",1,ns,is),n%8===4&&fo(1900,.14,.5,ns,is),n%2===0&&o>0&&fo(8e3,.035,.22,ns,is,"highpass"),(n%2===0||n===15)&&Fn(s*(n%8===6?2:1),s*(n%8===6?2:1),.17,"sawtooth",.36,ns,is),o!==2&&n%2===1&&Fn(r[(ho>>1)%3]*(o===3?2:1),r[(ho>>1)%3]*(o===3?2:1),.22,"triangle",.3,ns,is),ns+=i,ho++}}var tu="apexRush2",HS=tu+"-spare",xm=1,ym=["low","medium","high"],$S=()=>({v:xm,coins:0,car:"apex",own:["apex"],paint:{},up:{},stars:{},best:{},track:0,tier:0,sound:!0,music:!0,quality:"auto",auto:"",seen:!1}),Hf=i=>i&&typeof i=="object"&&!Array.isArray(i)?i:{},Jf=(i,e,t,n)=>Number.isFinite(i)?Math.min(t,Math.max(e,Math.floor(i))):n,Bf=i=>$t.some(e=>e.id===i),wm=i=>Qt.some(e=>[0,1,2].some(t=>i===e.id+t)),$l=(i,e,t)=>Object.fromEntries(Object.entries(Hf(i)).filter(([n])=>e(n)).map(([n,s])=>[n,t(s)]).filter(n=>n[1]!==void 0));function vm(i){let e=Hf(i),t=$S(),n=r=>typeof e[r]=="boolean"?e[r]:t[r],s=[...new Set(["apex",...(Array.isArray(e.own)?e.own:[]).filter(Bf)])];return{v:xm,coins:Jf(e.coins,0,99999999,0),own:s,car:s.includes(e.car)?e.car:"apex",paint:$l(e.paint,Bf,r=>Number.isInteger(r)&&pi[r]?r:void 0),up:$l(e.up,Bf,r=>Object.fromEntries(Il.map(([o])=>[o,Jf(Hf(r)[o],0,3,0)]))),stars:$l(e.stars,wm,r=>Jf(r,0,3,void 0)),best:$l(e.best,wm,r=>Number.isFinite(r)&&r>1&&r<3600?r:void 0),track:Qt[e.track]&&Number.isInteger(e.track)?e.track:0,tier:[0,1,2].includes(e.tier)?e.tier:0,sound:n("sound"),music:n("music"),seen:n("seen"),quality:["auto",...ym].includes(e.quality)?e.quality:"auto",auto:ym.includes(e.auto)?e.auto:""}}var Om=()=>{try{return localStorage.getItem(tu)}catch{return null}},Sm=i=>{try{return JSON.parse(i)}catch{return null}},Se=(()=>{let i=Om(),e=Sm(i),t=vm(e);if(i&&(!e||Object.keys(t).some(n=>n!=="v"&&e[n]!==void 0&&JSON.stringify(e[n])!==JSON.stringify(t[n]))))try{localStorage.setItem(HS,i)}catch{}return t})(),e0=["coins","own","paint","up","stars","best"],eu=!1,Mm=()=>{},zm=i=>{Mm=i};function nu(){if(eu)return;let i=Sm(Om());if(i){let e=vm(i);for(let t of e0)Se[t]=e[t]}}function Yn(i){if(nu(),i(Se)===!1)return!1;try{localStorage.setItem(tu,JSON.stringify(Se)),eu=!1}catch{eu||(eu=!0,Mm())}return!0}var km=i=>addEventListener("storage",e=>{e.key===tu&&e.newValue&&(nu(),i())}),$f=()=>Object.values(Se.stars).reduce((i,e)=>i+e,0),iu=i=>Se.up[i]||(Se.up[i]={engine:0,tyres:0,nitro:0});var fe=i=>document.getElementById(i),Ta=matchMedia("(pointer:coarse)").matches,Ua=A,pu=i=>{let e=Math.round(i*100);return Math.floor(e/6e3)+":"+(e%6e3/100).toFixed(2).padStart(5,"0")},Ms=i=>i.toLocaleString("en-US"),mr=i=>i+(["","st","nd","rd"][i]||"th"),Rm=["Rookie","Pro","Legend"],ld={low:{shadows:0,props:.4,post:Ta?0:1,bloom:0,pr:Ta?1.5:1,msaa:2,far:480,bump:0,detail:1,rival:1,fall:900},medium:{shadows:1024,props:.7,post:1,bloom:0,pr:1.25,msaa:2,far:640,bump:0,detail:2,rival:1,fall:1800},high:{shadows:2048,props:1,post:1,bloom:1,pr:1.6,msaa:4,far:900,bump:1,detail:2,rival:2,fall:3200}},Vm=()=>Se.quality==="auto"?Se.auto||(Ta?"low":"high"):Se.quality,os=Vm(),Mt=ld[os],dr=1;function La(i){let e=fe("load");e.classList.remove("thin","off"),e.classList.add("stop"),fe("loadT").textContent=i,fe("reload").hidden=!1,fe("reload").focus()}fe("reload").onclick=()=>location.reload();var vn;try{vn=new bl({canvas:fe("view"),antialias:!1,powerPreference:"high-performance"})}catch(i){throw La("This game needs WebGL 2, and this browser does not offer it. Turn on hardware acceleration in the browser settings or update the browser, then try again."),i}vn.toneMapping=Ic;vn.shadowMap.type=oa;var un=new jo,ft=new Zt(50,1,.15,2200),Gn=pm(vn),Ra=hm(),gu=fm();un.add(Ra,gu);var qi=new et(new pn(6.4,7.6).rotateX(-Math.PI/2),new Lt({map:di(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffff70"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,64,64)}),color:2784255,blending:Bn,transparent:!0,depthWrite:!1,fog:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-8}));qi.renderOrder=3;un.add(qi);var ks=new Ds(16773328,0,95,.44,.65,1.15);un.add(ks,ks.target);var Va=Qt.map(i=>{let e=yg(i);return e.name=i.name,e}),Ga,Ze,Kt,Wn,mt,Es=[],V,Fe="load",pr=0,Ss=0,mi=0,bs=0,au=50,ba=0,Na=0,Ns=0,mo=null,ni=0,bm="",_o="",su=0,Ea=0,ed=new Ua,Cm=new Ua,Vt=null,Ft=!1,ls=!1,ln={},Zn={},Cs=(i,e)=>{fe("bar").style.width=i*100+"%",e&&(fe("loadT").textContent=e)},mu=(i,e)=>{let t=fe("load");t.classList.add("thin"),t.classList.remove("off"),Cs(i,e)},wo=()=>{ls||fe("load").classList.add("off")},yo=()=>new Promise(i=>{requestAnimationFrame(()=>setTimeout(i,0)),setTimeout(i,250)}),Nm;function Im(i){let e=fe("notice");e.textContent=i,e.hidden=!1,clearTimeout(Nm),Nm=setTimeout(()=>e.hidden=!0,7e3)}var Em={road:"#5b5955",roadN:"#7f7ff7",soil:"#ac9479",rock:"#836950"},t0=i=>{let e=document.createElement("canvas");e.width=e.height=4;let t=e.getContext("2d");return t.fillStyle=i,t.fillRect(0,0,4,4),e},po=[];function n0(i,e){let t=new Ut(i);return t.wrapS=t.wrapT=Sn,t.anisotropy=8,e&&(t.colorSpace=Nt),t.needsUpdate=!0,t}async function Pm(){for(let i of[...po])try{let e=await va(Uf[i]),t=Ga[i];t.dispose(),t.image=e,t.needsUpdate=!0,po=po.filter(n=>n!==i)}catch{}po.length&&setTimeout(Pm,2e4)}async function i0(){await Promise.all(["900 italic 40px Display","600 20px Text","900 italic 40px Logo"].map(e=>Oa(document.fonts.load(e),4e3))),Cs(.15),Ga={},await Promise.all(Object.keys(Em).map(async e=>{let t=await va(Uf[e]).catch(()=>(po.push(e),t0(Em[e])));Ga[e]=n0(t,e!=="roadN")})),Cs(.45),po.length&&setTimeout(Pm,15e3),await Ff(Se.car,Mt.detail<2),Cs(.7),Hl({sound:Se.sound,music:Se.music}),gr(),await Wa(Se.track),Cs(1),hn("home"),wo();let i=new URLSearchParams(location.search).get("room");i&&Bh()&&Ym(i),requestAnimationFrame(e=>{mi=e,Bm(e)}),setTimeout(s0,300)}async function s0(){let i=$t.map(e=>e.id).filter(e=>e!==Se.car);if(await Promise.all(i.map(e=>lr(e,!0).catch(()=>{}))),Mt.detail>1)for(let e of i)await lr(e).catch(()=>{}),await yo()}async function Wa(i,e){if(Ze===Va[i]&&!e)return;let t=!Ze,n=Ft;Ft=!0;try{t||(mu(.3,Qt[i].name),await yo()),Li(),jm(i),Cs(.8),await Ia(),cs(),hu(-.71,6.9,1.16,.72,38,.14),yu()}catch(s){if(t)throw s;console.error(s),La("The road could not be opened. Try again.")}finally{Ft=n,!t&&!n&&!fe("load").classList.contains("stop")&&wo()}}function jm(i){Kt&&(un.remove(Kt.root),Kt.dispose()),Ze=Va[i],vn.shadowMap.enabled=!!Mt.shadows,Ga.bump=Mt.bump,Kt=Lg(vn,Ze,Ga,{shadows:Mt.shadows,props:Mt.props,far:Mt.far}),un.add(Kt.root);let e=Kt.e;un.environment=Kt.envMap,un.environmentIntensity=e.envI,un.fog=new Po(e.fog[0],e.fog[1]),vn.toneMappingExposure=e.exp,Gn.bloom.strength=e.night?.6:.2,Gn.bloom.radius=.6,Gn.bloom.threshold=e.night?1:2.4,Wn&&(un.remove(Wn),Wn.geometry.dispose(),Wn.material.dispose(),Wn=null),e.fall&&(Wn=dm(e.fall,e.fall==="rain"?Mt.fall:Mt.fall*1.3|0),Wn.material.uniforms.h.value=innerHeight*vn.getPixelRatio(),un.add(Wn)),ks.intensity=e.night?60*e.night:0,ks.visible=!!e.night,gu.userData.clear()}var _u=()=>Mt.post?Gn.render(un,ft,Mt.bloom):vn.render(un,ft);function yu(){let i=[];un.traverse(e=>{(e.isMesh||e.isPoints||e.isLine)&&(i.push([e,e.frustumCulled,e.visible]),e.frustumCulled=!1,e.visible=!0)}),un.updateMatrixWorld(),Kt.update(0,ft,mt.position,pr),_u();for(let[e,t,n]of i)e.frustumCulled=t,e.visible=n;vn.getContext().finish()}var td=0;async function Ia(i=Se.car){let e=++td,t=pi[ud(i)][1],n=[i,t,Mt.detail,!!Mt.shadows].join();if(n===bm&&mt||(await Ff(i,Mt.detail<2),e!==td))return;let s=await Yf(i,t,ur(i,Mt.detail<2),Mt.shadows);if(e!==td)return Xl(s);Xl(mt),mt=s,bm=n,un.add(mt)}var r0={v:0,st:-.35,brake:!1,boost:!1,thr:0};function cs(){mt&&(Zf(mt,Ze,28,2.6,0,0,r0,0),mt.visible=!0)}function Li(){Aa(),Es.forEach(Xl),Es=[],V=null,fe("tags").textContent=""}var wu=["Mara","Oskar","Juno","Teo","Ilse","Ravi","Kit","Noor","Bruno","Wren"],ud=i=>Se.paint[i]??$t.findIndex(e=>e.id===i);function Xm(){fe("tags").innerHTML=V.cars.slice(1).map(()=>"<span hidden></span>").join(""),gu.userData.clear(),Ss=0,ba=V.player.a,au=50,ni=0,_o="",Ns=0,Zn.left=Zn.right=Zn.brake=Zn.drift=Zn.nitro=!1;for(let i in ln)ln[i]=!1;_0(),document.body.classList.toggle("net",!!V.duel),document.body.classList.toggle("guest",V.duel==="guest")}async function o0(i,e){let t=Mt.rival<2;return!ur(i.id,t)&&!Kf(i.id,!0)&&await Oa(lr(i.id,!0),8e3),ur(i.id,t)||(i.id=mt.userData.id),Yf(i.id,e,ur(i.id,t),Mt.shadows)}var Km=i=>{let e=0;return Promise.all(i.map(([t,n])=>o0(t,n).then(s=>(Cs(.3+.6*++e/i.length),s))))};async function cu(){if(V!=null&&V.duel||Ft)return;if(!qa(Se.track)||!fu(Se.track,Se.tier))return Xt.no(),hn("home");Ft=!0,Df();let i=setTimeout(()=>mu(.2,Qt[Se.track].name),30);try{let e=$t.find(h=>h.id===Se.car),t=Se.tier;await Wa(Se.track),await Ia(),Li();let n=xn(Date.now()),s=$t.map(h=>h.id).sort(()=>n()-.5),r=ud(e.id),o=pi.filter((h,f)=>f!==r).map(h=>h[1]).sort(()=>n()-.5),a=[...wu].sort(()=>n()-.5),c=Fh[t],l=[0,1,2,3,4].map(h=>so({...c},{name:a[h],id:s[h%s.length]}));Es=await Km(l.map((h,f)=>[h,o[f]])),Es.forEach(h=>{un.add(h),h.position.copy(mt.position)}),yu();let u=so(If(e,iu(e.id)),{name:"You",id:e.id});V=Yh(Ze,u,l,{skill:c.skill,seed:Date.now()&65535}),V.tier=t,V.driftPay=0,Xm(),mi=performance.now(),hn("race")}catch(e){console.error(e),Li(),cs(),hn("home"),Im("The race could not be opened. Check your connection and try again.")}finally{clearTimeout(i),Ft=!1,fe("load").classList.contains("stop")||wo()}}var Ri={track:0,tier:0},ti="",Ui=null,Tm=0,Gm=0,Fm=0,rd=!1,Wm=4e3,hd=()=>({car:$t.findIndex(i=>i.id===Se.car),paint:ud(Se.car)}),hr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Ym(i){if(i=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5),i.length<5){ti="The code has 5 letters and digits",hn("lobby");return}ti="Looking for the race\u2026",rf(i,hd()),hn("lobby")}function qm(){if(!pe.host||!pe.peer||!pe.free||Ft)return;let i=xn(Date.now()),e=a=>[...Array(a).keys()].sort(()=>i()-.5),t=e($t.length),n=[hd().paint,pe.peer.paint],s=e(pi.length).filter(a=>!n.includes(a)),r=e(wu.length),o={k:"start",r:++pe.round,...Ri,seed:Date.now()&65535,bots:[0,1,2,3].map(a=>[t[a],s[a],r[a]])};Tn(o),Zm(o)}async function Zm(i){var n,s;for(;Ft;)await yo();let e=pe.peer;if(!e)return;if(!pe.host&&(V!=null&&V.duel)&&ni){rd=V.alone=!0,V.adopt(),Fe==="paused"&&as.resume();let r=performance.now()+Wm+2500;for(;pe.peer===e&&V&&performance.now()<(Fe==="result"?Fm+Wm:r);)await yo();if(rd=!1,pe.peer!==e||Ft)return}Ft=!0,pe.round=i.r,pe.free=!1,za(!1),fe("settings").hidden=!0,mu(.2,Qt[i.track].name);let t={go:null,ready:0};Ui=t;try{await Wa(i.track),await Ia(),Li();let r=Fh[i.tier],o=$t[(n=pe.peer)==null?void 0:n.car]||$t[0],a=pi[(s=pe.peer)==null?void 0:s.paint]||pi[1],c=so({...Kh[i.tier]},{name:"Friend",id:o.id}),l=i.bots.map(f=>so({...r},{name:wu[f[2]],id:$t[f[0]].id})),u=so({...Kh[i.tier]},{name:"You",id:Se.car});Es=await Km([[c,a[1]],...i.bots.map((f,p)=>[l[p],pi[f[1]][1]])]),Es.forEach(f=>{un.add(f),f.position.copy(mt.position)}),yu(),V=Yh(Ze,u,[c,...l],{skill:r.skill,seed:i.seed,duel:pe.host?"host":"guest"}),Object.assign(V,{tier:i.tier,track:i.track,driftPay:0,round:i.r}),Xm(),Cs(.9,"Waiting for your friend"),pe.host?(t.ready++,Qm()):Tn({k:"ready",r:i.r});let h=performance.now();for(;t.go===null&&pe.peer&&performance.now()-h<45e3;)await yo();if(t.go===null)throw new Error(pe.peer?"Your friend could not open the race":"Your friend left");mi=performance.now(),V.clock=wg(t.go,mi,Date.now()),V.t=V.clock.at(mi),Ft=!1,wo(),hn("race")}catch(r){ti=r.message,Ft=!1,V=null,Li(),wo(),pe.free=!0,cs(),hn("lobby")}Ui===t&&(Ui=null)}function Qm(){if(Ui&&Ui.ready>1){let i=performance.now()+3500+pe.rtt/2;Tn({k:"go",r:pe.round,at:i}),Ui.go=i}}function a0(){let i=performance.now();i-Tm<(kg()>1e3?500:48)||!pe.peer||(Tm=i,Tn({k:"s",r:V.round,t:+V.t.toFixed(3),c:(V.duel==="host"?[V.player,...V.cars.slice(2)]:[V.player]).map(V.pack)}))}function nd(i){V!=null&&V.duel&&!V.alone&&(V.alone=!0,V.adopt(),(Fe==="race"||Fe==="paused")&&ad(i))}Sg({room(){ti="",Fe==="lobby"&&Ai()},ping(){Fe==="lobby"&&(fe("lPing").textContent=n_())},peer(){ti="",pe.host&&Tn({k:"pick",...Ri}),Xt.buy(),Fe==="lobby"&&Ai()},left(){nd("Your friend left"),ti="Your friend left",Fe==="lobby"&&Ai(),Fe==="result"&&go()},fail(i){nd("Connection lost"),ti={none:"No race with this code. Check it with your friend",full:"This race already has two players",busy:"The race server is full. Try again in a few minutes",version:"You and your friend have different versions. Both reload the page",lost:"The connection was lost. Create the race again",idle:"Nobody joined for 20 minutes, so the race was closed"}[i]||"Could not reach the race server. Check your connection and try again",Fe==="lobby"&&Ai(),Fe==="result"&&go()},msg(i){var e;if(i.k==="s"){if(!(V!=null&&V.duel)||V.alone||i.r!==V.round||!Array.isArray(i.c)||!Number.isFinite(i.t))return;if((e=V.clock)==null||e.hear(i.t,performance.now(),Date.now(),pe.rtt),V.report(V.cars[1],i.t,i.c[0]),V.duel==="guest")for(let t=1;t<5;t++)i.c[t]&&V.report(V.cars[t+1],i.t,i.c[t])}else if(i.k==="fin"&&i.r===pe.round){pe.free=!0;let t=(V==null?void 0:V.duel)&&V.round===i.r&&V.cars[1];t&&!t.fin&&i.dnf?t.dnf=!0:t&&!t.fin&&i.t>0&&i.t<9999&&(t.fin=+i.t),Fe==="result"&&go()}else if(i.k==="gone"&&i.r===pe.round)pe.free=!0,nd("Your friend went back to the lobby"),Fe==="lobby"&&Ai(),Fe==="result"&&go();else if(i.k==="ready"&&pe.host&&i.r===pe.round&&Ui)Ui.ready++,Qm();else{if(pe.host)return;if(i.k==="pick"&&hr(i.track,Qt.length)&&hr(i.tier,3))Ri={track:i.track,tier:i.tier},Fe==="lobby"&&Ai();else if(i.k==="go"&&i.r===pe.round&&Ui&&Number.isFinite(i.at)){let t=performance.now()+(i.at-zg());Ui.go=je(t,performance.now()-3e4,performance.now()+9e3)}else i.k==="start"&&hr(i.track,Qt.length)&&hr(i.tier,3)&&Number.isInteger(i.r)&&Number.isInteger(i.seed)&&Array.isArray(i.bots)&&i.bots.length===4&&i.bots.every(t=>Array.isArray(t)&&hr(t[0],$t.length)&&hr(t[1],pi.length)&&hr(t[2],wu.length))&&(Ri={track:i.track,tier:i.tier},Zm(i))}}});function c0(){V!=null&&V.duel&&!V.alone&&Tn({k:"gone",r:V.round}),Li(),cs(),hn("lobby")}function od(){ya(),ti="",Li(),cs(),hn("home")}setInterval(()=>{if(!document.hidden&&!ls||Ft||!(V!=null&&V.duel)||V.alone)return;let i=performance.now(),e=(i-mi)/1e3;mi=i,Hm(e,i),ni&&Fe!=="result"&&(ni+=e,ni>1.9&&s_())},200);function l0(i){let e=V.player;if(i.type==="dnf"){ni=.01,V.duel?(Aa(),Tn({k:"fin",t:0,dnf:1,r:V.round})):Vt={rank:e.rank,st:0,time:0,dnf:!0,rows:[["Not finished",0]],total:0},zs("Time is up"),Xt.no();return}if(V.duel&&i.type==="finish"){ni=.01,Aa(),Tn({k:"fin",t:e.fin,r:V.round}),zs("Finish"),Xt.win();return}if(i.type==="rail")Xt.rail(i.x),bs=Math.max(bs,.25+i.x*.8),Ea=Math.max(Ea,i.x*.8),Jm(18);else if(i.type==="bump")Xt.bump(i.x),bs=Math.max(bs,.15+i.x*.5);else if(i.type==="pass")Xt.pass(),V.driftPay+=25,ad("Overtake +25");else if(i.type==="driftEnd"){let t=Math.min(200,Math.round(i.x*40/5)*5);V.driftPay+=t,Xt.drift(),ad("Drift +"+t)}else i.type==="finish"&&u0(e)}var Dm=i=>Math.round([1e3,700,500,300,200,120][i-1]*(1+V.tier*.8)*(1+(V.track??Se.track)*.12)/10)*10;function u0(i){nu();let e=Ze.def,t=i.rank,n=Math.max(0,4-t),s=e.id+V.tier,r=Se.stars[s]||0,o=Se.best[s],a=i.fin,c=Dm(t),l=Math.max(0,n-r)*200*(1+V.tier);Vt={rank:t,st:n,time:a,record:!o||a<o,rows:[[mr(t)+" place",c],...V.driftPay?[["Drifts and overtakes",V.driftPay]]:[],...l?[["New stars",l]]:[]]},Vt.total=Vt.rows.reduce((u,h)=>u+h[1],0),Yn(u=>{u.coins+=Vt.total,u.stars[s]=Math.max(r,n),Vt.record&&(u.best[s]=a)}),ni=.01,t===1?Xt.win():Xt.drift(),zs(t===1?"Victory":mr(t))}var h0=()=>{var s;let i=(s=navigator.getGamepads)==null?void 0:s.call(navigator)[0],e=i&&Math.abs(i.axes[0])>.18?i.axes[0]:0,t=r=>{var o;return(o=i==null?void 0:i.buttons[r])==null?void 0:o.pressed},n=ln.KeyS||ln.ArrowDown||Zn.brake||t(6)||t(1);return{steer:je((ln.KeyD||ln.ArrowRight||Zn.right?1:0)-(ln.KeyA||ln.ArrowLeft||Zn.left?1:0)+e,-1,1),gas:!n&&(ln.KeyW||ln.ArrowUp||document.body.classList.contains("hasTouch")||t(7)||t(0))?1:0,brake:n?1:0,drift:ln.Space||Zn.drift||t(2)||t(5),nitro:ln.ShiftLeft||ln.ShiftRight||Zn.nitro||t(3)||t(4)}};function Jm(i){let e=V.player,t=Math.sign(e.a)||1,n=Ze.point(Ze.start+e.prog+.6,t*9.7),s=-Math.sin(n.h),r=-Math.cos(n.h),o=Math.cos(n.h),a=-Math.sin(n.h);for(let c=0;c<i;c++){let l=e.v*(.45+Math.random()*.45),u=-t*Math.random()*4;Ra.userData.spark(n.x+(Math.random()-.5)*2*s,n.y+.35+Math.random()*.4,n.z+(Math.random()-.5)*2*r,s*l+o*u,1+Math.random()*4,r*l+a*u)}}var ka=new Ua,Am=new Ua;function f0(i){let e=V.player,t=e.drift||e.brake&&e.v>14||e.thr&&e.v<9&&V.t>0;mt.updateMatrixWorld();for(let[n,s]of[[0,-.8],[1,.8]])if(ka.set(s-.14,.05,1.36).applyMatrix4(mt.matrixWorld),Am.set(s+.14,.05,1.36).applyMatrix4(mt.matrixWorld),gu.userData.add(n,ka.clone(),Am.clone(),t&&!Kt.e.snow?.55:t?.25:0),t&&(e.drift||e.v<9)){let r=mt.rotation.y,o=Kt.e.snow?.95:Kt.e.night?.22:.72;Ra.userData.smoke(ka.x,ka.y+.15,ka.z,-Math.sin(r)*e.v*.25,-Math.cos(r)*e.v*.25,o,e.drift?1.15:.7)}e.touch>.25&&e.v>8&&Jm(Math.random()<i*70?2:0)}var ei={},rs={},qn=new Ua;function d0(i){let e=innerWidth>innerHeight?i:0;e?ft.setViewOffset(innerWidth,innerHeight,-innerWidth*e,0,innerWidth,innerHeight):ft.clearViewOffset()}var fr={a:.18,sway:.05,d:9.2,h:2.4,look:.75,f:40,off:.05};function p0(){let i=V.cars.length,e=Vt.rank,t=e%2?-1:1,n=t*(fr.a+Math.sin(Ns)*fr.sway);hu(e>i/2?n:Math.PI-n,fr.d,fr.h,innerWidth>innerHeight?fr.look:-1.8,fr.f,fr.off)}function hu(i,e,t,n,s,r){let o=mt.position,a=mt.rotation.y+i;ft.position.set(o.x+Math.sin(a)*e,o.y+t,o.z+Math.cos(a)*e),ft.lookAt(o.x,o.y+n,o.z),ft.fov=innerWidth>innerHeight?s:s*1.55,d0(r),ft.updateProjectionMatrix()}function g0(i,e,t,n){ba=Qe(ba,t,1-Math.exp(-i*9));let s=51+n.v*.085+(n.boost?7:0);au=Qe(au,s,1-Math.exp(-i*4)),ft.clearViewOffset();let r=Ze.start+e;if(Na===2)Ze.point(r+.35,t,ei),ft.position.set(ei.x,ei.y+1.12,ei.z),Ze.point(r+16,t*.96+n.psi*9,rs),ft.up.set(Math.sin(ei.b)*Math.cos(ei.h),1,0).normalize(),ft.lookAt(rs.x,rs.y+.55,rs.z),mt.visible=!1;else{let a=(Na?8.4:6.15)+n.v*.011+(n.boost?.7:0);Ze.point(r-a,ba*.95,ei),Ze.point(r+14,ba*.9,rs),ft.position.set(ei.x,Math.max(ei.y,mt.position.y-ei.g*a)+(Na?2.9:2.12),ei.z),ft.up.set(0,1,0),ft.lookAt(rs.x,Qe(rs.y,mt.position.y+ei.g*14,.4)-.15,rs.z),ft.rotateZ(-n.st*.012*Math.min(1,n.v/40)),mt.visible=!0}bs=Math.max(0,bs-i*2.2);let o=bs*bs*.35+n.v*n.v*9e-7+(n.boost?.006:0);ft.position.x+=(Math.random()-.5)*o,ft.position.y+=(Math.random()-.5)*o,ft.fov=au*(innerWidth<innerHeight?1.35:1),ft.updateProjectionMatrix()}var m0=fe("gauge").getContext("2d"),ss=fe("map").getContext("2d"),Ca,lu,id=0,ru=(i,e)=>{let t=fe(i);t._v!==e&&(t._v=e,t.textContent=e)};function _0(){let i=1e9,e=-1e9,t=1e9,n=-1e9,s=Ze.closed?Ze.N:Math.ceil((Ze.start+Ze.total)/Ze.ds)+3;for(let u=0;u<s;u++)i=Math.min(i,Ze.X[u]),e=Math.max(e,Ze.X[u]),t=Math.min(t,Ze.Z[u]),n=Math.max(n,Ze.Z[u]);let r=252/Math.max(e-i,n-t);lu=(u,h)=>[150+(u-(i+e)/2)*r,150+(h-(t+n)/2)*r],Ca=document.createElement("canvas"),Ca.width=Ca.height=300;let o=Ca.getContext("2d");o.lineJoin=o.lineCap="round";for(let[u,h]of[[17,"#0c1013b0"],[7,"#fffdf2"]]){o.beginPath();for(let f=0;f<s;f+=3)o.lineTo(...lu(Ze.X[f],Ze.Z[f]));Ze.closed&&o.closePath(),o.lineWidth=u,o.strokeStyle=h,o.stroke()}let a=Ze.at(Ze.closed?0:Ze.start+Ze.total);o.fillStyle="#d8321c";let[c,l]=lu(a.x,a.z);o.fillRect(c-7,l-7,14,14)}function zs(i){if(i===_o)return;_o=i;let e=fe("msg");e.textContent=i,e.classList.remove("pop"),i&&(e.offsetWidth,e.classList.add("pop"))}var Um;function ad(i){let e=fe("toast");e.textContent=i,e.classList.add("on"),clearTimeout(Um),Um=setTimeout(()=>e.classList.remove("on"),1100)}function y0(i,e){let t=V.player,n=V.t;if(ru("posN",t.rank),ru("posT","/ "+V.cars.length),ru("kmh",Math.round(t.v*3.6)),ru("gear",e),fe("nos").firstChild.style.transform=`scaleX(${t.nitro.toFixed(3)})`,fe("nos").classList.toggle("on",t.boost),n<0){let c=Math.ceil(-n);c<=3&&_o!==""+c&&(zs(""+c),Xt.count())}else if(n<1)_o!=="Go"&&(zs("Go"),Xt.go());else if(!t.fin&&n>1){let c=V.lap();if(Ze.closed&&c===Ze.def.laps&&c>1&&t.prog-Ze.len*(c-1)<t.v*2)zs("Final lap");else{let l=V.ends?Math.ceil(V.ends-n):99;l>0&&l<6&&!t.dnf?_o!==""+l&&(zs(""+l),Xt.count()):t.dnf||zs("")}}if(id-=i,id>0)return;id=.033,fe("lap").innerHTML=`<b>${pu(Math.max(0,t.fin||n))}</b>${V.ends&&!t.fin?`<i>Finish within ${Math.max(0,Math.ceil(V.ends-n))} s</i>`:Ze.closed?`Lap ${V.lap()} of ${Ze.def.laps}`:`${((Ze.total-je(t.prog,0,Ze.total))/1e3).toFixed(1)} km to go`}`;let s=m0,r=t.spec.top*1.24,o=2.36,a=4.56;s.clearRect(0,0,440,440),s.save(),s.translate(220,220),s.lineCap="butt",s.lineWidth=15,s.strokeStyle="#fffdf22e",s.beginPath(),s.arc(0,0,196,o,o+a),s.stroke(),s.strokeStyle="#d8321c99",s.beginPath(),s.arc(0,0,196,o+a*.86,o+a),s.stroke(),s.strokeStyle=t.boost?"#39c8ff":"#f5b700",s.beginPath(),s.arc(0,0,196,o,o+a*Math.min(1,t.v/r)),s.stroke(),s.strokeStyle="#fffdf2";for(let c=0;c<=r*3.6;c+=20){let l=o+a*c/(r*3.6),u=c%40===0,h=Math.cos(l),f=Math.sin(l);s.lineWidth=u?4:2,s.beginPath(),s.moveTo(h*184,f*184),s.lineTo(h*(u?166:173),f*(u?166:173)),s.stroke()}s.restore(),ss.clearRect(0,0,300,300),ss.drawImage(Ca,0,0);for(let c of[...V.cars].reverse()){let l=Ze.at(Ze.start+c.prog,rs),[u,h]=lu(l.x,l.z);ss.beginPath(),ss.arc(u,h,c===t?12:8,0,7),ss.fillStyle=c===t?"#f5b700":V.duel&&c===V.cars[1]?"#39c8ff":"#d8321c",ss.fill(),ss.lineWidth=3,ss.strokeStyle="#15181b",ss.stroke()}}function w0(){let i=[...fe("tags").children],e=[];V.cars.slice(1).forEach((t,n)=>{let s=i[n],r=t.prog-V.player.prog,o=V.duel&&n===0,a=Fe==="race"&&r>4&&r<(o?420:110)&&!V.player.fin;if(a){if(qn.copy(Es[n].position),qn.y+=1.75,qn.project(ft),a=qn.z<1,a){let c=(qn.x+1)*innerWidth/2,l=(1-qn.y)*innerHeight/2;a=!e.some(u=>Math.abs(u[0]-c)<innerWidth*.04&&Math.abs(u[1]-l)<innerHeight*.045),a&&e.push([c,l])}if(a){let c=`translate(${((qn.x+1)*innerWidth/2).toFixed(1)}px,${((1-qn.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`;s.style.transform=c;let l=o?"Friend "+mr(t.rank):mr(t.rank);s._v!==l&&(s.textContent=s._v=l,s.classList.toggle("pal",o))}}s.hidden=!a})}function Bm(i){if(requestAnimationFrame(Bm),ls)return;let e=(i-mi)/1e3;if(mi=i,Ft)return;let t=Math.min(.1,Math.max(0,e));pr+=t;let n=(V==null?void 0:V.duel)&&!V.alone;if(Fe==="paused"&&!n)return;let s=mt.position;if(Kt.e.night&&(ks.intensity=(Fe==="result"?10:60)*Kt.e.night),V&&(Fe==="race"||Fe==="result"||Fe==="paused")){let r=Fe==="result";Hm(n?e:t,i);let o=Ss/ma,a=V.player,c=(h,f,p)=>h[f]===void 0?h[p]:Qe(h[f],h[p],o);V.cars.forEach((h,f)=>{let p=f?Es[f-1]:mt;if(Zf(p,Ze,c(h,"p0","prog"),c(h,"a0","a"),c(h,"h0","psi"),c(h,"l0","slip"),h,t),f){let _=h.prog-a.prog;p.visible=(_>(r?-420:-60)&&_<420||Ze.closed&&Math.abs(_)>Ze.len-60)&&(!r||p.position.distanceToSquared(ft.position)>9)}}),r?(Ns+=t*.35,p0(),mt.visible=!0):g0(t,c(a,"p0","prog"),c(a,"a0","a"),a);let l=_m(a,a.spec.top,t);r||(y0(t,l),f0(t)),w0(),r&&(Gm-=t)<0&&(Gm=.5,V.duel?go():fe("rList").innerHTML=dd()),qi.material.opacity=Qe(qi.material.opacity,a.boost?.85+Math.random()*.25:0,.25),qi.visible=qi.material.opacity>.01,qi.visible&&(qn.set(0,.05,3.5).applyMatrix4(mt.matrixWorld),qi.position.copy(qn),qi.rotation.copy(mt.rotation)),ni&&!r&&(ni+=t,ni>1.9&&s_()),Ea=Math.max(0,Ea-t*2);let u=r?0:je((a.v-24)*.0011,0,.06)+(a.boost?.028:0);Gn.u.blur.value=Qe(Gn.u.blur.value,u,.15),Gn.u.hit.value=Ea,Gn.u.warp.value=Qe(Gn.u.warp.value,a.boost?1:0,.12),Fe==="race"&&x0(e)}else qi.visible=!1,Gn.u.blur.value=Gn.u.hit.value=Gn.u.warp.value=0,Fe==="garage"?(mo||(Ns+=t*.22),hu(-.72+Ns,7.5,1.35,.5,38,.17)):hu(-.71+Math.sin(pr*.16)*.16,6.9,1.16+Math.sin(pr*.11)*.14,.72,38,.14);if(ks.intensity&&(mt.updateMatrixWorld(),qn.set(0,.75,-1.6).applyMatrix4(mt.matrixWorld),ks.position.copy(qn),qn.set(0,-.4,-26).applyMatrix4(mt.matrixWorld),ks.target.position.copy(qn)),Kt.e.fall==="rain"&&Math.random()<t*.07&&Fe==="race"&&(Kt.hemi.intensity=6,Xt.thunder()),Kt.hemi.intensity=Qe(Kt.hemi.intensity,Kt.e.hemi[2],Math.min(1,t*7)),Ra.userData.step(t),Kt.update(t,ft,s,pr),ed.copy(ft.position).sub(Cm).divideScalar(Math.max(t,.004)),Cm.copy(ft.position),Wn){let r=Wn.material.uniforms;r.t.value=pr,r.cam.value.copy(ft.position),ed.length()<140&&r.vel.value.lerp(ed,.2)}_u()}function Hm(i,e){let t=V.duel&&!V.alone,n=Fe==="race"?h0():{steer:0,gas:0,brake:0};Ss=t?Math.max(0,V.clock.at(e)-V.t):Ss+Math.min(i,.1);let s=t?4e4:14,r=Ss>1,o=0;for(;Ss>=ma&&o++<s;){for(let a of V.cars)a.p0=a.prog,a.a0=a.a,a.h0=a.psi,a.l0=a.slip;if(V.step(n),Ss-=ma,V.events.length){for(let a of V.events)(!r||a.type!=="rail"&&a.type!=="bump")&&l0(a);V.events.length=0}}o>=s&&(Ss=0),t&&a0()}var sd=0,ou=0;function x0(i){if(Se.quality!=="auto"||document.hidden||i>.25||(sd++,ou+=i,ou<1.5))return;let e=ou/sd*1e3;sd=ou=0,e>21.5?su++:su=0,su&&(e<27&&dr>.8?(dr-=.1,gr()):os!=="low"?(os=os==="high"?"medium":"low",Yn(t=>{t.auto=os}),Mt=ld[os],dr=1,vn.shadowMap.enabled=!!Mt.shadows,Kt.sun.castShadow=!!Mt.shadows,gr()):dr>.62&&(dr-=.12,gr()),su=0)}function gr(){let i=innerWidth,e=innerHeight,t=Math.min(Mt.pr,devicePixelRatio||1)*dr;vn.setPixelRatio(t),vn.setSize(i,e,!1),vn.shadowMap.type=os==="high"?oa:ra,Gn.msaa(Mt.msaa),Gn.size(Math.round(i*t),Math.round(e*t)),ft.aspect=i/e,ft.updateProjectionMatrix(),Ra.userData.mat.uniforms.h.value=e*t,Wn&&(Wn.material.uniforms.h.value=e*t),Fe==="paused"&&!ls&&!Ft&&_u()}addEventListener("resize",gr);fe("view").addEventListener("webglcontextlost",i=>{if(i.preventDefault(),ls=!0,!Ze)return La("The graphics card stopped while the game was loading.");(!(V!=null&&V.duel)||V.alone)&&as.pause(),mu(.5,"The graphics card stopped. Waiting for it to come back"),setTimeout(()=>{ls&&(fe("reload").hidden=!1)},4e3)});fe("view").addEventListener("webglcontextrestored",async()=>{if(Ze){for(;Ft;)await yo();Ft=!0;try{if(jm(Va.indexOf(Ze)),Wn){let i=Wn.material.uniforms;i.t.value=pr,i.cam.value.copy(ft.position)}gr(),yu(),_u()}catch(i){return console.error(i),La("The picture could not be restored. Your progress is saved.")}finally{Ft=!1}ls=!1,fe("reload").hidden=!0,wo(),(!(V!=null&&V.duel)||V.alone)&&(mi=performance.now(),as.pause())}});var v0=["home","garage","pause","result","settings","lobby"],xu=0,uu=null,$m=[-99,-99],cd=(i,e)=>{xu=performance.now()+i,uu=e?null:$m},O0=i=>performance.now()<xu&&(!uu||Math.hypot(i.clientX-uu[0],i.clientY-uu[1])<40),fd=new Set,e_=["Space","Enter","NumpadEnter"];addEventListener("keydown",i=>{!e_.includes(i.code)||i.target.tagName==="INPUT"||(i.repeat||performance.now()<xu?i.preventDefault():fd.add(i.code))},!0);addEventListener("keyup",i=>{e_.includes(i.code)&&i.target.tagName!=="INPUT"&&!fd.delete(i.code)&&i.preventDefault()},!0);function hn(i){i!==Fe&&(Fe!=="load"&&cd(i==="result"?700:300,i==="result"),fd.clear()),Fe=i;for(let t of v0)fe(t).hidden=t!==({paused:"pause"}[i]||i);if(fe("hud").hidden=i!=="race"&&i!=="paused",fe("touch").hidden=i!=="race"||!document.body.classList.contains("hasTouch"),i!=="race"&&mm(),i==="home"&&du(),i==="garage"&&_r(),i==="lobby"&&Ai(),i==="paused"){let t=(V==null?void 0:V.duel)&&!V.alone;fe("pTitle").textContent=t?"Race menu":"Paused",fe("pNote").textContent=t?"The race goes on while this is open.":""}i!=="race"&&fe("tags").querySelectorAll("span").forEach(t=>t.hidden=!0);let e={home:"raceBtn",result:"nextBtn"}[i];e&&!Ta&&fe(e).focus({preventScroll:!0})}var S0=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),M0=i=>{let e=[],t=1e9,n=-1e9,s=1e9,r=-1e9;for(let a=0;a<i.N;a+=8)t=Math.min(t,i.X[a]),n=Math.max(n,i.X[a]),s=Math.min(s,i.Z[a]),r=Math.max(r,i.Z[a]);let o=88/Math.max(n-t,r-s);for(let a=0;a<i.N;a+=8)e.push((50+(i.X[a]-(t+n)/2)*o).toFixed(1)+" "+(50+(i.Z[a]-(s+r)/2)*o).toFixed(1));return`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${e.join("L")}${i.closed?"Z":""}"/></svg>`},t_=Va.map(M0),qa=i=>$f()>=Qt[i].stars,fu=(i,e)=>e===0||(Se.stars[Qt[i].id+(e-1)]||0)>0;function du(){let i=Se.track,e=Qt[i],t=Va[i];fu(i,Se.tier)||(Se.tier=0),fe("starN").textContent=$f()+" / 54",fe("coinN").textContent=Ms(Se.coins),fe("tName").textContent=e.name;let n=!qa(i);fe("tInfo").textContent=n?`Collect ${e.stars} stars to open this road`:e.laps?`${e.laps} laps, ${(t.total/1e3).toFixed(1)} km`:`Sprint, ${(t.total/1e3).toFixed(1)} km`,fe("tiers").innerHTML=Rm.map((r,o)=>`<button data-tier="${o}" aria-pressed="${o===Se.tier}" ${n||!fu(i,o)?"disabled":""}>${r}<small>${S0(Se.stars[e.id+o]||0)}</small></button>`).join("");let s=Se.best[e.id+Se.tier];fe("tBest").textContent=n?"":s?"Best time "+pu(s):"No time set yet",fe("raceBtn").disabled=n,fe("routes").innerHTML=Qt.map((r,o)=>{let a=qa(o),c=[0,1,2].reduce((l,u)=>l+(Se.stars[r.id+u]||0),0);return`<button data-track="${o}" aria-pressed="${o===i}" class="${a?"":"lock"}"><b>${r.name}</b><small>${a?`\u2605 ${c} / 9`:`\u2605 ${r.stars} to open`}</small>${t_[o]}</button>`}).join("")}var _i=Se.car;function _r(){let i=$t.find(a=>a.id===_i),e=Se.own.includes(i.id),t=iu(i.id),n=If(i,e?t:{});fe("coinG").textContent=Ms(Se.coins),fe("cName").textContent=i.name,fe("cNote").textContent=i.note;let s=(a,c,l,u,h)=>`<dt>${a}</dt><dd><i style="width:${(100*(c-u)/(h-u)).toFixed(0)}%"></i><i style="left:${(100*(l-u)/(h-u)).toFixed(0)}%;width:${Math.max(0,100*(c-l)/(h-u)).toFixed(0)}%"></i></dd>`;fe("cStats").innerHTML=s("Top speed",n.top,i.top,60,101)+s("Acceleration",n.acc,i.acc,8,25)+s("Grip",n.grip,i.grip,17,33)+s("Nitro",n.nitro,i.nitro,1,6.2),fe("cUp").innerHTML=e?Il.map(([a,c])=>{let l=t[a],u=Vf(i,l);return`<button data-up="${a}" ${l>2?"disabled":""}>${c} ${"\u25CF".repeat(0)}${l} / 3<small>${l>2?"Full":Ms(u)}</small></button>`}).join(""):"";let r=!qa(Se.track);fe("cBuy").innerHTML=e?Se.car===i.id?`<button class="go" data-a="race" ${r?"disabled":""}><b>Race</b></button>${r?`<span>${Qt[Se.track].name} opens with ${Qt[Se.track].stars} stars</span>`:""}`:'<button class="go" data-a="use"><b>Drive this</b></button>':`<button class="go" data-a="buy" ${Se.coins<i.price?"disabled":""}><b>Buy for ${Ms(i.price)}</b></button>${Se.coins<i.price?`<span>${Ms(i.price-Se.coins)} more coins needed</span>`:""}`;let o=Se.paint[i.id]??$t.indexOf(i);fe("paints").innerHTML=pi.map((a,c)=>`<button data-paint="${c}" aria-label="${a[0]}" aria-pressed="${c===o}" style="background:#${a[1].toString(16).padStart(6,"0")}"></button>`).join(""),fe("carList").innerHTML=$t.map(a=>`<button data-car="${a.id}" aria-pressed="${a.id===_i}" class="${Se.own.includes(a.id)?"":"lock"}"><b>${a.name}</b><small>${Se.own.includes(a.id)?Se.car===a.id?"Your car":"Owned":Ms(a.price)+" coins"}</small></button>`).join("")}var n_=()=>pe.rtt?`Connection ${Math.round(pe.rtt)} ms`:"";function Ai(){document.body.classList.remove("net","guest");let i=!!pe.code,e=!!pe.peer;if(fe("lNote").textContent=ti||(e?pe.host?"Your friend is here. Pick a road and start.":"You are in. Your friend picks the road and starts.":i?"Send the link or the code to your friend, then wait here.":"You and a friend, each on your own computer, with four rivals on the road."),fe("lOff").hidden=i,fe("lRoom").hidden=!i||e,fe("lCodeBig").textContent=pe.code,fe("lCopy").textContent=Hh(pe.code)?"Copy link":"Copy code",fe("lPick").hidden=!e,fe("lPing").textContent=e?n_():"",fe("lGo").hidden=!(e&&pe.host),fe("lGo").disabled=!pe.free,e&&!pe.free&&pe.host&&(fe("lNote").textContent="Your friend is still racing. You can start when they finish."),e){let t=pe.host?"":"disabled";fe("lTracks").innerHTML=Qt.map((n,s)=>`<button data-ltrack="${s}" aria-pressed="${s===Ri.track}" ${t}><b>${n.name}</b><small>${n.laps?n.laps+" laps":"Sprint"}</small>${t_[s]}</button>`).join(""),fe("lTiers").innerHTML="<span>Rivals</span>"+Rm.map((n,s)=>`<button data-ltier="${s}" aria-pressed="${s===Ri.tier}" ${t}>${n}</button>`).join("")}}function dd(){return V.order.map((i,e)=>`<li class="${i===V.player?"me":V.duel&&i===V.cars[1]?"pal":""}"><span>${e+1}</span><span>${i.name}, ${$t.find(t=>t.id===i.id).name}</span><span>${i.fin?pu(i.fin):i.dnf?"not finished":"racing"}</span></li>`).join("")}function Aa(){var s;let i=V==null?void 0:V.player;if(!(V!=null&&V.duel)||!i.fin&&!i.dnf||V.place===i.rank)return;let e=((s=V.pay)==null?void 0:s.total)||0,t=i.dnf?[["Not finished",0]]:[[mr(i.rank)+" place",Dm(i.rank)],...V.driftPay?[["Drifts and overtakes",V.driftPay]]:[]];V.place=i.rank,V.pay={rank:i.rank,st:0,time:i.fin,dnf:i.dnf,rows:t,total:t.reduce((r,o)=>r+o[1],0)};let n=V.pay.total-e;n&&Yn(r=>{r.coins=Math.max(0,r.coins+n)})}function i_(){fe("rPay").innerHTML=Vt.rows.map(i=>`<tr><td>${i[0]}</td><td>${Ms(i[1])}</td></tr>`).join("")+`<tr><td>Coins</td><td>+${Ms(Vt.total)}</td></tr>`}function go(){if(!(V!=null&&V.duel)||!V.player.fin&&!V.player.dnf)return;Aa(),Vt!==V.pay&&(Vt=V.pay,i_());let i=V.player,e=V.cars[1],t=e.fin-i.fin;fe("rPos").textContent=i.dnf?"Time is up":i.rank===1?"Victory":mr(i.rank)+" place",fe("rList").innerHTML=dd(),fe("rDuel").textContent=i.dnf?e.fin?"Your friend reached the finish, you did not":e.dnf?"Neither of you reached the finish":V.alone?"Your friend left the race":"Your friend is still racing":e.dnf?"Your friend did not reach the finish":e.fin?Math.abs(t)<.005?"A dead heat with your friend":t>0?`You beat your friend by ${t.toFixed(2)} s`:`Your friend was ${(-t).toFixed(2)} s faster`:V.alone?"Your friend left the race":"Your friend is still racing",fe("againBtn").hidden=V.duel!=="host",fe("againBtn").disabled=!pe.peer||!pe.free,fe("rWait").textContent=pe.peer?V.duel==="guest"?rd?"Your friend has started the next race. It opens in a moment.":"Your friend starts the next race.":"":"Your friend is no longer connected."}function s_(){if(V.duel&&(Aa(),Vt=V.pay),Fm=performance.now(),Ns=0,hn("result"),fe("rPos").textContent=Vt.dnf?"Time is up":Vt.rank===1?"Victory":mr(Vt.rank)+" place",fe("rTime").textContent=Vt.dnf?"The others were home and you were still on the road":pu(Vt.time)+(Vt.record?", your best time":""),fe("rStars").innerHTML="\u2605".repeat(Vt.st)+`<span class="off">${"\u2605".repeat(3-Vt.st)}</span>`,i_(),fe("rList").innerHTML=dd(),V.duel)return go();let i=r_();fe("nextBtn").firstChild.textContent=i?"Next race":"Race again",document.querySelector("#result [data-a=retry]").hidden=!i}function r_(){if(!(Vt!=null&&Vt.st))return null;let i=(t,n)=>qa(t)&&fu(t,n)&&!Se.stars[Qt[t].id+n],e=Se.track+1;if(e<Qt.length){for(let t=Se.tier;t>=0;t--)if(i(e,t))return[e,t]}for(let t=0;t<3;t++)for(let n=0;n<Qt.length;n++)if(i(n,t))return[n,t];return null}function o_(){let i=(e,t,n)=>`<span>${e}</span><span class="seg">${n.map(([s,r])=>`<button data-set="${t}" data-v="${s}" aria-pressed="${String(Se[t])===String(s)}">${r}</button>`).join("")}</span>`;fe("sets").innerHTML=i("Sound","sound",[[!0,"On"],[!1,"Off"]])+i("Music","music",[[!0,"On"],[!1,"Off"]])+i("Graphics","quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]]),fe("settings").hidden=!1}async function Lm(i){_i=i,_r();let e=n=>{_i===i&&Fe==="garage"&&(fe("cNote").textContent=n)},t=setTimeout(()=>e("Loading this car"),150);try{await Ia(i),clearTimeout(t),_i===i&&Fe==="garage"&&_r(),cs()}catch{clearTimeout(t),e("This car did not load. Check your connection and choose it again.")}}var as={friend:()=>{ti="",hn("lobby")},host:()=>{ti="Opening a race\u2026",Ri={track:Se.track,tier:0},rf("",hd()),Ai()},start:qm,again:qm,lobby:c0,leave:od,copy:async()=>{let i=Hh(pe.code)||pe.code,e=!1;try{await navigator.clipboard.writeText(i),e=!0}catch{let t=document.createElement("textarea");t.value=i,document.body.append(t),t.select();try{e=document.execCommand("copy")}catch{}t.remove()}ti=e?"Copied. Send it to your friend, then wait here.":"Could not copy. Read the code to your friend.",Ai()},race:cu,retry:cu,garage:()=>{Li(),_i=Se.car,Ns=0,cs(),hn("garage")},home:async()=>{Li(),await Ia().catch(()=>{}),cs(),hn("home")},quit:async()=>{if(V!=null&&V.duel)return od();Li(),cs(),hn("home")},pause:()=>{Fe==="race"&&!ni&&(hn("paused"),(!V.duel||V.alone)&&za(!0))},resume:()=>{za(!1),(!V.duel||V.alone)&&(mi=performance.now()),hn("race")},settings:o_,closeset:()=>{fe("settings").hidden=!0},next:()=>{let i=r_();i&&Yn(e=>{[e.track,e.tier]=i}),cu()},use:()=>{Yn(i=>{i.car=_i}),Xt.buy(),_r(),cd(600)},buy:()=>{let i=$t.find(t=>t.id===_i);Yn(t=>{if(!t.own.includes(i.id)){if(t.coins<i.price)return!1;t.coins-=i.price,t.own.push(i.id),t.car=i.id}})?Xt.buy():Xt.no(),_r(),cd(600)}};zm(()=>Im("Progress is not being saved: this browser blocks storage or it is full."));km(()=>{Fe==="home"?du():Fe==="garage"&&_r()});document.addEventListener("click",async i=>{let e=i.target.closest("button");if(!e||e.disabled||Ft||ls||O0(i))return;$m=[i.clientX,i.clientY],Df();let t=e.dataset;if(Xt.click(),t.a)Fe==="paused"&&t.a!=="settings"&&t.a!=="closeset"&&za(!1),as[t.a]();else if(t.track)Yn(n=>{n.track=+t.track}),du(),await Wa(Se.track);else if(t.ltrack||t.ltier)pe.host&&(t.ltrack?Ri.track=+t.ltrack:Ri.tier=+t.ltier,Tn({k:"pick",...Ri}),Ai());else if(t.tier)Yn(n=>{n.tier=+t.tier}),du();else if(t.car)Lm(t.car);else if(t.paint)Yn(n=>{n.paint[_i]=+t.paint}),Lm(_i);else if(t.up){let n=$t.find(r=>r.id===_i);Yn(r=>{let o=iu(n.id),a=Vf(n,o[t.up]);if(o[t.up]>2||r.coins<a)return!1;r.coins-=a,o[t.up]++})?(Xt.buy(),_r()):(Xt.no(),e.animate([{translate:"-4px"},{translate:"4px"},{translate:0}],120))}else t.set&&(Yn(n=>{n[t.set]=t.set==="quality"?t.v:t.v==="true",t.set==="quality"&&(n.auto="")}),Hl({sound:Se.sound,music:Se.music}),t.set==="quality"&&(os=Vm(),Mt=ld[os],dr=1,gr(),V?(vn.shadowMap.enabled=!!Mt.shadows,Kt.sun.castShadow=!!Mt.shadows):await Wa(Se.track,!0)),o_())});fe("lForm").addEventListener("submit",i=>{i.preventDefault(),Ft||Ym(fe("lCode").value)});fe("friendBtn").hidden=!Bh();addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"){i.code==="Escape"&&i.target.blur();return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&Fe==="race"&&i.preventDefault(),ln[i.code]=!0,!(i.repeat||Ft||ls)&&(i.code==="KeyP"||i.code==="Escape"?fe("settings").hidden?Fe==="race"?as.pause():Fe==="paused"?as.resume():Fe==="garage"?as.home():Fe==="lobby"&&od():as.closeset():i.code==="KeyR"&&(Fe==="race"||Fe==="result")&&performance.now()>=xu?cu():i.code==="KeyC"&&Fe==="race"?Na=(Na+1)%3:i.code==="KeyM"&&(Yn(e=>{e.sound=!e.sound}),Hl({sound:Se.sound})))});addEventListener("keyup",i=>ln[i.code]=!1);var a_=()=>{for(let i in ln)ln[i]=!1;for(let i in Zn)Zn[i]=!1;document.querySelectorAll("#touch .on").forEach(i=>i.classList.remove("on")),Fe==="race"&&(!(V!=null&&V.duel)||V.alone)&&as.pause()};addEventListener("blur",a_);document.addEventListener("visibilitychange",()=>document.hidden&&a_());var c_=()=>document.body.classList.add("hasTouch");Ta&&c_();addEventListener("touchstart",()=>{document.body.classList.contains("hasTouch")||(c_(),Fe==="race"&&(fe("touch").hidden=!1))},{passive:!0});for(let i of document.querySelectorAll("#touch [data-k]")){let e=t=>n=>{n.preventDefault(),Zn[i.dataset.k]=t,i.classList.toggle("on",t)};i.addEventListener("pointerdown",t=>{e(!0)(t);try{i.setPointerCapture(t.pointerId)}catch{}});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,e(!1))}fe("garage").addEventListener("pointerdown",i=>{i.target===fe("garage")&&(mo=i.clientX)});addEventListener("pointermove",i=>{mo!==null&&(Ns-=(i.clientX-mo)*.008,mo=i.clientX)});addEventListener("pointerup",()=>mo=null);addEventListener("contextmenu",i=>i.preventDefault());i0().catch(i=>{console.error(i),La("The game could not load. Check your connection and try again."),addEventListener("online",()=>location.reload(),{once:!0})});})();
