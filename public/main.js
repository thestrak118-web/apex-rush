(()=>{var Dd=0,sh=1,Jd=2;var ta=1,na=2,bi=3,ci=0,on=1,pn=2,Hi=0,Ls=1,Bn=2,rh=3,ia=4,Bd=5,ms=100,Hd=101,$d=102,ep=103,tp=104,np=200,ip=201,sp=202,rp=203,hc=204,fc=205,op=206,ap=207,cp=208,lp=209,up=210,hp=211,fp=212,dp=213,pp=214,Tc=0,Gc=1,Wc=2,Rs=3,qc=4,Ac=5,Uc=6,Lc=7,oh=0,gp=1,mp=2,$i=0,_p=1,yp=2,wp=3,Rc=4,xp=5,vp=6,Op=7,Zu="attached",Sp="detached",ah=300,Js=301,Bs=302,Fr=303,Vc=304,sa=306,Sn=1e3,wi=1001,Gr=1002,sn=1003,Ic=1004;var Hs=1005;var Jt=1006,Yr=1007;var jn=1008;var li=1009,ch=1010,lh=1011,Zr=1012,Pc=1013,ws=1014,Hn=1015,Cn=1016,jc=1017,Xc=1018,Qr=1020,uh=35902,hh=35899,fh=1021,dh=1022,Xn=1023,Wr=1026,Dr=1027,Kc=1028,Fc=1029,ph=1030,Yc=1031;var Zc=1033,ra=33776,oa=33777,aa=33778,ca=33779,Qc=35840,Dc=35841,Jc=35842,Bc=35843,Hc=36196,$c=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,cl=37815,ll=37816,ul=37817,hl=37818,fl=37819,dl=37820,pl=37821,gl=36492,ml=36494,_l=36495,yl=36283,wl=36284,xl=36285,vl=36286;var Vs=2300,Is=2301,uc=2302,Qu=2400,Du=2401,Ju=2402,Mp=2500;var gh=0,la=1,Jr=2,zp=3200,kp=3201;var mh=0,bp=1,ui="",Nt="srgb",rn="srgb-linear",No="linear",gt="srgb";var Us=7680;var Bu=519,Cp=512,Np=513,Ep=514,_h=515,Tp=516,Gp=517,Wp=518,qp=519,dc=35044;var yh="300 es",oi=2e3,Eo=2001;var Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,bo=Math.PI/180,Ps=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function c_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function l_(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function u_(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function h_(i,e=1){return e-Math.abs(wh(i,e*2)-e)}function f_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function d_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function p_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function g_(i,e){return i+Math.random()*(e-i)}function m_(i){return i*(.5-Math.random())}function __(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y_(i){return i*bo}function w_(i){return i*Ps}function x_(i){return(i&i-1)===0&&i!==0}function v_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function O_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function S_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xh={DEG2RAD:bo,RAD2DEG:Ps,generateUUID:ai,clamp:st,euclideanModulo:wh,mapLinear:c_,inverseLerp:l_,lerp:Co,damp:u_,pingpong:h_,smoothstep:f_,smootherstep:d_,randInt:p_,randFloat:g_,randFloatSpread:m_,seededRandom:__,degToRad:y_,radToDeg:w_,isPowerOfTwo:x_,ceilPowerOfTwo:v_,floorPowerOfTwo:O_,setQuaternionFromProperEuler:S_,normalize:pt,denormalize:ri},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],_=r[o+2],w=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=w;return}if(h!==w||c!==f||l!==d||u!==_){let m=1-a,g=c*f+l*d+u*_+h*w,z=g>=0?1:-1,p=1-g*g;if(p>Number.EPSILON){let M=Math.sqrt(p),O=Math.atan2(M,g*z);m=Math.sin(m*O)/M,a=Math.sin(a*O)/M}let y=a*z;if(c=c*m+f*y,l=l*m+d*y,u=u*m+_*y,h=h*m+w*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*d-l*f,e[t+1]=c*_+u*f+l*h-a*d,e[t+2]=l*_+u*d+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new A,pd=new Mn,$e=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],w=s[0],m=s[3],g=s[6],z=s[1],p=s[4],y=s[7],M=s[2],O=s[5],b=s[8];return r[0]=o*w+a*z+c*M,r[3]=o*m+a*p+c*O,r[6]=o*g+a*y+c*b,r[1]=l*w+u*z+h*M,r[4]=l*m+u*p+h*O,r[7]=l*g+u*y+h*b,r[2]=f*w+d*z+_*M,r[5]=f*m+d*p+_*O,r[8]=f*g+d*y+_*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,_=t*h+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=h*w,e[1]=(s*l-u*n)*w,e[2]=(a*n-s*o)*w,e[3]=f*w,e[4]=(u*t-s*c)*w,e[5]=(s*r-a*t)*w,e[6]=d*w,e[7]=(n*c-l*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new $e;function vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=qr("canvas");return i.style.display="block",i}var gd={};function Ar(i){i in gd||(gd[i]=!0,console.warn(i))}function Up(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var md=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M_(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:No,toXYZ:md,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:md,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var at=M_();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=qr("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z_=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ou(s[o].image)):r.push(Ou(s[o]))}else r=Ou(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var k_=0,Su=new A,Lt=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Jt,o=jn,a=Xn,c=li,l=i.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=ai(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=ah;Lt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],w=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-w)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+w)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let p=(l+1)/2,y=(d+1)/2,M=(g+1)/2,O=(u+f)/4,b=(h+w)/4,N=(_+m)/4;return p>y&&p>M?p<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(p),s=O/n,r=b/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=O/s,r=N/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=N/r),this.set(n,s,r,t),this}let z=Math.sqrt((m-_)*(m-_)+(h-w)*(h-w)+(f-u)*(f-u));return Math.abs(z)<.001&&(z=1),this.x=(m-_)/z,this.y=(h-w)/z,this.z=(f-u)/z,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gc=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends gc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},To=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Pa.subVectors(this.max,wo),yr.subVectors(e.a,wo),wr.subVectors(e.b,wo),xr.subVectors(e.c,wo),ls.subVectors(wr,yr),us.subVectors(xr,wr),Gs.subVectors(yr,xr);let t=[0,-ls.z,ls.y,0,-us.z,us.y,0,-Gs.z,Gs.y,ls.z,0,-ls.x,us.z,0,-us.x,Gs.z,0,-Gs.x,-ls.y,ls.x,0,-us.y,us.x,0,-Gs.y,Gs.x,0];return!Mu(t,yr,wr,xr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,yr,wr,xr,Pa))?!1:(ja.crossVectors(ls,us),t=[ja.x,ja.y,ja.z],Mu(t,yr,wr,xr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new A,new A,new A,new A,new A,new A,new A,new A],ni=new A,Ia=new Vn,yr=new A,wr=new A,xr=new A,ls=new A,us=new A,Gs=new A,wo=new A,Pa=new A,ja=new A,Ws=new A;function Mu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),c=e.dot(Ws),l=t.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var b_=new Vn,xo=new A,zu=new A,zn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):b_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(zu)),this.expandByPoint(xo.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new A,ku=new A,Xa=new A,hs=new A,bu=new A,Ka=new A,Cu=new A,js=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ku.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(ku);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xa),a=hs.dot(this.direction),c=-hs.dot(Xa),l=hs.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let w=1/u;h*=w,f*=w,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ku).addScaledVector(Xa,f),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){bu.subVectors(t,e),Ka.subVectors(n,e),Cu.crossVectors(bu,Ka);let o=this.direction.dot(Cu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,e);let c=a*this.direction.dot(Ka.crossVectors(hs,Ka));if(c<0)return null;let l=a*this.direction.dot(bu.cross(hs));if(l<0||c+l>o)return null;let u=-a*hs.dot(Cu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,_,w,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,_,w,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,_,w,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=_,g[11]=w,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,w=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+_*l,t[5]=f-w*l,t[9]=-a*c,t[2]=w-f*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,_=l*u,w=l*h;t[0]=f+w*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=w+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,_=l*u,w=l*h;t[0]=f-w*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=w-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,w=a*h;t[0]=c*u,t[4]=_*l-d,t[8]=f*l+w,t[1]=c*h,t[5]=w*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,_=a*c,w=a*l;t[0]=c*u,t[4]=w-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+_,t[10]=f-w*h}else if(e.order==="XZY"){let f=o*c,d=o*l,_=a*c,w=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+w,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=w*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C_,e,N_)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),fs.crossVectors(n,Ln),fs.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),fs.crossVectors(n,Ln)),fs.normalize(),Fa.crossVectors(Ln,fs),s[0]=fs.x,s[4]=Fa.x,s[8]=Ln.x,s[1]=fs.y,s[5]=Fa.y,s[9]=Ln.y,s[2]=fs.z,s[6]=Fa.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],w=n[6],m=n[10],g=n[14],z=n[3],p=n[7],y=n[11],M=n[15],O=s[0],b=s[4],N=s[8],v=s[12],x=s[1],E=s[5],q=s[9],j=s[13],F=s[2],$=s[6],te=s[10],ae=s[14],H=s[3],ge=s[7],ve=s[11],Te=s[15];return r[0]=o*O+a*x+c*F+l*H,r[4]=o*b+a*E+c*$+l*ge,r[8]=o*N+a*q+c*te+l*ve,r[12]=o*v+a*j+c*ae+l*Te,r[1]=u*O+h*x+f*F+d*H,r[5]=u*b+h*E+f*$+d*ge,r[9]=u*N+h*q+f*te+d*ve,r[13]=u*v+h*j+f*ae+d*Te,r[2]=_*O+w*x+m*F+g*H,r[6]=_*b+w*E+m*$+g*ge,r[10]=_*N+w*q+m*te+g*ve,r[14]=_*v+w*j+m*ae+g*Te,r[3]=z*O+p*x+y*F+M*H,r[7]=z*b+p*E+y*$+M*ge,r[11]=z*N+p*q+y*te+M*ve,r[15]=z*v+p*j+y*ae+M*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],w=e[7],m=e[11],g=e[15];return _*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+w*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+g*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],w=e[13],m=e[14],g=e[15],z=h*m*l-w*f*l+w*c*d-a*m*d-h*c*g+a*f*g,p=_*f*l-u*m*l-_*c*d+o*m*d+u*c*g-o*f*g,y=u*w*l-_*h*l+_*a*d-o*w*d-u*a*g+o*h*g,M=_*h*c-u*w*c-_*a*f+o*w*f+u*a*m-o*h*m,O=t*z+n*p+s*y+r*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/O;return e[0]=z*b,e[1]=(w*f*r-h*m*r-w*s*d+n*m*d+h*s*g-n*f*g)*b,e[2]=(a*m*r-w*c*r+w*s*l-n*m*l-a*s*g+n*c*g)*b,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*b,e[4]=p*b,e[5]=(u*m*r-_*f*r+_*s*d-t*m*d-u*s*g+t*f*g)*b,e[6]=(_*c*r-o*m*r-_*s*l+t*m*l+o*s*g-t*c*g)*b,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*b,e[8]=y*b,e[9]=(_*h*r-u*w*r-_*n*d+t*w*d+u*n*g-t*h*g)*b,e[10]=(o*w*r-_*a*r+_*n*l-t*w*l-o*n*g+t*a*g)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*b,e[12]=M*b,e[13]=(u*w*s-_*h*s+_*n*f-t*w*f-u*n*m+t*h*m)*b,e[14]=(_*a*s-o*w*s-_*n*c+t*w*c+o*n*m-t*a*m)*b,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,_=r*h,w=o*u,m=o*h,g=a*h,z=c*l,p=c*u,y=c*h,M=n.x,O=n.y,b=n.z;return s[0]=(1-(w+g))*M,s[1]=(d+y)*M,s[2]=(_-p)*M,s[3]=0,s[4]=(d-y)*O,s[5]=(1-(f+g))*O,s[6]=(m+z)*O,s[7]=0,s[8]=(_+p)*b,s[9]=(m-z)*b,s[10]=(1-(f+w))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),a=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,u=1/o,h=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=oi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,w;if(c)_=r/(o-r),w=o*r/(o-r);else if(a===oi)_=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Eo)_=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,w;if(c)_=1/(o-r),w=o/(o-r);else if(a===oi)_=-2/(o-r),w=-(o+r)/(o-r);else if(a===Eo)_=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new A,ii=new De,C_=new A(0,0,0),N_=new A(1,1,1),fs=new A,Fa=new A,Ln=new A,yd=new De,wd=new Mn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E_=0,xd=new A,Or=new Mn,Pi=new De,Ya=new A,vo=new A,T_=new A,G_=new Mn,vd=new A(1,0,0),Od=new A(0,1,0),Sd=new A(0,0,1),Md={type:"added"},W_={type:"removed"},Sr={type:"childadded",child:null},Nu={type:"childremoved",child:null},Gt=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new In,n=new Mn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new $e}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(vo,Ya,this.up):Pi.lookAt(Ya,vo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Pi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W_),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,T_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,G_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new A(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new A,ji=new A,Eu=new A,Xi=new A,Mr=new A,zr=new A,zd=new A,Tu=new A,Gu=new A,Wu=new A,qu=new ht,Au=new ht,Uu=new ht,gs=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),ji.subVectors(n,t),Eu.subVectors(e,t);let o=si.dot(si),a=si.dot(ji),c=si.dot(Eu),l=ji.dot(ji),u=ji.dot(Eu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return qu.setScalar(0),Au.setScalar(0),Uu.setScalar(0),qu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,n),Uu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qu,r.x),o.addScaledVector(Au,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),ji.subVectors(e,t),si.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),si.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),zr.subVectors(r,n),Tu.subVectors(e,n);let c=Mr.dot(Tu),l=zr.dot(Tu);if(c<=0&&l<=0)return t.copy(n);Gu.subVectors(e,s);let u=Mr.dot(Gu),h=zr.dot(Gu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Mr,o);Wu.subVectors(e,r);let d=Mr.dot(Wu),_=zr.dot(Wu);if(_>=0&&d<=_)return t.copy(r);let w=d*l-c*_;if(w<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(zr,a);let m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return zd.subVectors(r,s),a=(h-u)/(h-u+(d-_)),t.copy(s).addScaledVector(zd,a);let g=1/(m+w+f);return o=w*g,a=f*g,t.copy(n).addScaledVector(Mr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=wh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lu(o,r,e+1/3),this.g=Lu(o,r,e),this.b=Lu(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return at.workingToColorSpace(fn.copy(this),e),Math.round(st(fn.r*255,0,255))*65536+Math.round(st(fn.g*255,0,255))*256+Math.round(st(fn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Nt){at.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(Za);let n=Co(ds.h,Za.h,t),s=Co(ds.s,Za.s,t),r=Co(ds.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new We;We.NAMES=Lp;var q_=0,kn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Ls,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=fc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==fc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new A,Qa=new qe,A_=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var Wo=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},U_=0,Jn=new De,Ru=new Gt,kr=new A,Rn=new Vn,Oo=new Vn,en=new A,lt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?qo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,Oo.min),Rn.expandByPoint(en),en.addVectors(Rn.max,Oo.max),Rn.expandByPoint(en)):(Rn.expandByPoint(Oo.min),Rn.expandByPoint(Oo.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(kr.fromBufferAttribute(e,l),en.add(kr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new A,c[N]=new A;let l=new A,u=new A,h=new A,f=new qe,d=new qe,_=new qe,w=new A,m=new A;function g(N,v,x){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,x),u.sub(l),h.sub(l),d.sub(f),_.sub(f);let E=1/(d.x*_.y-_.x*d.y);isFinite(E)&&(w.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(E),a[N].add(w),a[v].add(w),a[x].add(w),c[N].add(m),c[v].add(m),c[x].add(m))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let N=0,v=z.length;N<v;++N){let x=z[N],E=x.start,q=x.count;for(let j=E,F=E+q;j<F;j+=3)g(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let p=new A,y=new A,M=new A,O=new A;function b(N){M.fromBufferAttribute(s,N),O.copy(M);let v=a[N];p.copy(v),p.sub(M.multiplyScalar(M.dot(v))).normalize(),y.crossVectors(O,v);let E=y.dot(c[N])<0?-1:1;o.setXYZW(N,p.x,p.y,p.z,E)}for(let N=0,v=z.length;N<v;++N){let x=z[N],E=x.start,q=x.count;for(let j=E,F=E+q;j<F;j+=3)b(e.getX(j+0)),b(e.getX(j+1)),b(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,u=new A,h=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),w=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,_=0;for(let w=0,m=c.length;w<m;w++){a.isInterleavedBufferAttribute?d=c[w]*a.data.stride+a.offset:d=c[w]*u;for(let g=0;g<u;g++)f[_++]=l[d++]}return new St(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new De,qs=new js,Da=new zn,bd=new A,Ja=new A,Ba=new A,Ha=new A,Vu=new A,$a=new A,Cd=new A,ec=new A,et=class extends Gt{constructor(e=new lt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Vu.fromBufferAttribute(h,e),o?$a.addScaledVector(Vu,u):$a.addScaledVector(Vu.sub(t),u))}t.add($a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(Da.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Da,bd)===null||qs.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),qs.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,w=f.length;_<w;_++){let m=f[_],g=o[m.materialIndex],z=Math.max(m.start,d.start),p=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=z,M=p;y<M;y+=3){let O=a.getX(y),b=a.getX(y+1),N=a.getX(y+2);s=tc(this,g,e,n,l,u,h,O,b,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),w=Math.min(a.count,d.start+d.count);for(let m=_,g=w;m<g;m+=3){let z=a.getX(m),p=a.getX(m+1),y=a.getX(m+2);s=tc(this,o,e,n,l,u,h,z,p,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,w=f.length;_<w;_++){let m=f[_],g=o[m.materialIndex],z=Math.max(m.start,d.start),p=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=z,M=p;y<M;y+=3){let O=y,b=y+1,N=y+2;s=tc(this,g,e,n,l,u,h,O,b,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),w=Math.min(c.count,d.start+d.count);for(let m=_,g=w;m<g;m+=3){let z=m,p=m+1,y=m+2;s=tc(this,o,e,n,l,u,h,z,p,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function L_(i,e,t,n,s,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ci,a),c===null)return null;ec.copy(a),ec.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:i}}function tc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ja),i.getVertexPosition(c,Ba),i.getVertexPosition(l,Ha);let u=L_(i,e,t,n,Ja,Ba,Ha,Cd);if(u){let h=new A;gs.getBarycoord(Cd,Ja,Ba,Ha,h),s&&(u.uv=gs.getInterpolatedAttribute(s,a,c,l,h,new qe)),r&&(u.uv1=gs.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=gs.getInterpolatedAttribute(o,a,c,l,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new A,materialIndex:0};gs.getNormal(Ja,Ba,Ha,f.normal),u.face=f,u.barycoord=h}return u}var vi=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function _(w,m,g,z,p,y,M,O,b,N,v){let x=y/b,E=M/N,q=y/2,j=M/2,F=O/2,$=b+1,te=N+1,ae=0,H=0,ge=new A;for(let ve=0;ve<te;ve++){let Te=ve*E-j;for(let He=0;He<$;He++){let dt=He*x-q;ge[w]=dt*z,ge[m]=Te*p,ge[g]=F,l.push(ge.x,ge.y,ge.z),ge[w]=0,ge[m]=0,ge[g]=O>0?1:-1,u.push(ge.x,ge.y,ge.z),h.push(He/b),h.push(1-ve/N),ae+=1}}for(let ve=0;ve<N;ve++)for(let Te=0;Te<b;Te++){let He=f+Te+$*ve,dt=f+Te+$*(ve+1),zt=f+(Te+1)+$*(ve+1),ct=f+(Te+1)+$*ve;c.push(He,dt,ct),c.push(dt,zt,ct),H+=6}a.addGroup(d,H,v),d+=H,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function R_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ua={clone:$s,merge:gn},V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=I_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=R_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ao=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new A,Nd=new qe,Ed=new qe,Yt=class extends Ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Ed),t.subVectors(Ed,Nd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,Cr=1,_c=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(br,Cr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(br,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(br,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(br,Cr,e,t);a.layers=this.layers,this.add(a);let c=new Yt(br,Cr,e,t);c.layers=this.layers,this.add(c);let l=new Yt(br,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=w,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Uo=class extends Lt{constructor(e=[],t=Js,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Hi});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Jt),new _c(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},P_={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let w of e.hand.values()){let m=t.getJointPose(w,n),g=this._getHandJoint(l,w);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ro=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new A,Vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Td=new A,Gd=new ht,Wd=new ht,j_=new A,qd=new De,nc=new A,Iu=new zn,Ad=new De,Pu=new js,Vo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Iu.copy(this.boundingSphere),Iu.applyMatrix4(s),e.ray.intersectsSphere(Iu)!==!1&&(Ad.copy(s).invert(),Pu.copy(e.ray).applyMatrix4(Ad),!(this.boundingBox!==null&&Pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Gd.fromBufferAttribute(s.attributes.skinIndex,e),Wd.fromBufferAttribute(s.attributes.skinWeight,e),Td.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Wd.getComponent(r);if(o!==0){let a=Gd.getComponent(r);qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(j_.copy(Td).applyMatrix4(qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xs=class extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=sn,u=sn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ud=new De,X_=new De,Io=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:X_;Ud.multiplyMatrices(a,t[r]),Ud.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xs(t,e,e,Xn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ir),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},_s=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new De,Ld=new De,ic=[],Rd=new Vn,K_=new De,So=new et,Mo=new zn,Ks=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Rd.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Mo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Ld.multiplyMatrices(n,Nr),So.matrixWorld=Ld,So.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let c=ic[o];c.instanceId=r,c.object=this,t.push(c)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,Kc,Hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ju=new A,F_=new A,Y_=new $e,yi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ju.subVectors(n,t).cross(F_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ju),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y_.getNormalMatrix(e),s=this.coplanarPoint(ju).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new zn,Z_=new qe(.5,.5),sc=new A,Pr=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],w=r[9],m=r[10],g=r[11],z=r[12],p=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,g-_,M-z).normalize(),s[1].setComponents(l+o,d+u,g+_,M+z).normalize(),s[2].setComponents(l+a,d+h,g+w,M+p).normalize(),s[3].setComponents(l-a,d-h,g-w,M-p).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,g-m,M-y).normalize();else if(s[4].setComponents(l-c,d-f,g-m,M-y).normalize(),t===oi)s[5].setComponents(l+c,d+f,g+m,M+y).normalize();else if(t===Eo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=Z_.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jr=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new A,xc=new A,Vd=new De,zo=new js,rc=new zn,Xu=new A,Id=new A,Fs=class extends Gt{constructor(e=new lt,t=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wc.distanceTo(xc);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;Vd.copy(s).invert(),zo.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let w=d,m=_-1;w<m;w+=l){let g=u.getX(w),z=u.getX(w+1),p=oc(this,e,zo,c,g,z,w);p&&t.push(p)}if(this.isLineLoop){let w=u.getX(_-1),m=u.getX(d),g=oc(this,e,zo,c,w,m,_-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let w=d,m=_-1;w<m;w+=l){let g=oc(this,e,zo,c,w,w+1,w);g&&t.push(g)}if(this.isLineLoop){let w=oc(this,e,zo,c,_-1,d,_-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(wc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(wc,xc,Xu,Id)>n)return;Xu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xu);if(!(l<e.near||l>e.far))return{distance:l,point:Id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new A,jd=new A,Ys=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pd.fromBufferAttribute(t,s),jd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(jd);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ys=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new De,Hu=new js,ac=new zn,cc=new A,Oi=class extends Gt{constructor(e=new lt,t=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Xd.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,w=d;_<w;_++){let m=l.getX(_);cc.fromBufferAttribute(h,m),Kd(cc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,w=d;_<w;_++)cc.fromBufferAttribute(h,_),Kd(cc,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kd(i,e,t,n,s,r,o){let a=Hu.distanceSqToPoint(i);if(a<t){let c=new A;Hu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var jo=class extends Lt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xo=class extends Lt{constructor(e,t,n=ws,s,r,o,a=sn,c=sn,l,u=Wr,h=1){if(u!==Wr&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ko=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class i extends lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,_=n*2+r,w=s+1,m=new A,g=new A;for(let z=0;z<=_;z++){let p=0,y=0,M=0,O=0;if(z<=n){let v=z/n,x=v*Math.PI/2;y=-u-e*Math.cos(x),M=e*Math.sin(x),O=-e*Math.cos(x),p=v*h}else if(z<=n+r){let v=(z-n)/r;y=-u+v*t,M=e,O=0,p=h+v*f}else{let v=(z-n-r)/n,x=v*Math.PI/2;y=u+e*Math.sin(x),M=e*Math.cos(x),O=e*Math.sin(x),p=h+f+v*h}let b=Math.max(0,Math.min(1,p/d)),N=0;z===0?N=.5/s:z===_&&(N=-.5/s);for(let v=0;v<=s;v++){let x=v/s,E=x*Math.PI*2,q=Math.sin(E),j=Math.cos(E);g.x=-M*j,g.y=y,g.z=M*q,a.push(g.x,g.y,g.z),m.set(-M*j,O,M*q),m.normalize(),c.push(m.x,m.y,m.z),l.push(x+N,b)}if(z>0){let v=(z-1)*w;for(let x=0;x<s;x++){let E=v+x,q=v+x+1,j=z*w+x,F=z*w+x+1;o.push(E,q,j),o.push(q,F,j)}}}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Xr=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],_=0,w=[],m=n/2,g=0;z(),o===!1&&(e>0&&p(!0),t>0&&p(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function z(){let y=new A,M=new A,O=0,b=(t-e)/n;for(let N=0;N<=r;N++){let v=[],x=N/r,E=x*(t-e)+e;for(let q=0;q<=s;q++){let j=q/s,F=j*c+a,$=Math.sin(F),te=Math.cos(F);M.x=E*$,M.y=-x*n+m,M.z=E*te,h.push(M.x,M.y,M.z),y.set($,b,te).normalize(),f.push(y.x,y.y,y.z),d.push(j,1-x),v.push(_++)}w.push(v)}for(let N=0;N<s;N++)for(let v=0;v<r;v++){let x=w[v][N],E=w[v+1][N],q=w[v+1][N+1],j=w[v][N+1];(e>0||v!==0)&&(u.push(x,E,j),O+=3),(t>0||v!==r-1)&&(u.push(E,q,j),O+=3)}l.addGroup(g,O,0),g+=O}function p(y){let M=_,O=new qe,b=new A,N=0,v=y===!0?e:t,x=y===!0?1:-1;for(let q=1;q<=s;q++)h.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),_++;let E=_;for(let q=0;q<=s;q++){let F=q/s*c+a,$=Math.cos(F),te=Math.sin(F);b.x=v*te,b.y=m*x,b.z=v*$,h.push(b.x,b.y,b.z),f.push(0,x,0),O.x=$*.5+.5,O.y=te*.5*x+.5,d.push(O.x,O.y),_++}for(let q=0;q<s;q++){let j=M+q,F=E+q;y===!0?u.push(F,F+1,j):u.push(F+1,F,j),N+=3}l.addGroup(g,N,y===!0?1:2),g+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class i extends Xr{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vc=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(z){let p=new A,y=new A,M=new A;for(let O=0;O<t.length;O+=3)d(t[O+0],p),d(t[O+1],y),d(t[O+2],M),c(p,y,M,z)}function c(z,p,y,M){let O=M+1,b=[];for(let N=0;N<=O;N++){b[N]=[];let v=z.clone().lerp(y,N/O),x=p.clone().lerp(y,N/O),E=O-N;for(let q=0;q<=E;q++)q===0&&N===O?b[N][q]=v:b[N][q]=v.clone().lerp(x,q/E)}for(let N=0;N<O;N++)for(let v=0;v<2*(O-N)-1;v++){let x=Math.floor(v/2);v%2===0?(f(b[N][x+1]),f(b[N+1][x]),f(b[N][x])):(f(b[N][x+1]),f(b[N+1][x+1]),f(b[N+1][x]))}}function l(z){let p=new A;for(let y=0;y<r.length;y+=3)p.x=r[y+0],p.y=r[y+1],p.z=r[y+2],p.normalize().multiplyScalar(z),r[y+0]=p.x,r[y+1]=p.y,r[y+2]=p.z}function u(){let z=new A;for(let p=0;p<r.length;p+=3){z.x=r[p+0],z.y=r[p+1],z.z=r[p+2];let y=m(z)/2/Math.PI+.5,M=g(z)/Math.PI+.5;o.push(y,1-M)}_(),h()}function h(){for(let z=0;z<o.length;z+=6){let p=o[z+0],y=o[z+2],M=o[z+4],O=Math.max(p,y,M),b=Math.min(p,y,M);O>.9&&b<.1&&(p<.2&&(o[z+0]+=1),y<.2&&(o[z+2]+=1),M<.2&&(o[z+4]+=1))}}function f(z){r.push(z.x,z.y,z.z)}function d(z,p){let y=z*3;p.x=e[y+0],p.y=e[y+1],p.z=e[y+2]}function _(){let z=new A,p=new A,y=new A,M=new A,O=new qe,b=new qe,N=new qe;for(let v=0,x=0;v<r.length;v+=9,x+=6){z.set(r[v+0],r[v+1],r[v+2]),p.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),O.set(o[x+0],o[x+1]),b.set(o[x+2],o[x+3]),N.set(o[x+4],o[x+5]),M.copy(z).add(p).add(y).divideScalar(3);let E=m(M);w(O,x+0,z,E),w(b,x+2,p,E),w(N,x+4,y,E)}}function w(z,p,y,M){M<0&&z.x===1&&(o[p]=z.x-1),y.x===0&&y.z===0&&(o[p]=M/2/Math.PI+.5)}function m(z){return Math.atan2(z.z,-z.x)}function g(z){return Math.atan2(-z.y,Math.sqrt(z.x*z.x+z.z*z.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Yo=class i extends vc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var dn=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],_=[],w=[],m=[];for(let g=0;g<u;g++){let z=g*f-o;for(let p=0;p<l;p++){let y=p*h-r;_.push(y,-z,0),w.push(0,0,1),m.push(p/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let z=0;z<a;z++){let p=z+l*g,y=z+l*(g+1),M=z+1+l*(g+1),O=z+1+l*g;d.push(p,y,O),d.push(y,M,O)}this.setIndex(d),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(w,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zo=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new A,f=new A,d=[],_=[],w=[],m=[];for(let g=0;g<=n;g++){let z=[],p=g/n,y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let O=M/t;h.x=-e*Math.cos(s+O*r)*Math.sin(o+p*a),h.y=e*Math.cos(o+p*a),h.z=e*Math.sin(s+O*r)*Math.sin(o+p*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),w.push(f.x,f.y,f.z),m.push(O+y,1-p),z.push(l++)}u.push(z)}for(let g=0;g<n;g++)for(let z=0;z<t;z++){let p=u[g][z+1],y=u[g][z],M=u[g+1][z],O=u[g+1][z+1];(g!==0||o>0)&&d.push(p,y,O),(g!==n-1||c<Math.PI)&&d.push(y,M,O)}this.setIndex(d),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(w,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Et=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oc=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Q_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function D_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Rp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Du:r=e,a=2*t-n;break;case Ju:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Du:o=e,c=2*n-t;break;case Ju:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),w=_*_,m=w*_,g=-f*m+2*f*w-f*_,z=(1+f)*m+(-1.5-2*f)*w+(-.5+f)*_+1,p=(-1-d)*m+(1.5+d)*w+.5*_,y=d*m-d*w;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+z*o[l+M]+p*o[c+M]+y*o[h+M];return r}},zc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},kc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lc(t,this.TimeBufferType),this.values=lc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lc(e.times,Array),values:lc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Q_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let w=t[h+_];if(w!==t[f+_]||w!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Is;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Vs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="color";var Si=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Si.prototype.ValueTypeName="number";var bc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends bn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Vs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="vector";var Do=class{constructor(e="",t=-1,n=[],s=Mp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(B_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=D_(c);c=Fd(c,1,u),l=Fd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Si(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,_,w){if(d.length!==0){let m=[],g=[];Rp(d,m,g,_),m.length!==0&&w.push(new h(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let w=0;w<f[_].morphTargets.length;w++)d[f[_].morphTargets[w]]=-1;for(let w in d){let m=[],g=[];for(let z=0;z!==f[_].morphTargets.length;++z){let p=f[_];m.push(p.time),g.push(p.morphTarget===w?1:0)}s.push(new Si(".morphTargetInfluence["+w+"]",m,g))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(zi,d+".position",f,"pos",s),n(Mi,d+".quaternion",f,"rot",s),n(zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function J_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Qo;case"quaternion":return Mi;case"bool":case"boolean":return Di;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function B_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=J_(i.type);if(i.times===void 0){let t=[],n=[];Rp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Cc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vp=new Cc,ki=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},$u=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ki[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,w=0,m=new ReadableStream({start(g){z();function z(){h.read().then(({done:p,value:y})=>{if(p)g.close();else{w+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:_,loaded:w,total:d});for(let O=0,b=u.length;O<b;O++){let N=u[O];N.onProgress&&N.onProgress(M)}g.enqueue(y),z()}},p=>{g.error(p)})}}});return new Response(m)}else throw new $u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{xi.add(`file:${e}`,l);let u=Ki[e];delete Ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Ki[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,Nc=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Er.get(o);h===void 0&&(h=[],Er.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=qr("img");function c(){u(),t&&t(this);let h=Er.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),xi.remove(`image:${e}`);let f=Er.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Jo=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new Nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zs=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bo=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ku=new De,Yd=new A,Zd=new A,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eh=class extends Ho{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qs=class extends Zs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qd=new De,ko=new A,Fu=new A,th=class extends Ho{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(ko),Fu.copy(n.position),Fu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fu),n.updateMatrixWorld(),s.makeTranslation(-ko.x,-ko.y,-ko.z),Qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd,n.coordinateSystem,n.reversedDepth)}},$o=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pn=class extends Ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends Ho{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yu=new WeakMap,ea=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Yu.has(o)===!0)s&&s(Yu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yu.set(c,l),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ec=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sh="\\[\\]\\.:\\/",H_=new RegExp("["+Sh+"]","g"),Mh="[^"+Sh+"]",$_="[^"+Sh.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Mh),ty=/(WCOD+)?/.source.replace("WCOD",$_),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],ih=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(H_,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ih;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y0=new Float32Array(1);function zh(i,e,t,n){let s=oy(n);switch(t){case fh:return i*e;case Kc:return i*e/s.components*s.byteLength;case Fc:return i*e/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case Yc:return i*e*2/s.components*s.byteLength;case dh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Zc:return i*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Bc:return Math.max(i,16)*Math.max(e,8)/4;case Qc:case Jc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gl:case ml:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function oy(i){switch(i){case li:case ch:return{byteLength:1,components:1};case Zr:case lh:case Cn:return{byteLength:2,components:1};case jc:case Xc:return{byteLength:2,components:4};case ws:case Pc:case Hn:return{byteLength:4,components:1};case uh:case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cy(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],w=h[d];w.start<=_.start+_.count+1?_.count=Math.max(_.count,w.start+w.count-_.start):(++f,h[f]=w)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let w=h[d];i.bufferSubData(l,w.start*u.BYTES_PER_ELEMENT,u,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uy=`#ifdef USE_ALPHAHASH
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
#endif`,hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gy=`#ifdef USE_AOMAP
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
#endif`,my=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oy=`#ifdef USE_IRIDESCENCE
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
#endif`,Sy=`#ifdef USE_BUMPMAP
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
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gy=`#define PI 3.141592653589793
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
} // validated`,Wy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Py=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jy=`#ifdef USE_GRADIENTMAP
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
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ew=`uniform bool receiveShadow;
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
#endif`,tw=`#ifdef USE_ENVMAP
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
#endif`,nw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ow=`PhysicalMaterial material;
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
#endif`,aw=`struct PhysicalMaterial {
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
}`,cw=`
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
#endif`,lw=`#if defined( RE_IndirectDiffuse )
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
#endif`,uw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_w=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yw=`#if defined( USE_POINTS_UV )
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
#endif`,ww=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ow=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mw=`#ifdef USE_MORPHTARGETS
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
#endif`,zw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ew=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tw=`#ifdef USE_NORMALMAP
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
#endif`,Gw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ww=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Aw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zw=`float getShadowMask() {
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
}`,Qw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dw=`#ifdef USE_SKINNING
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
#endif`,Jw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bw=`#ifdef USE_SKINNING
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
#endif`,Hw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$w=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,_x=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,zx=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ly,alphahash_pars_fragment:uy,alphamap_fragment:hy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:gy,aomap_pars_fragment:my,batching_pars_vertex:_y,batching_vertex:yy,begin_vertex:wy,beginnormal_vertex:xy,bsdfs:vy,iridescence_fragment:Oy,bumpmap_pars_fragment:Sy,clipping_planes_fragment:My,clipping_planes_pars_fragment:zy,clipping_planes_pars_vertex:ky,clipping_planes_vertex:by,color_fragment:Cy,color_pars_fragment:Ny,color_pars_vertex:Ey,color_vertex:Ty,common:Gy,cube_uv_reflection_fragment:Wy,defaultnormal_vertex:qy,displacementmap_pars_vertex:Ay,displacementmap_vertex:Uy,emissivemap_fragment:Ly,emissivemap_pars_fragment:Ry,colorspace_fragment:Vy,colorspace_pars_fragment:Iy,envmap_fragment:Py,envmap_common_pars_fragment:jy,envmap_pars_fragment:Xy,envmap_pars_vertex:Ky,envmap_physical_pars_fragment:tw,envmap_vertex:Fy,fog_vertex:Yy,fog_pars_vertex:Zy,fog_fragment:Qy,fog_pars_fragment:Dy,gradientmap_pars_fragment:Jy,lightmap_pars_fragment:By,lights_lambert_fragment:Hy,lights_lambert_pars_fragment:$y,lights_pars_begin:ew,lights_toon_fragment:nw,lights_toon_pars_fragment:iw,lights_phong_fragment:sw,lights_phong_pars_fragment:rw,lights_physical_fragment:ow,lights_physical_pars_fragment:aw,lights_fragment_begin:cw,lights_fragment_maps:lw,lights_fragment_end:uw,logdepthbuf_fragment:hw,logdepthbuf_pars_fragment:fw,logdepthbuf_pars_vertex:dw,logdepthbuf_vertex:pw,map_fragment:gw,map_pars_fragment:mw,map_particle_fragment:_w,map_particle_pars_fragment:yw,metalnessmap_fragment:ww,metalnessmap_pars_fragment:xw,morphinstance_vertex:vw,morphcolor_vertex:Ow,morphnormal_vertex:Sw,morphtarget_pars_vertex:Mw,morphtarget_vertex:zw,normal_fragment_begin:kw,normal_fragment_maps:bw,normal_pars_fragment:Cw,normal_pars_vertex:Nw,normal_vertex:Ew,normalmap_pars_fragment:Tw,clearcoat_normal_fragment_begin:Gw,clearcoat_normal_fragment_maps:Ww,clearcoat_pars_fragment:qw,iridescence_pars_fragment:Aw,opaque_fragment:Uw,packing:Lw,premultiplied_alpha_fragment:Rw,project_vertex:Vw,dithering_fragment:Iw,dithering_pars_fragment:Pw,roughnessmap_fragment:jw,roughnessmap_pars_fragment:Xw,shadowmap_pars_fragment:Kw,shadowmap_pars_vertex:Fw,shadowmap_vertex:Yw,shadowmask_pars_fragment:Zw,skinbase_vertex:Qw,skinning_pars_vertex:Dw,skinning_vertex:Jw,skinnormal_vertex:Bw,specularmap_fragment:Hw,specularmap_pars_fragment:$w,tonemapping_fragment:ex,tonemapping_pars_fragment:tx,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:ax,background_vert:cx,background_frag:lx,backgroundCube_vert:ux,backgroundCube_frag:hx,cube_vert:fx,cube_frag:dx,depth_vert:px,depth_frag:gx,distanceRGBA_vert:mx,distanceRGBA_frag:_x,equirect_vert:yx,equirect_frag:wx,linedashed_vert:xx,linedashed_frag:vx,meshbasic_vert:Ox,meshbasic_frag:Sx,meshlambert_vert:Mx,meshlambert_frag:zx,meshmatcap_vert:kx,meshmatcap_frag:bx,meshnormal_vert:Cx,meshnormal_frag:Nx,meshphong_vert:Ex,meshphong_frag:Tx,meshphysical_vert:Gx,meshphysical_frag:Wx,meshtoon_vert:qx,meshtoon_frag:Ax,points_vert:Ux,points_frag:Lx,shadow_vert:Rx,shadow_frag:Vx,sprite_vert:Ix,sprite_frag:Px},_e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ci={basic:{uniforms:gn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:gn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:gn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:gn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:gn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:gn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:gn([_e.points,_e.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:gn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:gn([_e.common,_e.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:gn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:gn([_e.sprite,_e.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:gn([_e.common,_e.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:gn([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ci.physical={uniforms:gn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ol={r:0,b:0,g:0},er=new In,jx=new De;function Xx(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function _(p){let y=p.isScene===!0?p.background:null;return y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y}function w(p){let y=!1,M=_(p);M===null?g(a,c):M&&M.isColor&&(g(M,1),y=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(p,y){let M=_(y);M&&(M.isCubeTexture||M.mapping===sa)?(u===void 0&&(u=new et(new vi(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:$s(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,b,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),er.copy(y.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(er)),u.material.toneMapped=at.getTransfer(M.colorSpace)!==gt,(h!==M||f!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new et(new dn(2,2),new Vt({name:"BackgroundMaterial",uniforms:$s(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,y){p.getRGB(Ol,Oh(i)),n.buffers.color.setClear(Ol.r,Ol.g,Ol.b,y,o)}function z(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,y=1){a.set(p),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:w,addToRenderList:m,dispose:z}}function Kx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,E,q,j,F){let $=!1,te=h(j,q,E);r!==te&&(r=te,l(r.object)),$=d(x,j,q,F),$&&_(x,j,q,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(x,E,q,j),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,E,q){let j=q.wireframe===!0,F=n[x.id];F===void 0&&(F={},n[x.id]=F);let $=F[E.id];$===void 0&&($={},F[E.id]=$);let te=$[j];return te===void 0&&(te=f(c()),$[j]=te),te}function f(x){let E=[],q=[],j=[];for(let F=0;F<t;F++)E[F]=0,q[F]=0,j[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:q,attributeDivisors:j,object:x,attributes:{},index:null}}function d(x,E,q,j){let F=r.attributes,$=E.attributes,te=0,ae=q.getAttributes();for(let H in ae)if(ae[H].location>=0){let ve=F[H],Te=$[H];if(Te===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(Te=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(Te=x.instanceColor)),ve===void 0||ve.attribute!==Te||Te&&ve.data!==Te.data)return!0;te++}return r.attributesNum!==te||r.index!==j}function _(x,E,q,j){let F={},$=E.attributes,te=0,ae=q.getAttributes();for(let H in ae)if(ae[H].location>=0){let ve=$[H];ve===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor));let Te={};Te.attribute=ve,ve&&ve.data&&(Te.data=ve.data),F[H]=Te,te++}r.attributes=F,r.attributesNum=te,r.index=j}function w(){let x=r.newAttributes;for(let E=0,q=x.length;E<q;E++)x[E]=0}function m(x){g(x,0)}function g(x,E){let q=r.newAttributes,j=r.enabledAttributes,F=r.attributeDivisors;q[x]=1,j[x]===0&&(i.enableVertexAttribArray(x),j[x]=1),F[x]!==E&&(i.vertexAttribDivisor(x,E),F[x]=E)}function z(){let x=r.newAttributes,E=r.enabledAttributes;for(let q=0,j=E.length;q<j;q++)E[q]!==x[q]&&(i.disableVertexAttribArray(q),E[q]=0)}function p(x,E,q,j,F,$,te){te===!0?i.vertexAttribIPointer(x,E,q,F,$):i.vertexAttribPointer(x,E,q,j,F,$)}function y(x,E,q,j){w();let F=j.attributes,$=q.getAttributes(),te=E.defaultAttributeValues;for(let ae in $){let H=$[ae];if(H.location>=0){let ge=F[ae];if(ge===void 0&&(ae==="instanceMatrix"&&x.instanceMatrix&&(ge=x.instanceMatrix),ae==="instanceColor"&&x.instanceColor&&(ge=x.instanceColor)),ge!==void 0){let ve=ge.normalized,Te=ge.itemSize,He=e.get(ge);if(He===void 0)continue;let dt=He.buffer,zt=He.type,ct=He.bytesPerElement,re=zt===i.INT||zt===i.UNSIGNED_INT||ge.gpuType===Pc;if(ge.isInterleavedBufferAttribute){let ce=ge.data,ze=ce.stride,Xe=ge.offset;if(ce.isInstancedInterleavedBuffer){for(let we=0;we<H.locationSize;we++)g(H.location+we,ce.meshPerAttribute);x.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<H.locationSize;we++)m(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let we=0;we<H.locationSize;we++)p(H.location+we,Te/H.locationSize,zt,ve,ze*ct,(Xe+Te/H.locationSize*we)*ct,re)}else{if(ge.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce,ge.meshPerAttribute);x.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce,Te/H.locationSize,zt,ve,Te*ct,Te/H.locationSize*ce*ct,re)}}else if(te!==void 0){let ve=te[ae];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(H.location,ve);break;case 3:i.vertexAttrib3fv(H.location,ve);break;case 4:i.vertexAttrib4fv(H.location,ve);break;default:i.vertexAttrib1fv(H.location,ve)}}}}z()}function M(){N();for(let x in n){let E=n[x];for(let q in E){let j=E[q];for(let F in j)u(j[F].object),delete j[F];delete E[q]}delete n[x]}}function O(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let q in E){let j=E[q];for(let F in j)u(j[F].object),delete j[F];delete E[q]}delete n[x.id]}function b(x){for(let E in n){let q=n[E];if(q[x.id]===void 0)continue;let j=q[x.id];for(let F in j)u(j[F].object),delete j[F];delete q[x.id]}}function N(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:O,releaseStatesOfProgram:b,initAttributes:w,enableAttribute:m,disableUnusedAttributes:z}}function Fx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let w=0;w<h;w++)_+=u[w]*f[w];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Xn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let N=b===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==li&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Hn&&!N)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),z=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:z,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:M,maxSamples:O}}function Zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yi,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,w=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let z=r?0:n,p=z*4,y=g.clippingState||null;c.value=y,y=u(_,f,p,d);for(let M=0;M!==p;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=z}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let w=h!==null?h.length:0,m=null;if(w!==0){if(m=c.value,_!==!0||m===null){let g=d+w*4,z=f.matrixWorldInverse;a.getNormalMatrix(z),(m===null||m.length<g)&&(m=new Float32Array(g));for(let p=0,y=d;p!==w;++p,y+=4)o.copy(h[p]).applyMatrix4(z,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}function Qx(i){let e=new WeakMap;function t(o,a){return a===Fr?o.mapping=Js:a===Vc&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fr||a===Vc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Hr=4,Ip=[.125,.215,.35,.446,.526,.582],ir=20,kh=new Pn,Pp=new We,bh=null,Ch=0,Nh=0,Eh=!1,nr=(1+Math.sqrt(5))/2,Br=1/nr,jp=[new A(-nr,Br,0),new A(nr,Br,0),new A(-Br,0,nr),new A(Br,0,nr),new A(0,nr,-Br),new A(0,nr,Br),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Dx=new A,eo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r;bh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Ch,Nh),this._renderer.xr.enabled=Eh,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Cn,format:Xn,colorSpace:rn,depthBuffer:!1},s=Xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,kh)}_sceneToCubeUV(e,t,n,s,r){let c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Pp),h.toneMapping=$i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let w=new Rt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new et(new vi,w),g=!1,z=e.background;z?z.isColor&&(w.color.copy(z),e.background=null,g=!0):(w.color.copy(Pp),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(c.up.set(0,l[p],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[p],r.y,r.z)):y===1?(c.up.set(0,0,l[p]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[p],r.z)):(c.up.set(0,l[p],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[p]));let M=this._cubeSize;Sl(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=z}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Sl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,kh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jp[(s-r-1)%jp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ir-1),w=r/_,m=isFinite(r)?1+Math.floor(u*w):ir;m>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);let g=[],z=0;for(let b=0;b<ir;++b){let N=b/w,v=Math.exp(-N*N/2);g.push(v),b===0?z+=v:b<m&&(z+=2*v)}for(let b=0;b<g.length;b++)g[b]=g[b]/z;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:p}=this;f.dTheta.value=_,f.mipInt.value=p-n;let y=this._sizeLods[s],M=3*y*(s>p-Hr?s-p+Hr:0),O=4*(this._cubeSize-y);Sl(t,M,O,3*y,2*y),c.setRenderTarget(t),c.render(h,kh)}};function Jx(i){let e=[],t=[],n=[],s=i,r=i-Hr+1+Ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Hr?c=Ip[o-i+Hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,w=3,m=2,g=1,z=new Float32Array(w*_*d),p=new Float32Array(m*_*d),y=new Float32Array(g*_*d);for(let O=0;O<d;O++){let b=O%3*2/3-1,N=O>2?0:-1,v=[b,N,0,b+2/3,N,0,b+2/3,N+1,0,b,N,0,b+2/3,N+1,0,b,N+1,0];z.set(v,w*_*O),p.set(f,m*_*O);let x=[O,O,O,O,O,O];y.set(x,g*_*O)}let M=new lt;M.setAttribute("position",new St(z,w)),M.setAttribute("uv",new St(p,m)),M.setAttribute("faceIndex",new St(y,g)),e.push(M),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xp(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bx(i,e,t){let n=new Float32Array(ir),s=new A(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Kp(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Fp(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function Hx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fr||c===Vc,u=c===Js||c===Bs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new eo(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new eo(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ev(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,_=h.attributes.position,w=0;if(d!==null){let z=d.array;w=d.version;for(let p=0,y=z.length;p<y;p+=3){let M=z[p+0],O=z[p+1],b=z[p+2];f.push(M,O,O,b,b,M)}}else if(_!==void 0){let z=_.array;w=_.version;for(let p=0,y=z.length/3-1;p<y;p+=3){let M=p+0,O=p+1,b=p+2;f.push(M,O,O,b,b,M)}}else return;let m=new(vh(f)?qo:Wo)(f,1);m.version=w;let g=r.get(h);g&&e.remove(g),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function tv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let g=0;g<_;g++)m+=d[g];t.update(m,n,1)}function h(f,d,_,w){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],w[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,w,0,_);let g=0;for(let z=0;z<_;z++)g+=d[z]*w[z];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iv(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],z=a.morphAttributes.color||[],p=0;d===!0&&(p=1),_===!0&&(p=2),w===!0&&(p=3);let y=a.attributes.position.count*p,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let O=new Float32Array(y*M*4*h),b=new To(O,y,M,h);b.type=Hn,b.needsUpdate=!0;let N=p*4;for(let x=0;x<h;x++){let E=m[x],q=g[x],j=z[x],F=y*M*4*x;for(let $=0;$<E.count;$++){let te=$*N;d===!0&&(s.fromBufferAttribute(E,$),O[F+te+0]=s.x,O[F+te+1]=s.y,O[F+te+2]=s.z,O[F+te+3]=0),_===!0&&(s.fromBufferAttribute(q,$),O[F+te+4]=s.x,O[F+te+5]=s.y,O[F+te+6]=s.z,O[F+te+7]=0),w===!0&&(s.fromBufferAttribute(j,$),O[F+te+8]=s.x,O[F+te+9]=s.y,O[F+te+10]=s.z,O[F+te+11]=j.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new qe(y,M)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let w=0;w<l.length;w++)d+=l[w];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function sv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ug=new Lt,Yp=new Xo(1,1),hg=new To,fg=new mc,dg=new Uo,Zp=[],Qp=[],Dp=new Float32Array(16),Jp=new Float32Array(9),Bp=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),Ht(t,n)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),Ht(t,n)}}function hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;Dp.set(n),i.uniformMatrix4fv(this.addr,!1,Dp),Ht(t,n)}}function fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yp.compareFunction=_h,r=Yp):r=ug,t.setTexture2D(e||r,s)}function vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fg,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dg,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hg,s)}function Mv(i){switch(i){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return uv;case 35676:return hv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return gv;case 5125:return mv;case 36294:return _v;case 36295:return yv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Sv}}function zv(i,e){i.uniform1fv(this.addr,e)}function kv(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function bv(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function Cv(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function Nv(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ev(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tv(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gv(i,e){i.uniform1iv(this.addr,e)}function Wv(i,e){i.uniform2iv(this.addr,e)}function qv(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Uv(i,e){i.uniform1uiv(this.addr,e)}function Lv(i,e){i.uniform2uiv(this.addr,e)}function Rv(i,e){i.uniform3uiv(this.addr,e)}function Vv(i,e){i.uniform4uiv(this.addr,e)}function Iv(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ug,r[o])}function Pv(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fg,r[o])}function jv(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dg,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hg,r[o])}function Kv(i){switch(i){case 5126:return zv;case 35664:return kv;case 35665:return bv;case 35666:return Cv;case 35674:return Nv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Av;case 5125:return Uv;case 36294:return Lv;case 36295:return Rv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Xv}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Hp(i,e){i.seq.push(e),i.map[e.id]=e}function Fv(i,e,t){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hp(t,l===void 0?new Gh(a,i,e):new Wh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new qh(a),Hp(t,h)),t=h}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Fv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $p(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yv=37297,Zv=0;function Qv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var eg=new $e;function Dv(i){at._getMatrix(eg,at.workingColorSpace,i);let e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case No:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qv(i.getShaderSource(e),a)}else return r}function Jv(i,e){let t=Dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bv(i,e){let t;switch(e){case _p:t="Linear";break;case yp:t="Reinhard";break;case wp:t="Cineon";break;case Rc:t="ACESFilmic";break;case vp:t="AgX";break;case Op:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new A;function Hv(){at.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function eO(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tO(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ha(i){return i!==""}function ng(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ig(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nO=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(nO,sO)}var iO=new Map;function sO(i,e){let t=tt[e];if(t===void 0){let n=iO.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var rO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(i){return i.replace(rO,oO)}function oO(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function aO(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ta?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===na?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function cO(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Bs:e="ENVMAP_TYPE_CUBE";break;case sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lO(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function uO(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function hO(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fO(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=aO(t),l=cO(t),u=lO(t),h=uO(t),f=hO(t),d=$v(t),_=eO(r),w=s.createProgram(),m,g,z=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(m=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?tt.tonemapping_pars_fragment:"",t.toneMapping!==$i?Bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Jv("linearToOutputTexel",t.outputColorSpace),Hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),o=Ah(o),o=ng(o,t),o=ig(o,t),a=Ah(a),a=ng(a,t),a=ig(a,t),o=sg(o),a=sg(a),t.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=z+m+o,y=z+g+a,M=$p(s,s.VERTEX_SHADER,p),O=$p(s,s.FRAGMENT_SHADER,y);s.attachShader(w,M),s.attachShader(w,O),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function b(E){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(w)||"",j=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(O)||"",$=q.trim(),te=j.trim(),ae=F.trim(),H=!0,ge=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,M,O);else{let ve=tg(s,M,"vertex"),Te=tg(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+$+`
`+ve+`
`+Te)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(te===""||ae==="")&&(ge=!1);ge&&(E.diagnostics={runnable:H,programLog:$,vertexShader:{log:te,prefix:m},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(M),s.deleteShader(O),N=new $r(s,w),v=tO(s,w)}let N;this.getUniforms=function(){return N===void 0&&b(this),N};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(w,Yv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=M,this.fragmentShader=O,this}var dO=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=dO++,this.code=e,this.usedTimes=0}};function pO(i,e,t,n,s,r,o){let a=new Go,c=new Uh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,x,E,q,j){let F=q.fog,$=j.geometry,te=v.isMeshStandardMaterial?q.environment:null,ae=(v.isMeshStandardMaterial?t:e).get(v.envMap||te),H=ae&&ae.mapping===sa?ae.image.height:null,ge=_[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Te=ve!==void 0?ve.length:0,He=0;$.morphAttributes.position!==void 0&&(He=1),$.morphAttributes.normal!==void 0&&(He=2),$.morphAttributes.color!==void 0&&(He=3);let dt,zt,ct,re;if(ge){let xe=Ci[ge];dt=xe.vertexShader,zt=xe.fragmentShader}else dt=v.vertexShader,zt=v.fragmentShader,c.update(v),ct=c.getVertexShaderID(v),re=c.getFragmentShaderID(v);let ce=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Xe=j.isInstancedMesh===!0,we=j.isBatchedMesh===!0,Ve=!!v.map,kt=!!v.matcap,W=!!ae,vt=!!v.aoMap,Fe=!!v.lightMap,Ie=!!v.bumpMap,Ce=!!v.normalMap,Ot=!!v.displacementMap,Ne=!!v.emissiveMap,Je=!!v.metalnessMap,It=!!v.roughnessMap,bt=v.anisotropy>0,T=v.clearcoat>0,S=v.dispersion>0,K=v.iridescence>0,ne=v.sheen>0,ue=v.transmission>0,ee=bt&&!!v.anisotropyMap,Ge=T&&!!v.clearcoatMap,pe=T&&!!v.clearcoatNormalMap,ke=T&&!!v.clearcoatRoughnessMap,be=K&&!!v.iridescenceMap,G=K&&!!v.iridescenceThicknessMap,U=ne&&!!v.sheenColorMap,oe=ne&&!!v.sheenRoughnessMap,Q=!!v.specularMap,Y=!!v.specularColorMap,le=!!v.specularIntensityMap,C=ue&&!!v.transmissionMap,J=ue&&!!v.thicknessMap,X=!!v.gradientMap,se=!!v.alphaMap,V=v.alphaTest>0,I=!!v.alphaHash,ie=!!v.extensions,de=$i;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(de=i.toneMapping);let Oe={shaderID:ge,shaderType:v.type,shaderName:v.name,vertexShader:dt,fragmentShader:zt,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:we,batchingColor:we&&j._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&j.instanceColor!==null,instancingMorph:Xe&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:rn,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:kt,envMap:W,envMapMode:W&&ae.mapping,envMapCubeUVHeight:H,aoMap:vt,lightMap:Fe,bumpMap:Ie,normalMap:Ce,displacementMap:f&&Ot,emissiveMap:Ne,normalMapObjectSpace:Ce&&v.normalMapType===bp,normalMapTangentSpace:Ce&&v.normalMapType===mh,metalnessMap:Je,roughnessMap:It,anisotropy:bt,anisotropyMap:ee,clearcoat:T,clearcoatMap:Ge,clearcoatNormalMap:pe,clearcoatRoughnessMap:ke,dispersion:S,iridescence:K,iridescenceMap:be,iridescenceThicknessMap:G,sheen:ne,sheenColorMap:U,sheenRoughnessMap:oe,specularMap:Q,specularColorMap:Y,specularIntensityMap:le,transmission:ue,transmissionMap:C,thicknessMap:J,gradientMap:X,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:V,alphaHash:I,combine:v.combine,mapUv:Ve&&w(v.map.channel),aoMapUv:vt&&w(v.aoMap.channel),lightMapUv:Fe&&w(v.lightMap.channel),bumpMapUv:Ie&&w(v.bumpMap.channel),normalMapUv:Ce&&w(v.normalMap.channel),displacementMapUv:Ot&&w(v.displacementMap.channel),emissiveMapUv:Ne&&w(v.emissiveMap.channel),metalnessMapUv:Je&&w(v.metalnessMap.channel),roughnessMapUv:It&&w(v.roughnessMap.channel),anisotropyMapUv:ee&&w(v.anisotropyMap.channel),clearcoatMapUv:Ge&&w(v.clearcoatMap.channel),clearcoatNormalMapUv:pe&&w(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&w(v.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&w(v.iridescenceMap.channel),iridescenceThicknessMapUv:G&&w(v.iridescenceThicknessMap.channel),sheenColorMapUv:U&&w(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&w(v.sheenRoughnessMap.channel),specularMapUv:Q&&w(v.specularMap.channel),specularColorMapUv:Y&&w(v.specularColorMap.channel),specularIntensityMapUv:le&&w(v.specularIntensityMap.channel),transmissionMapUv:C&&w(v.transmissionMap.channel),thicknessMapUv:J&&w(v.thicknessMap.channel),alphaMapUv:se&&w(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ce||bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!$.attributes.uv&&(Ve||se),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ze,skinning:j.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:He,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===gt,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pn,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function g(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)x.push(E),x.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(z(x,v),p(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function z(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function p(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let x=_[v.type],E;if(x){let q=Ci[x];E=ua.clone(q.uniforms)}else E=v.uniforms;return E}function M(v,x){let E;for(let q=0,j=u.length;q<j;q++){let F=u[q];if(F.cacheKey===x){E=F,++E.usedTimes;break}}return E===void 0&&(E=new fO(i,x,v,r),u.push(E)),E}function O(v){if(--v.usedTimes===0){let x=u.indexOf(v);u[x]=u[u.length-1],u.pop(),v.destroy()}}function b(v){c.remove(v)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:O,releaseShaderCache:b,programs:u,dispose:N}}function gO(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mO(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ag(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,_,w,m){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:w,group:m},i[e]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=_,g.renderOrder=h.renderOrder,g.z=w,g.group=m),e++,g}function a(h,f,d,_,w,m){let g=o(h,f,d,_,w,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(h,f,d,_,w,m){let g=o(h,f,d,_,w,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(h,f){t.length>1&&t.sort(h||mO),n.length>1&&n.sort(f||og),s.length>1&&s.sort(f||og)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function _O(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ag,i.set(n,[o])):s>=r.length?(o=new ag,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yO(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new We};break;case"SpotLight":t={position:new A,direction:new A,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function wO(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xO=0;function vO(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OO(i){let e=new yO,t=wO(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new De,o=new De;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,w=0,m=0,g=0,z=0,p=0,y=0,M=0,O=0,b=0;l.sort(vO);for(let v=0,x=l.length;v<x;v++){let E=l[v],q=E.color,j=E.intensity,F=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=q.r*j,h+=q.g*j,f+=q.b*j;else if(E.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(E.sh.coefficients[te],j);b++}else if(E.isDirectionalLight){let te=e.get(E);if(te.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ae=E.shadow,H=t.get(E);H.shadowIntensity=ae.intensity,H.shadowBias=ae.bias,H.shadowNormalBias=ae.normalBias,H.shadowRadius=ae.radius,H.shadowMapSize=ae.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=E.shadow.matrix,z++}n.directional[d]=te,d++}else if(E.isSpotLight){let te=e.get(E);te.position.setFromMatrixPosition(E.matrixWorld),te.color.copy(q).multiplyScalar(j),te.distance=F,te.coneCos=Math.cos(E.angle),te.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),te.decay=E.decay,n.spot[w]=te;let ae=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,ae.updateMatrices(E),E.castShadow&&O++),n.spotLightMatrix[w]=ae.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=ae.intensity,H.shadowBias=ae.bias,H.shadowNormalBias=ae.normalBias,H.shadowRadius=ae.radius,H.shadowMapSize=ae.mapSize,n.spotShadow[w]=H,n.spotShadowMap[w]=$,y++}w++}else if(E.isRectAreaLight){let te=e.get(E);te.color.copy(q).multiplyScalar(j),te.halfWidth.set(E.width*.5,0,0),te.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=te,m++}else if(E.isPointLight){let te=e.get(E);if(te.color.copy(E.color).multiplyScalar(E.intensity),te.distance=E.distance,te.decay=E.decay,E.castShadow){let ae=E.shadow,H=t.get(E);H.shadowIntensity=ae.intensity,H.shadowBias=ae.bias,H.shadowNormalBias=ae.normalBias,H.shadowRadius=ae.radius,H.shadowMapSize=ae.mapSize,H.shadowCameraNear=ae.camera.near,H.shadowCameraFar=ae.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=E.shadow.matrix,p++}n.point[_]=te,_++}else if(E.isHemisphereLight){let te=e.get(E);te.skyColor.copy(E.color).multiplyScalar(j),te.groundColor.copy(E.groundColor).multiplyScalar(j),n.hemi[g]=te,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==d||N.pointLength!==_||N.spotLength!==w||N.rectAreaLength!==m||N.hemiLength!==g||N.numDirectionalShadows!==z||N.numPointShadows!==p||N.numSpotShadows!==y||N.numSpotMaps!==M||N.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=w,n.rectArea.length=m,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.pointShadow.length=p,n.pointShadowMap.length=p,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=z,n.pointShadowMatrix.length=p,n.spotLightMatrix.length=y+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=b,N.directionalLength=d,N.pointLength=_,N.spotLength=w,N.rectAreaLength=m,N.hemiLength=g,N.numDirectionalShadows=z,N.numPointShadows=p,N.numSpotShadows=y,N.numSpotMaps=M,N.numLightProbes=b,n.version=xO++)}function c(l,u){let h=0,f=0,d=0,_=0,w=0,m=u.matrixWorldInverse;for(let g=0,z=l.length;g<z;g++){let p=l[g];if(p.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(p.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(p.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(p.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(p.width*.5,0,0),y.halfHeight.set(0,p.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(p.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(m),f++}else if(p.isHemisphereLight){let y=n.hemi[w];y.direction.setFromMatrixPosition(p.matrixWorld),y.direction.transformDirection(m),w++}}}return{setup:a,setupView:c,state:n}}function cg(i){let e=new OO(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function SO(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cg(i),e.set(s,[a])):r>=o.length?(a=new cg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var MO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zO=`uniform sampler2D shadow_pass;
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
}`;function kO(i,e,t){let n=new Pr,s=new qe,r=new qe,o=new ht,a=new Oc({depthPacking:kp}),c=new Sc,l={},u=t.maxTextureSize,h={[ci]:on,[on]:ci,[pn]:pn},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:MO,fragmentShader:zO}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new lt;_.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new et(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let g=this.type;this.render=function(O,b,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||O.length===0)return;let v=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Hi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let j=g!==bi&&this.type===bi,F=g===bi&&this.type!==bi;for(let $=0,te=O.length;$<te;$++){let ae=O[$],H=ae.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ge=H.getFrameExtents();if(s.multiply(ge),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ge.x),s.x=r.x*ge.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ge.y),s.y=r.y*ge.y,H.mapSize.y=r.y)),H.map===null||j===!0||F===!0){let Te=this.type!==bi?{minFilter:sn,magFilter:sn}:{};H.map!==null&&H.map.dispose(),H.map=new tn(s.x,s.y,Te),H.map.texture.name=ae.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ve=H.getViewportCount();for(let Te=0;Te<ve;Te++){let He=H.getViewport(Te);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),q.viewport(o),H.updateMatrices(ae,Te),n=H.getFrustum(),y(b,N,H.camera,ae,this.type)}H.isPointLightShadow!==!0&&this.type===bi&&z(H,N),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(v,x,E)};function z(O,b){let N=e.update(w);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,d.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new tn(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(b,null,N,f,w,null),d.uniforms.shadow_pass.value=O.mapPass.texture,d.uniforms.resolution.value=O.mapSize,d.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(b,null,N,d,w,null)}function p(O,b,N,v){let x=null,E=N.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(E!==void 0)x=E;else if(x=N.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let q=x.uuid,j=b.uuid,F=l[q];F===void 0&&(F={},l[q]=F);let $=F[j];$===void 0&&($=x.clone(),F[j]=$,b.addEventListener("dispose",M)),x=$}if(x.visible=b.visible,x.wireframe=b.wireframe,v===bi?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:h[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let q=i.properties.get(x);q.light=N}return x}function y(O,b,N,v,x){if(O.visible===!1)return;if(O.layers.test(b.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&x===bi)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,O.matrixWorld);let j=e.update(O),F=O.material;if(Array.isArray(F)){let $=j.groups;for(let te=0,ae=$.length;te<ae;te++){let H=$[te],ge=F[H.materialIndex];if(ge&&ge.visible){let ve=p(O,ge,v,x);O.onBeforeShadow(i,O,b,N,j,ve,H),i.renderBufferDirect(N,null,j,ve,O,H),O.onAfterShadow(i,O,b,N,j,ve,H)}}}else if(F.visible){let $=p(O,F,v,x);O.onBeforeShadow(i,O,b,N,j,$,null),i.renderBufferDirect(N,null,j,$,O,null),O.onAfterShadow(i,O,b,N,j,$,null)}}let q=O.children;for(let j=0,F=q.length;j<F;j++)y(q[j],b,N,v,x)}function M(O){O.target.removeEventListener("dispose",M);for(let N in l){let v=l[N],x=O.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var bO={[Tc]:Gc,[Wc]:Uc,[qc]:Lc,[Rs]:Ac,[Gc]:Tc,[Uc]:Wc,[Lc]:qc,[Ac]:Rs};function CO(i,e){function t(){let C=!1,J=new ht,X=null,se=new ht(0,0,0,0);return{setMask:function(V){X!==V&&!C&&(i.colorMask(V,V,V,V),X=V)},setLocked:function(V){C=V},setClear:function(V,I,ie,de,Oe){Oe===!0&&(V*=de,I*=de,ie*=de),J.set(V,I,ie,de),se.equals(J)===!1&&(i.clearColor(V,I,ie,de),se.copy(J))},reset:function(){C=!1,X=null,se.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,X=null,se=null,V=null;return{setReversed:function(I){if(J!==I){let ie=e.get("EXT_clip_control");I?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),J=I;let de=V;V=null,this.setClear(de)}},getReversed:function(){return J},setTest:function(I){I?ce(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(I){X!==I&&!C&&(i.depthMask(I),X=I)},setFunc:function(I){if(J&&(I=bO[I]),se!==I){switch(I){case Tc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=I}},setLocked:function(I){C=I},setClear:function(I){V!==I&&(J&&(I=1-I),i.clearDepth(I),V=I)},reset:function(){C=!1,X=null,se=null,V=null,J=!1}}}function s(){let C=!1,J=null,X=null,se=null,V=null,I=null,ie=null,de=null,Oe=null;return{setTest:function(xe){C||(xe?ce(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(xe){J!==xe&&!C&&(i.stencilMask(xe),J=xe)},setFunc:function(xe,nt,it){(X!==xe||se!==nt||V!==it)&&(i.stencilFunc(xe,nt,it),X=xe,se=nt,V=it)},setOp:function(xe,nt,it){(I!==xe||ie!==nt||de!==it)&&(i.stencilOp(xe,nt,it),I=xe,ie=nt,de=it)},setLocked:function(xe){C=xe},setClear:function(xe){Oe!==xe&&(i.clearStencil(xe),Oe=xe)},reset:function(){C=!1,J=null,X=null,se=null,V=null,I=null,ie=null,de=null,Oe=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,w=!1,m=null,g=null,z=null,p=null,y=null,M=null,O=null,b=new We(0,0,0),N=0,v=!1,x=null,E=null,q=null,j=null,F=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ae=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(H)[1]),te=ae>=1):H.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),te=ae>=2);let ge=null,ve={},Te=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),dt=new ht().fromArray(Te),zt=new ht().fromArray(He);function ct(C,J,X,se){let V=new Uint8Array(4),I=i.createTexture();i.bindTexture(C,I),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<X;ie++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(J+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return I}let re={};re[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Rs),Ie(!1),Ce(sh),ce(i.CULL_FACE),vt(Hi);function ce(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function ze(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Xe(C,J){return h[C]!==J?(i.bindFramebuffer(C,J),h[C]=J,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function we(C,J){let X=d,se=!1;if(C){X=f.get(J),X===void 0&&(X=[],f.set(J,X));let V=C.textures;if(X.length!==V.length||X[0]!==i.COLOR_ATTACHMENT0){for(let I=0,ie=V.length;I<ie;I++)X[I]=i.COLOR_ATTACHMENT0+I;X.length=V.length,se=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,se=!0);se&&i.drawBuffers(X)}function Ve(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let kt={[ms]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};kt[ep]=i.MIN,kt[tp]=i.MAX;let W={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[fc]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,J,X,se,V,I,ie,de,Oe,xe){if(C===Hi){w===!0&&(ze(i.BLEND),w=!1);return}if(w===!1&&(ce(i.BLEND),w=!0),C!==Bd){if(C!==m||xe!==v){if((g!==ms||y!==ms)&&(i.blendEquation(i.FUNC_ADD),g=ms,y=ms),xe)switch(C){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ia:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ia:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}z=null,p=null,M=null,O=null,b.set(0,0,0),N=0,m=C,v=xe}return}V=V||J,I=I||X,ie=ie||se,(J!==g||V!==y)&&(i.blendEquationSeparate(kt[J],kt[V]),g=J,y=V),(X!==z||se!==p||I!==M||ie!==O)&&(i.blendFuncSeparate(W[X],W[se],W[I],W[ie]),z=X,p=se,M=I,O=ie),(de.equals(b)===!1||Oe!==N)&&(i.blendColor(de.r,de.g,de.b,Oe),b.copy(de),N=Oe),m=C,v=!1}function Fe(C,J){C.side===pn?ze(i.CULL_FACE):ce(i.CULL_FACE);let X=C.side===on;J&&(X=!X),Ie(X),C.blending===Ls&&C.transparent===!1?vt(Hi):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let se=C.stencilWrite;a.setTest(se),se&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(C){x!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),x=C)}function Ce(C){C!==Dd?(ce(i.CULL_FACE),C!==E&&(C===sh?i.cullFace(i.BACK):C===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),E=C}function Ot(C){C!==q&&(te&&i.lineWidth(C),q=C)}function Ne(C,J,X){C?(ce(i.POLYGON_OFFSET_FILL),(j!==J||F!==X)&&(i.polygonOffset(J,X),j=J,F=X)):ze(i.POLYGON_OFFSET_FILL)}function Je(C){C?ce(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function It(C){C===void 0&&(C=i.TEXTURE0+$-1),ge!==C&&(i.activeTexture(C),ge=C)}function bt(C,J,X){X===void 0&&(ge===null?X=i.TEXTURE0+$-1:X=ge);let se=ve[X];se===void 0&&(se={type:void 0,texture:void 0},ve[X]=se),(se.type!==C||se.texture!==J)&&(ge!==X&&(i.activeTexture(X),ge=X),i.bindTexture(C,J||re[C]),se.type=C,se.texture=J)}function T(){let C=ve[ge];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ne(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ue(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pe(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ke(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function be(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function G(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function U(C){dt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),dt.copy(C))}function oe(C){zt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),zt.copy(C))}function Q(C,J){let X=l.get(J);X===void 0&&(X=new WeakMap,l.set(J,X));let se=X.get(C);se===void 0&&(se=i.getUniformBlockIndex(J,C.name),X.set(C,se))}function Y(C,J){let se=l.get(J).get(C);c.get(J)!==se&&(i.uniformBlockBinding(J,se,C.__bindingPointIndex),c.set(J,se))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ge=null,ve={},h={},f=new WeakMap,d=[],_=null,w=!1,m=null,g=null,z=null,p=null,y=null,M=null,O=null,b=new We(0,0,0),N=0,v=!1,x=null,E=null,q=null,j=null,F=null,dt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:ze,bindFramebuffer:Xe,drawBuffers:we,useProgram:Ve,setBlending:vt,setMaterial:Fe,setFlipSided:Ie,setCullFace:Ce,setLineWidth:Ot,setPolygonOffset:Ne,setScissorTest:Je,activeTexture:It,bindTexture:bt,unbindTexture:T,compressedTexImage2D:S,compressedTexImage3D:K,texImage2D:be,texImage3D:G,updateUBOMapping:Q,uniformBlockBinding:Y,texStorage2D:pe,texStorage3D:ke,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ge,scissor:U,viewport:oe,reset:le}}function NO(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,S){return d?new OffscreenCanvas(T,S):qr("canvas")}function w(T,S,K){let ne=1,ue=bt(T);if((ue.width>K||ue.height>K)&&(ne=K/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ee=Math.floor(ne*ue.width),Ge=Math.floor(ne*ue.height);h===void 0&&(h=_(ee,Ge));let pe=S?_(ee,Ge):h;return pe.width=ee,pe.height=Ge,pe.getContext("2d").drawImage(T,0,0,ee,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+Ge+")."),pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),T;return T}function m(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function z(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function p(T,S,K,ne,ue=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=S;if(S===i.RED&&(K===i.FLOAT&&(ee=i.R32F),K===i.HALF_FLOAT&&(ee=i.R16F),K===i.UNSIGNED_BYTE&&(ee=i.R8)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.R8UI),K===i.UNSIGNED_SHORT&&(ee=i.R16UI),K===i.UNSIGNED_INT&&(ee=i.R32UI),K===i.BYTE&&(ee=i.R8I),K===i.SHORT&&(ee=i.R16I),K===i.INT&&(ee=i.R32I)),S===i.RG&&(K===i.FLOAT&&(ee=i.RG32F),K===i.HALF_FLOAT&&(ee=i.RG16F),K===i.UNSIGNED_BYTE&&(ee=i.RG8)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RG8UI),K===i.UNSIGNED_SHORT&&(ee=i.RG16UI),K===i.UNSIGNED_INT&&(ee=i.RG32UI),K===i.BYTE&&(ee=i.RG8I),K===i.SHORT&&(ee=i.RG16I),K===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),K===i.UNSIGNED_INT&&(ee=i.RGB32UI),K===i.BYTE&&(ee=i.RGB8I),K===i.SHORT&&(ee=i.RGB16I),K===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),K===i.UNSIGNED_INT&&(ee=i.RGBA32UI),K===i.BYTE&&(ee=i.RGBA8I),K===i.SHORT&&(ee=i.RGBA16I),K===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let Ge=ue?No:at.getTransfer(ne);K===i.FLOAT&&(ee=i.RGBA32F),K===i.HALF_FLOAT&&(ee=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ee=Ge===gt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(T,S){let K;return T?S===null||S===ws||S===Qr?K=i.DEPTH24_STENCIL8:S===Hn?K=i.DEPTH32F_STENCIL8:S===Zr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ws||S===Qr?K=i.DEPTH_COMPONENT24:S===Hn?K=i.DEPTH_COMPONENT32F:S===Zr&&(K=i.DEPTH_COMPONENT16),K}function M(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==sn&&T.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function O(T){let S=T.target;S.removeEventListener("dispose",O),N(S),S.isVideoTexture&&u.delete(S)}function b(T){let S=T.target;S.removeEventListener("dispose",b),x(S)}function N(T){let S=n.get(T);if(S.__webglInit===void 0)return;let K=T.source,ne=f.get(K);if(ne){let ue=ne[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&v(T),Object.keys(ne).length===0&&f.delete(K)}n.remove(T)}function v(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let K=T.source,ne=f.get(K);delete ne[S.__cacheKey],o.memory.textures--}function x(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let ue=0;ue<S.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[ne]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let K=T.textures;for(let ne=0,ue=K.length;ne<ue;ne++){let ee=n.get(K[ne]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(K[ne])}n.remove(T)}let E=0;function q(){E=0}function j(){let T=E;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),E+=1,T}function F(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function $(T,S){let K=n.get(T);if(T.isVideoTexture&&Je(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&K.__version!==T.version){let ne=T.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(K,T,S);return}}else T.isExternalTexture&&(K.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function te(T,S){let K=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&K.__version!==T.version){re(K,T,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ae(T,S){let K=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&K.__version!==T.version){re(K,T,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function H(T,S){let K=n.get(T);if(T.version>0&&K.__version!==T.version){ce(K,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let ge={[Sn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},ve={[sn]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Te={[Cp]:i.NEVER,[qp]:i.ALWAYS,[Np]:i.LESS,[_h]:i.LEQUAL,[Ep]:i.EQUAL,[Wp]:i.GEQUAL,[Tp]:i.GREATER,[Gp]:i.NOTEQUAL};function He(T,S){if(S.type===Hn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Jt||S.magFilter===Yr||S.magFilter===Hs||S.magFilter===jn||S.minFilter===Jt||S.minFilter===Yr||S.minFilter===Hs||S.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ge[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ge[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ge[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ve[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ve[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Hs&&S.minFilter!==jn||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function dt(T,S){let K=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",O));let ne=S.source,ue=f.get(ne);ue===void 0&&(ue={},f.set(ne,ue));let ee=F(S);if(ee!==T.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ue[ee].usedTimes++;let Ge=ue[T.__cacheKey];Ge!==void 0&&(ue[T.__cacheKey].usedTimes--,Ge.usedTimes===0&&v(S)),T.__cacheKey=ee,T.__webglTexture=ue[ee].texture}return K}function zt(T,S,K){return Math.floor(Math.floor(T/K)/S)}function ct(T,S,K,ne){let ee=T.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,ne,S.data);else{ee.sort((G,U)=>G.start-U.start);let Ge=0;for(let G=1;G<ee.length;G++){let U=ee[Ge],oe=ee[G],Q=U.start+U.count,Y=zt(oe.start,S.width,4),le=zt(U.start,S.width,4);oe.start<=Q+1&&Y===le&&zt(oe.start+oe.count-1,S.width,4)===Y?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++Ge,ee[Ge]=oe)}ee.length=Ge+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let G=0,U=ee.length;G<U;G++){let oe=ee[G],Q=Math.floor(oe.start/4),Y=Math.ceil(oe.count/4),le=Q%S.width,C=Math.floor(Q/S.width),J=Y,X=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,le,C,J,X,K,ne,S.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function re(T,S,K){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);let ue=dt(T,S),ee=S.source;t.bindTexture(ne,T.__webglTexture,i.TEXTURE0+K);let Ge=n.get(ee);if(ee.version!==Ge.__version||ue===!0){t.activeTexture(i.TEXTURE0+K);let pe=at.getPrimaries(at.workingColorSpace),ke=S.colorSpace===ui?null:at.getPrimaries(S.colorSpace),be=S.colorSpace===ui||pe===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let G=w(S.image,!1,s.maxTextureSize);G=It(S,G);let U=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),Q=p(S.internalFormat,U,oe,S.colorSpace,S.isVideoTexture);He(ne,S);let Y,le=S.mipmaps,C=S.isVideoTexture!==!0,J=Ge.__version===void 0||ue===!0,X=ee.dataReady,se=M(S,G);if(S.isDepthTexture)Q=y(S.format===Dr,S.type),J&&(C?t.texStorage2D(i.TEXTURE_2D,1,Q,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,Q,G.width,G.height,0,U,oe,null));else if(S.isDataTexture)if(le.length>0){C&&J&&t.texStorage2D(i.TEXTURE_2D,se,Q,le[0].width,le[0].height);for(let V=0,I=le.length;V<I;V++)Y=le[V],C?X&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Y.width,Y.height,U,oe,Y.data):t.texImage2D(i.TEXTURE_2D,V,Q,Y.width,Y.height,0,U,oe,Y.data);S.generateMipmaps=!1}else C?(J&&t.texStorage2D(i.TEXTURE_2D,se,Q,G.width,G.height),X&&ct(S,G,U,oe)):t.texImage2D(i.TEXTURE_2D,0,Q,G.width,G.height,0,U,oe,G.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){C&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Q,le[0].width,le[0].height,G.depth);for(let V=0,I=le.length;V<I;V++)if(Y=le[V],S.format!==Xn)if(U!==null)if(C){if(X)if(S.layerUpdates.size>0){let ie=zh(Y.width,Y.height,S.format,S.type);for(let de of S.layerUpdates){let Oe=Y.data.subarray(de*ie/Y.data.BYTES_PER_ELEMENT,(de+1)*ie/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,de,Y.width,Y.height,1,U,Oe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Y.width,Y.height,G.depth,U,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Q,Y.width,Y.height,G.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Y.width,Y.height,G.depth,U,oe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Q,Y.width,Y.height,G.depth,0,U,oe,Y.data)}else{C&&J&&t.texStorage2D(i.TEXTURE_2D,se,Q,le[0].width,le[0].height);for(let V=0,I=le.length;V<I;V++)Y=le[V],S.format!==Xn?U!==null?C?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,Y.width,Y.height,U,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Q,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?X&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Y.width,Y.height,U,oe,Y.data):t.texImage2D(i.TEXTURE_2D,V,Q,Y.width,Y.height,0,U,oe,Y.data)}else if(S.isDataArrayTexture)if(C){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Q,G.width,G.height,G.depth),X)if(S.layerUpdates.size>0){let V=zh(G.width,G.height,S.format,S.type);for(let I of S.layerUpdates){let ie=G.data.subarray(I*V/G.data.BYTES_PER_ELEMENT,(I+1)*V/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,I,G.width,G.height,1,U,oe,ie)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,U,oe,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,G.width,G.height,G.depth,0,U,oe,G.data);else if(S.isData3DTexture)C?(J&&t.texStorage3D(i.TEXTURE_3D,se,Q,G.width,G.height,G.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,U,oe,G.data)):t.texImage3D(i.TEXTURE_3D,0,Q,G.width,G.height,G.depth,0,U,oe,G.data);else if(S.isFramebufferTexture){if(J)if(C)t.texStorage2D(i.TEXTURE_2D,se,Q,G.width,G.height);else{let V=G.width,I=G.height;for(let ie=0;ie<se;ie++)t.texImage2D(i.TEXTURE_2D,ie,Q,V,I,0,U,oe,null),V>>=1,I>>=1}}else if(le.length>0){if(C&&J){let V=bt(le[0]);t.texStorage2D(i.TEXTURE_2D,se,Q,V.width,V.height)}for(let V=0,I=le.length;V<I;V++)Y=le[V],C?X&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,U,oe,Y):t.texImage2D(i.TEXTURE_2D,V,Q,U,oe,Y);S.generateMipmaps=!1}else if(C){if(J){let V=bt(G);t.texStorage2D(i.TEXTURE_2D,se,Q,V.width,V.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,oe,G)}else t.texImage2D(i.TEXTURE_2D,0,Q,U,oe,G);m(S)&&g(ne),Ge.__version=ee.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ce(T,S,K){if(S.image.length!==6)return;let ne=dt(T,S),ue=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+K);let ee=n.get(ue);if(ue.version!==ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+K);let Ge=at.getPrimaries(at.workingColorSpace),pe=S.colorSpace===ui?null:at.getPrimaries(S.colorSpace),ke=S.colorSpace===ui||Ge===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,U=[];for(let I=0;I<6;I++)!be&&!G?U[I]=w(S.image[I],!0,s.maxCubemapSize):U[I]=G?S.image[I].image:S.image[I],U[I]=It(S,U[I]);let oe=U[0],Q=r.convert(S.format,S.colorSpace),Y=r.convert(S.type),le=p(S.internalFormat,Q,Y,S.colorSpace),C=S.isVideoTexture!==!0,J=ee.__version===void 0||ne===!0,X=ue.dataReady,se=M(S,oe);He(i.TEXTURE_CUBE_MAP,S);let V;if(be){C&&J&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,le,oe.width,oe.height);for(let I=0;I<6;I++){V=U[I].mipmaps;for(let ie=0;ie<V.length;ie++){let de=V[ie];S.format!==Xn?Q!==null?C?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,0,0,de.width,de.height,Q,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,0,0,de.width,de.height,Q,Y,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,le,de.width,de.height,0,Q,Y,de.data)}}}else{if(V=S.mipmaps,C&&J){V.length>0&&se++;let I=bt(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,le,I.width,I.height)}for(let I=0;I<6;I++)if(G){C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,U[I].width,U[I].height,Q,Y,U[I].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,le,U[I].width,U[I].height,0,Q,Y,U[I].data);for(let ie=0;ie<V.length;ie++){let Oe=V[ie].image[I].image;C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,0,0,Oe.width,Oe.height,Q,Y,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,le,Oe.width,Oe.height,0,Q,Y,Oe.data)}}else{C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,Q,Y,U[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,le,Q,Y,U[I]);for(let ie=0;ie<V.length;ie++){let de=V[ie];C?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,0,0,Q,Y,de.image[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,le,Q,Y,de.image[I])}}}m(S)&&g(i.TEXTURE_CUBE_MAP),ee.__version=ue.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ze(T,S,K,ne,ue,ee){let Ge=r.convert(K.format,K.colorSpace),pe=r.convert(K.type),ke=p(K.internalFormat,Ge,pe,K.colorSpace),be=n.get(S),G=n.get(K);if(G.__renderTarget=S,!be.__hasExternalTextures){let U=Math.max(1,S.width>>ee),oe=Math.max(1,S.height>>ee);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ee,ke,U,oe,S.depth,0,Ge,pe,null):t.texImage2D(ue,ee,ke,U,oe,0,Ge,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ue,G.__webglTexture,0,Ot(S)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ue,G.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let ne=S.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,ee=y(S.stencilBuffer,ue),Ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Ot(S);Ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,ee,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,T)}else{let ne=S.textures;for(let ue=0;ue<ne.length;ue++){let ee=ne[ue],Ge=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),ke=p(ee.internalFormat,Ge,pe,ee.colorSpace),be=Ot(S);K&&Ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ke,S.width,S.height):Ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ke,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ke,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let ue=ne.__webglTexture,ee=Ot(S);if(S.depthTexture.format===Wr)Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(S.depthTexture.format===Dr)Ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ve(T){let S=n.get(T),K=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let ue=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),S.__depthDisposeCallback=ue}S.__boundDepthTexture=ne}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ne=T.texture.mipmaps;ne&&ne.length>0?we(S.__webglFramebuffer[0],T):we(S.__webglFramebuffer,T)}else if(K){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),Xe(S.__webglDepthbuffer[ne],T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}else{let ne=T.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xe(S.__webglDepthbuffer,T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,S,K){let ne=n.get(T);S!==void 0&&ze(ne.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ve(T)}function W(T){let S=T.texture,K=n.get(T),ne=n.get(S);T.addEventListener("dispose",b);let ue=T.textures,ee=T.isWebGLCubeRenderTarget===!0,Ge=ue.length>1;if(Ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,o.memory.textures++),ee){K.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[pe]=[];for(let ke=0;ke<S.mipmaps.length;ke++)K.__webglFramebuffer[pe][ke]=i.createFramebuffer()}else K.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)K.__webglFramebuffer[pe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let pe=0,ke=ue.length;pe<ke;pe++){let be=n.get(ue[pe]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ne(T)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let pe=0;pe<ue.length;pe++){let ke=ue[pe];K.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[pe]);let be=r.convert(ke.format,ke.colorSpace),G=r.convert(ke.type),U=p(ke.internalFormat,be,G,ke.colorSpace,T.isXRRenderTarget===!0),oe=Ot(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,U,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,K.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(K.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),He(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ze(K.__webglFramebuffer[pe][ke],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke);else ze(K.__webglFramebuffer[pe],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let pe=0,ke=ue.length;pe<ke;pe++){let be=ue[pe],G=n.get(be),U=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,G.__webglTexture),He(U,be),ze(K.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+pe,U,0),m(be)&&g(U)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ne.__webglTexture),He(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ze(K.__webglFramebuffer[ke],T,S,i.COLOR_ATTACHMENT0,pe,ke);else ze(K.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,pe,0);m(S)&&g(pe),t.unbindTexture()}T.depthBuffer&&Ve(T)}function vt(T){let S=T.textures;for(let K=0,ne=S.length;K<ne;K++){let ue=S[K];if(m(ue)){let ee=z(T),Ge=n.get(ue).__webglTexture;t.bindTexture(ee,Ge),g(ee),t.unbindTexture()}}}let Fe=[],Ie=[];function Ce(T){if(T.samples>0){if(Ne(T)===!1){let S=T.textures,K=T.width,ne=T.height,ue=i.COLOR_BUFFER_BIT,ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(T),pe=S.length>1;if(pe)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let ke=T.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let be=0;be<S.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[be]);let G=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,K,ne,0,0,K,ne,ue,i.NEAREST),c===!0&&(Fe.length=0,Ie.length=0,Fe.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Fe.push(ee),Ie.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[be]);let G=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(T){return Math.min(s.maxSamples,T.samples)}function Ne(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(T){let S=o.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function It(T,S){let K=T.colorSpace,ne=T.format,ue=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||K!==rn&&K!==ui&&(at.getTransfer(K)===gt?(ne!==Xn||ue!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}function bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.setTexture2D=$,this.setTexture2DArray=te,this.setTexture3D=ae,this.setTextureCube=H,this.rebindTextures=kt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ne}function EO(i,e){function t(n,s=ui){let r,o=at.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===lh)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Xn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===ca)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===Dc||n===Jc||n===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===$c||n===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===$c)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===ml||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===wl||n===xl||n===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var TO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GO=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:TO,fragmentShader:GO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null,w=typeof XRWebGLBinding<"u",m=new Rh,g={},z=t.getContextAttributes(),p=null,y=null,M=[],O=[],b=new qe,N=null,v=new Yt;v.viewport=new ht;let x=new Yt;x.viewport=new ht;let E=[v,x],q=new Ec,j=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=M[re];return ce===void 0&&(ce=new Lr,M[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=M[re];return ce===void 0&&(ce=new Lr,M[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=M[re];return ce===void 0&&(ce=new Lr,M[re]=ce),ce.getHandSpace()};function $(re){let ce=O.indexOf(re.inputSource);if(ce===-1)return;let ze=M[ce];ze!==void 0&&(ze.update(re.inputSource,re.frame,l||o),ze.dispatchEvent({type:re.type,data:re.inputSource}))}function te(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ae);for(let re=0;re<M.length;re++){let ce=O[re];ce!==null&&(O[re]=null,M[re].disconnect(ce))}j=null,F=null,m.reset();for(let re in g)delete g[re];e.setRenderTarget(p),d=null,f=null,h=null,s=null,y=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ae),z.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(b),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Xe=null,we=null;z.depth&&(we=z.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=z.stencil?Dr:Wr,Xe=z.stencil?Qr:ws);let Ve={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new tn(f.textureWidth,f.textureHeight,{format:Xn,type:li,depthTexture:new Xo(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ze={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new tn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(re){for(let ce=0;ce<re.removed.length;ce++){let ze=re.removed[ce],Xe=O.indexOf(ze);Xe>=0&&(O[Xe]=null,M[Xe].disconnect(ze))}for(let ce=0;ce<re.added.length;ce++){let ze=re.added[ce],Xe=O.indexOf(ze);if(Xe===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=O.length){O.push(ze),Xe=Ve;break}else if(O[Ve]===null){O[Ve]=ze,Xe=Ve;break}if(Xe===-1)break}let we=M[Xe];we&&we.connect(ze)}}let H=new A,ge=new A;function ve(re,ce,ze){H.setFromMatrixPosition(ce.matrixWorld),ge.setFromMatrixPosition(ze.matrixWorld);let Xe=H.distanceTo(ge),we=ce.projectionMatrix.elements,Ve=ze.projectionMatrix.elements,kt=we[14]/(we[10]-1),W=we[14]/(we[10]+1),vt=(we[9]+1)/we[5],Fe=(we[9]-1)/we[5],Ie=(we[8]-1)/we[0],Ce=(Ve[8]+1)/Ve[0],Ot=kt*Ie,Ne=kt*Ce,Je=Xe/(-Ie+Ce),It=Je*-Ie;if(ce.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(It),re.translateZ(Je),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),we[10]===-1)re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let bt=kt+Je,T=W+Je,S=Ot-It,K=Ne+(Xe-It),ne=vt*W/T*bt,ue=Fe*W/T*bt;re.projectionMatrix.makePerspective(S,K,ne,ue,bt,T),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Te(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let ce=re.near,ze=re.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ze=m.depthFar)),q.near=x.near=v.near=ce,q.far=x.far=v.far=ze,(j!==q.near||F!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),j=q.near,F=q.far),q.layers.mask=re.layers.mask|6,v.layers.mask=q.layers.mask&3,x.layers.mask=q.layers.mask&5;let Xe=re.parent,we=q.cameras;Te(q,Xe);for(let Ve=0;Ve<we.length;Ve++)Te(we[Ve],Xe);we.length===2?ve(q,v,x):q.projectionMatrix.copy(v.projectionMatrix),He(re,q,Xe)};function He(re,ce,ze){ze===null?re.matrix.copy(ce.matrixWorld):(re.matrix.copy(ze.matrixWorld),re.matrix.invert(),re.matrix.multiply(ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Ps*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(re){return g[re]};let dt=null;function zt(re,ce){if(u=ce.getViewerPose(l||o),_=ce,u!==null){let ze=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Xe=!1;ze.length!==q.cameras.length&&(q.cameras.length=0,Xe=!0);for(let W=0;W<ze.length;W++){let vt=ze[W],Fe=null;if(d!==null)Fe=d.getViewport(vt);else{let Ce=h.getViewSubImage(f,vt);Fe=Ce.viewport,W===0&&(e.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(y))}let Ie=E[W];Ie===void 0&&(Ie=new Yt,Ie.layers.enable(W),Ie.viewport=new ht,E[W]=Ie),Ie.matrix.fromArray(vt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(vt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),W===0&&(q.matrix.copy(Ie.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Xe===!0&&q.cameras.push(Ie)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){h=n.getBinding();let W=h.getDepthInformation(ze[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(we&&we.includes("camera-access")&&w){e.state.unbindTexture(),h=n.getBinding();for(let W=0;W<ze.length;W++){let vt=ze[W].camera;if(vt){let Fe=g[vt];Fe||(Fe=new Ko,g[vt]=Fe);let Ie=h.getCameraImage(vt);Fe.sourceTexture=Ie}}}}for(let ze=0;ze<M.length;ze++){let Xe=O[ze],we=M[ze];Xe!==null&&we!==void 0&&we.update(Xe,ce,l||o)}dt&&dt(re,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let ct=new lg;ct.setAnimationLoop(zt),this.setAnimationLoop=function(re){dt=re},this.dispose=function(){}}},tr=new In,WO=new De;function qO(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Oh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,z,p,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),w(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,z,p):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let z=e.get(g),p=z.envMap,y=z.envMapRotation;p&&(m.envMap.value=p,tr.copy(y),tr.x*=-1,tr.y*=-1,tr.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),m.envMapRotation.value.setFromMatrix4(WO.makeRotationFromEuler(tr)),m.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,z,p){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*z,m.scale.value=p*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,z){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=z.texture,m.transmissionSamplerSize.value.set(z.width,z.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function w(m,g){let z=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(z.matrixWorld),m.nearDistance.value=z.shadow.camera.near,m.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AO(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(z,p){let y=p.program;n.uniformBlockBinding(z,y)}function l(z,p){let y=s[z.id];y===void 0&&(_(z),y=u(z),s[z.id]=y,z.addEventListener("dispose",m));let M=p.program;n.updateUBOMapping(z,M);let O=e.render.frame;r[z.id]!==O&&(f(z),r[z.id]=O)}function u(z){let p=h();z.__bindingPointIndex=p;let y=i.createBuffer(),M=z.__size,O=z.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,p,y),y}function h(){for(let z=0;z<a;z++)if(o.indexOf(z)===-1)return o.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(z){let p=s[z.id],y=z.uniforms,M=z.__cache;i.bindBuffer(i.UNIFORM_BUFFER,p);for(let O=0,b=y.length;O<b;O++){let N=Array.isArray(y[O])?y[O]:[y[O]];for(let v=0,x=N.length;v<x;v++){let E=N[v];if(d(E,O,v,M)===!0){let q=E.__offset,j=Array.isArray(E.value)?E.value:[E.value],F=0;for(let $=0;$<j.length;$++){let te=j[$],ae=w(te);typeof te=="number"||typeof te=="boolean"?(E.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,q+F,E.__data)):te.isMatrix3?(E.__data[0]=te.elements[0],E.__data[1]=te.elements[1],E.__data[2]=te.elements[2],E.__data[3]=0,E.__data[4]=te.elements[3],E.__data[5]=te.elements[4],E.__data[6]=te.elements[5],E.__data[7]=0,E.__data[8]=te.elements[6],E.__data[9]=te.elements[7],E.__data[10]=te.elements[8],E.__data[11]=0):(te.toArray(E.__data,F),F+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(z,p,y,M){let O=z.value,b=p+"_"+y;if(M[b]===void 0)return typeof O=="number"||typeof O=="boolean"?M[b]=O:M[b]=O.clone(),!0;{let N=M[b];if(typeof O=="number"||typeof O=="boolean"){if(N!==O)return M[b]=O,!0}else if(N.equals(O)===!1)return N.copy(O),!0}return!1}function _(z){let p=z.uniforms,y=0,M=16;for(let b=0,N=p.length;b<N;b++){let v=Array.isArray(p[b])?p[b]:[p[b]];for(let x=0,E=v.length;x<E;x++){let q=v[x],j=Array.isArray(q.value)?q.value:[q.value];for(let F=0,$=j.length;F<$;F++){let te=j[F],ae=w(te),H=y%M,ge=H%ae.boundary,ve=H+ge;y+=ge,ve!==0&&M-ve<ae.storage&&(y+=M-ve),q.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=ae.storage}}}let O=y%M;return O>0&&(y+=M-O),z.__size=y,z.__cache={},this}function w(z){let p={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(p.boundary=4,p.storage=4):z.isVector2?(p.boundary=8,p.storage=8):z.isVector3||z.isColor?(p.boundary=16,p.storage=12):z.isVector4?(p.boundary=16,p.storage=16):z.isMatrix3?(p.boundary=48,p.storage=48):z.isMatrix4?(p.boundary=64,p.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),p}function m(z){let p=z.target;p.removeEventListener("dispose",m);let y=o.indexOf(p.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[p.id]),delete s[p.id],delete r[p.id]}function g(){for(let z in s)i.deleteBuffer(s[z]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var zl=class{constructor(e={}){let{canvas:t=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),w=new Int32Array(4),m=null,g=null,z=[],p=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Nt;let O=0,b=0,N=null,v=-1,x=null,E=new ht,q=new ht,j=null,F=new We(0),$=0,te=t.width,ae=t.height,H=1,ge=null,ve=null,Te=new ht(0,0,te,ae),He=new ht(0,0,te,ae),dt=!1,zt=new Pr,ct=!1,re=!1,ce=new De,ze=new A,Xe=new ht,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function kt(){return N===null?H:1}let W=n;function vt(k,L){return t.getContext(k,L)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",V,!1),W===null){let L="webgl2";if(W=vt(L,k),W===null)throw vt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Fe,Ie,Ce,Ot,Ne,Je,It,bt,T,S,K,ne,ue,ee,Ge,pe,ke,be,G,U,oe,Q,Y,le;function C(){Fe=new $x(W),Fe.init(),Q=new EO(W,Fe),Ie=new Yx(W,Fe,e,Q),Ce=new CO(W,Fe),Ie.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),Ot=new nv(W),Ne=new gO,Je=new NO(W,Fe,Ce,Ne,Ie,Q,Ot),It=new Qx(y),bt=new Hx(y),T=new cy(W),Y=new Kx(W,T),S=new ev(W,T,Ot,Y),K=new sv(W,S,T,Ot),G=new iv(W,Ie,Je),pe=new Zx(Ne),ne=new pO(y,It,bt,Fe,Ie,Y,pe),ue=new qO(y,Ne),ee=new _O,Ge=new SO(Fe),be=new Xx(y,It,bt,Ce,K,d,c),ke=new kO(y,K,Ie),le=new AO(W,Ot,Ie,Ce),U=new Fx(W,Fe,Ot),oe=new tv(W,Fe,Ot),Ot.programs=ne.programs,y.capabilities=Ie,y.extensions=Fe,y.properties=Ne,y.renderLists=ee,y.shadowMap=ke,y.state=Ce,y.info=Ot}C();let J=new Vh(y,W);this.xr=J,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let k=Fe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Fe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(k){k!==void 0&&(H=k,this.setSize(te,ae,!1))},this.getSize=function(k){return k.set(te,ae)},this.setSize=function(k,L,D=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=k,ae=L,t.width=Math.floor(k*H),t.height=Math.floor(L*H),D===!0&&(t.style.width=k+"px",t.style.height=L+"px"),this.setViewport(0,0,k,L)},this.getDrawingBufferSize=function(k){return k.set(te*H,ae*H).floor()},this.setDrawingBufferSize=function(k,L,D){te=k,ae=L,H=D,t.width=Math.floor(k*D),t.height=Math.floor(L*D),this.setViewport(0,0,k,L)},this.getCurrentViewport=function(k){return k.copy(E)},this.getViewport=function(k){return k.copy(Te)},this.setViewport=function(k,L,D,B){k.isVector4?Te.set(k.x,k.y,k.z,k.w):Te.set(k,L,D,B),Ce.viewport(E.copy(Te).multiplyScalar(H).round())},this.getScissor=function(k){return k.copy(He)},this.setScissor=function(k,L,D,B){k.isVector4?He.set(k.x,k.y,k.z,k.w):He.set(k,L,D,B),Ce.scissor(q.copy(He).multiplyScalar(H).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(k){Ce.setScissorTest(dt=k)},this.setOpaqueSort=function(k){ge=k},this.setTransparentSort=function(k){ve=k},this.getClearColor=function(k){return k.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(k=!0,L=!0,D=!0){let B=0;if(k){let R=!1;if(N!==null){let he=N.texture.format;R=he===Zc||he===Yc||he===Fc}if(R){let he=N.texture.type,ye=he===li||he===ws||he===Zr||he===Qr||he===jc||he===Xc,Ee=be.getClearColor(),Me=be.getClearAlpha(),Pe=Ee.r,Ke=Ee.g,Ue=Ee.b;ye?(_[0]=Pe,_[1]=Ke,_[2]=Ue,_[3]=Me,W.clearBufferuiv(W.COLOR,0,_)):(w[0]=Pe,w[1]=Ke,w[2]=Ue,w[3]=Me,W.clearBufferiv(W.COLOR,0,w))}else B|=W.COLOR_BUFFER_BIT}L&&(B|=W.DEPTH_BUFFER_BIT),D&&(B|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",V,!1),be.dispose(),ee.dispose(),Ge.dispose(),Ne.dispose(),It.dispose(),bt.dispose(),K.dispose(),Y.dispose(),le.dispose(),ne.dispose(),J.dispose(),J.removeEventListener("sessionstart",it),J.removeEventListener("sessionend",Be),yt.stop()};function X(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let k=Ot.autoReset,L=ke.enabled,D=ke.autoUpdate,B=ke.needsUpdate,R=ke.type;C(),Ot.autoReset=k,ke.enabled=L,ke.autoUpdate=D,ke.needsUpdate=B,ke.type=R}function V(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function I(k){let L=k.target;L.removeEventListener("dispose",I),ie(L)}function ie(k){de(k),Ne.remove(k)}function de(k){let L=Ne.get(k).programs;L!==void 0&&(L.forEach(function(D){ne.releaseProgram(D)}),k.isShaderMaterial&&ne.releaseShaderCache(k))}this.renderBufferDirect=function(k,L,D,B,R,he){L===null&&(L=we);let ye=R.isMesh&&R.matrixWorld.determinant()<0,Ee=n_(k,L,D,B,R);Ce.setMaterial(B,ye);let Me=D.index,Pe=1;if(B.wireframe===!0){if(Me=S.getWireframeAttribute(D),Me===void 0)return;Pe=2}let Ke=D.drawRange,Ue=D.attributes.position,ot=Ke.start*Pe,_t=(Ke.start+Ke.count)*Pe;he!==null&&(ot=Math.max(ot,he.start*Pe),_t=Math.min(_t,(he.start+he.count)*Pe)),Me!==null?(ot=Math.max(ot,0),_t=Math.min(_t,Me.count)):Ue!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,Ue.count));let Pt=_t-ot;if(Pt<0||Pt===1/0)return;Y.setup(R,B,Ee,D,Me);let Ct,wt=U;if(Me!==null&&(Ct=T.get(Me),wt=oe,wt.setIndex(Ct)),R.isMesh)B.wireframe===!0?(Ce.setLineWidth(B.wireframeLinewidth*kt()),wt.setMode(W.LINES)):wt.setMode(W.TRIANGLES);else if(R.isLine){let Le=B.linewidth;Le===void 0&&(Le=1),Ce.setLineWidth(Le*kt()),R.isLineSegments?wt.setMode(W.LINES):R.isLineLoop?wt.setMode(W.LINE_LOOP):wt.setMode(W.LINE_STRIP)}else R.isPoints?wt.setMode(W.POINTS):R.isSprite&&wt.setMode(W.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))wt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Le=R._multiDrawStarts,At=R._multiDrawCounts,ut=R._multiDrawCount,An=Me?T.get(Me).bytesPerElement:1,mr=Ne.get(B).currentProgram.getUniforms();for(let Un=0;Un<ut;Un++)mr.setValue(W,"_gl_DrawID",Un),wt.render(Le[Un]/An,At[Un])}else if(R.isInstancedMesh)wt.renderInstances(ot,Pt,R.count);else if(D.isInstancedBufferGeometry){let Le=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,At=Math.min(D.instanceCount,Le);wt.renderInstances(ot,Pt,At)}else wt.render(ot,Pt)};function Oe(k,L,D){k.transparent===!0&&k.side===pn&&k.forceSinglePass===!1?(k.side=on,k.needsUpdate=!0,Va(k,L,D),k.side=ci,k.needsUpdate=!0,Va(k,L,D),k.side=pn):Va(k,L,D)}this.compile=function(k,L,D=null){D===null&&(D=k),g=Ge.get(D),g.init(L),p.push(g),D.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(g.pushLight(R),R.castShadow&&g.pushShadow(R))}),k!==D&&k.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(g.pushLight(R),R.castShadow&&g.pushShadow(R))}),g.setupLights();let B=new Set;return k.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let he=R.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let Ee=he[ye];Oe(Ee,D,R),B.add(Ee)}else Oe(he,D,R),B.add(he)}),g=p.pop(),B},this.compileAsync=function(k,L,D=null){let B=this.compile(k,L,D);return new Promise(R=>{function he(){if(B.forEach(function(ye){Ne.get(ye).currentProgram.isReady()&&B.delete(ye)}),B.size===0){R(k);return}setTimeout(he,10)}Fe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let xe=null;function nt(k){xe&&xe(k)}function it(){yt.stop()}function Be(){yt.start()}let yt=new lg;yt.setAnimationLoop(nt),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(k){xe=k,J.setAnimationLoop(k),k===null?yt.stop():yt.start()},J.addEventListener("sessionstart",it),J.addEventListener("sessionend",Be),this.render=function(k,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(L),L=J.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,L,N),g=Ge.get(k,p.length),g.init(L),p.push(g),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),zt.setFromProjectionMatrix(ce,oi,L.reversedDepth),re=this.localClippingEnabled,ct=pe.init(this.clippingPlanes,re),m=ee.get(k,z.length),m.init(),z.push(m),J.enabled===!0&&J.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&qt(he,L,-1/0,y.sortObjects)}qt(k,L,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ge,ve),Ve=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ve&&be.addToRenderList(m,k),this.info.render.frame++,ct===!0&&pe.beginShadows();let D=g.state.shadowsArray;ke.render(D,k,L),ct===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,R=m.transmissive;if(g.setupLights(),L.isArrayCamera){let he=L.cameras;if(R.length>0)for(let ye=0,Ee=he.length;ye<Ee;ye++){let Me=he[ye];_o(B,R,k,Me)}Ve&&be.render(k);for(let ye=0,Ee=he.length;ye<Ee;ye++){let Me=he[ye];mo(m,k,Me,Me.viewport)}}else R.length>0&&_o(B,R,k,L),Ve&&be.render(k),mo(m,k,L);N!==null&&b===0&&(Je.updateMultisampleRenderTarget(N),Je.updateRenderTargetMipmap(N)),k.isScene===!0&&k.onAfterRender(y,k,L),Y.resetDefaultState(),v=-1,x=null,p.pop(),p.length>0?(g=p[p.length-1],ct===!0&&pe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,z.pop(),z.length>0?m=z[z.length-1]:m=null};function qt(k,L,D,B){if(k.visible===!1)return;if(k.layers.test(L.layers)){if(k.isGroup)D=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(L);else if(k.isLight)g.pushLight(k),k.castShadow&&g.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||zt.intersectsSprite(k)){B&&Xe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ce);let ye=K.update(k),Ee=k.material;Ee.visible&&m.push(k,ye,Ee,D,Xe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||zt.intersectsObject(k))){let ye=K.update(k),Ee=k.material;if(B&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Xe.copy(k.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Xe.copy(ye.boundingSphere.center)),Xe.applyMatrix4(k.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){let Me=ye.groups;for(let Pe=0,Ke=Me.length;Pe<Ke;Pe++){let Ue=Me[Pe],ot=Ee[Ue.materialIndex];ot&&ot.visible&&m.push(k,ye,ot,D,Xe.z,Ue)}}else Ee.visible&&m.push(k,ye,Ee,D,Xe.z,null)}}let he=k.children;for(let ye=0,Ee=he.length;ye<Ee;ye++)qt(he[ye],L,D,B)}function mo(k,L,D,B){let R=k.opaque,he=k.transmissive,ye=k.transparent;g.setupLightsView(D),ct===!0&&pe.setGlobalState(y.clippingPlanes,D),B&&Ce.viewport(E.copy(B)),R.length>0&&Es(R,L,D),he.length>0&&Es(he,L,D),ye.length>0&&Es(ye,L,D),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function _o(k,L,D,B){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[B.id]===void 0&&(g.state.transmissionRenderTarget[B.id]=new tn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Cn:li,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let he=g.state.transmissionRenderTarget[B.id],ye=B.viewport||E;he.setSize(ye.z*y.transmissionResolutionScale,ye.w*y.transmissionResolutionScale);let Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(F),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&be.render(D);let Ke=y.toneMapping;y.toneMapping=$i;let Ue=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),g.setupLightsView(B),ct===!0&&pe.setGlobalState(y.clippingPlanes,B),Es(k,D,B),Je.updateMultisampleRenderTarget(he),Je.updateRenderTargetMipmap(he),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,Pt=L.length;_t<Pt;_t++){let Ct=L[_t],wt=Ct.object,Le=Ct.geometry,At=Ct.material,ut=Ct.group;if(At.side===pn&&wt.layers.test(B.layers)){let An=At.side;At.side=on,At.needsUpdate=!0,ud(wt,D,B,Le,At,ut),At.side=An,At.needsUpdate=!0,ot=!0}}ot===!0&&(Je.updateMultisampleRenderTarget(he),Je.updateRenderTargetMipmap(he))}y.setRenderTarget(Ee,Me,Pe),y.setClearColor(F,$),Ue!==void 0&&(B.viewport=Ue),y.toneMapping=Ke}function Es(k,L,D){let B=L.isScene===!0?L.overrideMaterial:null;for(let R=0,he=k.length;R<he;R++){let ye=k[R],Ee=ye.object,Me=ye.geometry,Pe=ye.group,Ke=ye.material;Ke.allowOverride===!0&&B!==null&&(Ke=B),Ee.layers.test(D.layers)&&ud(Ee,L,D,Me,Ke,Pe)}}function ud(k,L,D,B,R,he){k.onBeforeRender(y,L,D,B,R,he),k.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),R.onBeforeRender(y,L,D,B,k,he),R.transparent===!0&&R.side===pn&&R.forceSinglePass===!1?(R.side=on,R.needsUpdate=!0,y.renderBufferDirect(D,L,B,R,k,he),R.side=ci,R.needsUpdate=!0,y.renderBufferDirect(D,L,B,R,k,he),R.side=pn):y.renderBufferDirect(D,L,B,R,k,he),k.onAfterRender(y,L,D,B,R,he)}function Va(k,L,D){L.isScene!==!0&&(L=we);let B=Ne.get(k),R=g.state.lights,he=g.state.shadowsArray,ye=R.state.version,Ee=ne.getParameters(k,R.state,he,L,D),Me=ne.getProgramCacheKey(Ee),Pe=B.programs;B.environment=k.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(k.isMeshStandardMaterial?bt:It).get(k.envMap||B.environment),B.envMapRotation=B.environment!==null&&k.envMap===null?L.environmentRotation:k.envMapRotation,Pe===void 0&&(k.addEventListener("dispose",I),Pe=new Map,B.programs=Pe);let Ke=Pe.get(Me);if(Ke!==void 0){if(B.currentProgram===Ke&&B.lightsStateVersion===ye)return fd(k,Ee),Ke}else Ee.uniforms=ne.getUniforms(k),k.onBeforeCompile(Ee,y),Ke=ne.acquireProgram(Ee,Me),Pe.set(Me,Ke),B.uniforms=Ee.uniforms;let Ue=B.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ue.clippingPlanes=pe.uniform),fd(k,Ee),B.needsLights=s_(k),B.lightsStateVersion=ye,B.needsLights&&(Ue.ambientLightColor.value=R.state.ambient,Ue.lightProbe.value=R.state.probe,Ue.directionalLights.value=R.state.directional,Ue.directionalLightShadows.value=R.state.directionalShadow,Ue.spotLights.value=R.state.spot,Ue.spotLightShadows.value=R.state.spotShadow,Ue.rectAreaLights.value=R.state.rectArea,Ue.ltc_1.value=R.state.rectAreaLTC1,Ue.ltc_2.value=R.state.rectAreaLTC2,Ue.pointLights.value=R.state.point,Ue.pointLightShadows.value=R.state.pointShadow,Ue.hemisphereLights.value=R.state.hemi,Ue.directionalShadowMap.value=R.state.directionalShadowMap,Ue.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ue.spotShadowMap.value=R.state.spotShadowMap,Ue.spotLightMatrix.value=R.state.spotLightMatrix,Ue.spotLightMap.value=R.state.spotLightMap,Ue.pointShadowMap.value=R.state.pointShadowMap,Ue.pointShadowMatrix.value=R.state.pointShadowMatrix),B.currentProgram=Ke,B.uniformsList=null,Ke}function hd(k){if(k.uniformsList===null){let L=k.currentProgram.getUniforms();k.uniformsList=$r.seqWithValue(L.seq,k.uniforms)}return k.uniformsList}function fd(k,L){let D=Ne.get(k);D.outputColorSpace=L.outputColorSpace,D.batching=L.batching,D.batchingColor=L.batchingColor,D.instancing=L.instancing,D.instancingColor=L.instancingColor,D.instancingMorph=L.instancingMorph,D.skinning=L.skinning,D.morphTargets=L.morphTargets,D.morphNormals=L.morphNormals,D.morphColors=L.morphColors,D.morphTargetsCount=L.morphTargetsCount,D.numClippingPlanes=L.numClippingPlanes,D.numIntersection=L.numClipIntersection,D.vertexAlphas=L.vertexAlphas,D.vertexTangents=L.vertexTangents,D.toneMapping=L.toneMapping}function n_(k,L,D,B,R){L.isScene!==!0&&(L=we),Je.resetTextureUnits();let he=L.fog,ye=B.isMeshStandardMaterial?L.environment:null,Ee=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:rn,Me=(B.isMeshStandardMaterial?bt:It).get(B.envMap||ye),Pe=B.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Ke=!!D.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ue=!!D.morphAttributes.position,ot=!!D.morphAttributes.normal,_t=!!D.morphAttributes.color,Pt=$i;B.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Pt=y.toneMapping);let Ct=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,Le=Ne.get(B),At=g.state.lights;if(ct===!0&&(re===!0||k!==x)){let _n=k===x&&B.id===v;pe.setState(B,k,_n)}let ut=!1;B.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==At.state.version||Le.outputColorSpace!==Ee||R.isBatchedMesh&&Le.batching===!1||!R.isBatchedMesh&&Le.batching===!0||R.isBatchedMesh&&Le.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Le.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Le.instancing===!1||!R.isInstancedMesh&&Le.instancing===!0||R.isSkinnedMesh&&Le.skinning===!1||!R.isSkinnedMesh&&Le.skinning===!0||R.isInstancedMesh&&Le.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Le.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Le.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Le.instancingMorph===!1&&R.morphTexture!==null||Le.envMap!==Me||B.fog===!0&&Le.fog!==he||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==pe.numPlanes||Le.numIntersection!==pe.numIntersection)||Le.vertexAlphas!==Pe||Le.vertexTangents!==Ke||Le.morphTargets!==Ue||Le.morphNormals!==ot||Le.morphColors!==_t||Le.toneMapping!==Pt||Le.morphTargetsCount!==wt)&&(ut=!0):(ut=!0,Le.__version=B.version);let An=Le.currentProgram;ut===!0&&(An=Va(B,L,R));let mr=!1,Un=!1,yo=!1,Ut=An.getUniforms(),Qn=Le.uniforms;if(Ce.useProgram(An.program)&&(mr=!0,Un=!0,yo=!0),B.id!==v&&(v=B.id,Un=!0),mr||x!==k){Ce.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ut.setValue(W,"projectionMatrix",k.projectionMatrix),Ut.setValue(W,"viewMatrix",k.matrixWorldInverse);let On=Ut.map.cameraPosition;On!==void 0&&On.setValue(W,ze.setFromMatrixPosition(k.matrixWorld)),Ie.logarithmicDepthBuffer&&Ut.setValue(W,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ut.setValue(W,"isOrthographic",k.isOrthographicCamera===!0),x!==k&&(x=k,Un=!0,yo=!0)}if(R.isSkinnedMesh){Ut.setOptional(W,R,"bindMatrix"),Ut.setOptional(W,R,"bindMatrixInverse");let _n=R.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ut.setValue(W,"boneTexture",_n.boneTexture,Je))}R.isBatchedMesh&&(Ut.setOptional(W,R,"batchingTexture"),Ut.setValue(W,"batchingTexture",R._matricesTexture,Je),Ut.setOptional(W,R,"batchingIdTexture"),Ut.setValue(W,"batchingIdTexture",R._indirectTexture,Je),Ut.setOptional(W,R,"batchingColorTexture"),R._colorsTexture!==null&&Ut.setValue(W,"batchingColorTexture",R._colorsTexture,Je));let Dn=D.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&G.update(R,D,An),(Un||Le.receiveShadow!==R.receiveShadow)&&(Le.receiveShadow=R.receiveShadow,Ut.setValue(W,"receiveShadow",R.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Qn.envMap.value=Me,Qn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(Qn.envMapIntensity.value=L.environmentIntensity),Un&&(Ut.setValue(W,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&i_(Qn,yo),he&&B.fog===!0&&ue.refreshFogUniforms(Qn,he),ue.refreshMaterialUniforms(Qn,B,H,ae,g.state.transmissionRenderTarget[k.id]),$r.upload(W,hd(Le),Qn,Je)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&($r.upload(W,hd(Le),Qn,Je),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ut.setValue(W,"center",R.center),Ut.setValue(W,"modelViewMatrix",R.modelViewMatrix),Ut.setValue(W,"normalMatrix",R.normalMatrix),Ut.setValue(W,"modelMatrix",R.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let _n=B.uniformsGroups;for(let On=0,wu=_n.length;On<wu;On++){let Ts=_n[On];le.update(Ts,An),le.bind(Ts,An)}}return An}function i_(k,L){k.ambientLightColor.needsUpdate=L,k.lightProbe.needsUpdate=L,k.directionalLights.needsUpdate=L,k.directionalLightShadows.needsUpdate=L,k.pointLights.needsUpdate=L,k.pointLightShadows.needsUpdate=L,k.spotLights.needsUpdate=L,k.spotLightShadows.needsUpdate=L,k.rectAreaLights.needsUpdate=L,k.hemisphereLights.needsUpdate=L}function s_(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(k,L,D){let B=Ne.get(k);B.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ne.get(k.texture).__webglTexture=L,Ne.get(k.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:D,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,L){let D=Ne.get(k);D.__webglFramebuffer=L,D.__useDefaultFramebuffer=L===void 0};let r_=W.createFramebuffer();this.setRenderTarget=function(k,L=0,D=0){N=k,O=L,b=D;let B=!0,R=null,he=!1,ye=!1;if(k){let Me=Ne.get(k);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(W.FRAMEBUFFER,null),B=!1;else if(Me.__webglFramebuffer===void 0)Je.setupRenderTarget(k);else if(Me.__hasExternalTextures)Je.rebindTextures(k,Ne.get(k.texture).__webglTexture,Ne.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ue=k.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&Ne.has(Ue)&&(k.width!==Ue.image.width||k.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(k)}}let Pe=k.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);let Ke=Ne.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ke[L])?R=Ke[L][D]:R=Ke[L],he=!0):k.samples>0&&Je.useMultisampledRTT(k)===!1?R=Ne.get(k).__webglMultisampledFramebuffer:Array.isArray(Ke)?R=Ke[D]:R=Ke,E.copy(k.viewport),q.copy(k.scissor),j=k.scissorTest}else E.copy(Te).multiplyScalar(H).floor(),q.copy(He).multiplyScalar(H).floor(),j=dt;if(D!==0&&(R=r_),Ce.bindFramebuffer(W.FRAMEBUFFER,R)&&B&&Ce.drawBuffers(k,R),Ce.viewport(E),Ce.scissor(q),Ce.setScissorTest(j),he){let Me=Ne.get(k.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,D)}else if(ye){let Me=L;for(let Pe=0;Pe<k.textures.length;Pe++){let Ke=Ne.get(k.textures[Pe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Pe,Ke.__webglTexture,D,Me)}}else if(k!==null&&D!==0){let Me=Ne.get(k.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Me.__webglTexture,D)}v=-1},this.readRenderTargetPixels=function(k,L,D,B,R,he,ye,Ee=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){Ce.bindFramebuffer(W.FRAMEBUFFER,Me);try{let Pe=k.textures[Ee],Ke=Pe.format,Ue=Pe.type;if(!Ie.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=k.width-B&&D>=0&&D<=k.height-R&&(k.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee),W.readPixels(L,D,B,R,Q.convert(Ke),Q.convert(Ue),he))}finally{let Pe=N!==null?Ne.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(k,L,D,B,R,he,ye,Ee=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me)if(L>=0&&L<=k.width-B&&D>=0&&D<=k.height-R){Ce.bindFramebuffer(W.FRAMEBUFFER,Me);let Pe=k.textures[Ee],Ke=Pe.format,Ue=Pe.type;if(!Ie.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ot),W.bufferData(W.PIXEL_PACK_BUFFER,he.byteLength,W.STREAM_READ),k.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee),W.readPixels(L,D,B,R,Q.convert(Ke),Q.convert(Ue),0);let _t=N!==null?Ne.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,_t);let Pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Up(W,Pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ot),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,he),W.deleteBuffer(ot),W.deleteSync(Pt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,L=null,D=0){let B=Math.pow(2,-D),R=Math.floor(k.image.width*B),he=Math.floor(k.image.height*B),ye=L!==null?L.x:0,Ee=L!==null?L.y:0;Je.setTexture2D(k,0),W.copyTexSubImage2D(W.TEXTURE_2D,D,0,0,ye,Ee,R,he),Ce.unbindTexture()};let o_=W.createFramebuffer(),a_=W.createFramebuffer();this.copyTextureToTexture=function(k,L,D=null,B=null,R=0,he=null){he===null&&(R!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=R,R=0):he=0);let ye,Ee,Me,Pe,Ke,Ue,ot,_t,Pt,Ct=k.isCompressedTexture?k.mipmaps[he]:k.image;if(D!==null)ye=D.max.x-D.min.x,Ee=D.max.y-D.min.y,Me=D.isBox3?D.max.z-D.min.z:1,Pe=D.min.x,Ke=D.min.y,Ue=D.isBox3?D.min.z:0;else{let Dn=Math.pow(2,-R);ye=Math.floor(Ct.width*Dn),Ee=Math.floor(Ct.height*Dn),k.isDataArrayTexture?Me=Ct.depth:k.isData3DTexture?Me=Math.floor(Ct.depth*Dn):Me=1,Pe=0,Ke=0,Ue=0}B!==null?(ot=B.x,_t=B.y,Pt=B.z):(ot=0,_t=0,Pt=0);let wt=Q.convert(L.format),Le=Q.convert(L.type),At;L.isData3DTexture?(Je.setTexture3D(L,0),At=W.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Je.setTexture2DArray(L,0),At=W.TEXTURE_2D_ARRAY):(Je.setTexture2D(L,0),At=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,L.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,L.unpackAlignment);let ut=W.getParameter(W.UNPACK_ROW_LENGTH),An=W.getParameter(W.UNPACK_IMAGE_HEIGHT),mr=W.getParameter(W.UNPACK_SKIP_PIXELS),Un=W.getParameter(W.UNPACK_SKIP_ROWS),yo=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ct.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ct.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Pe),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ke),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ue);let Ut=k.isDataArrayTexture||k.isData3DTexture,Qn=L.isDataArrayTexture||L.isData3DTexture;if(k.isDepthTexture){let Dn=Ne.get(k),_n=Ne.get(L),On=Ne.get(Dn.__renderTarget),wu=Ne.get(_n.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,On.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,wu.__webglFramebuffer);for(let Ts=0;Ts<Me;Ts++)Ut&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,R,Ue+Ts),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,he,Pt+Ts)),W.blitFramebuffer(Pe,Ke,ye,Ee,ot,_t,ye,Ee,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(R!==0||k.isRenderTargetTexture||Ne.has(k)){let Dn=Ne.get(k),_n=Ne.get(L);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,o_),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,a_);for(let On=0;On<Me;On++)Ut?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dn.__webglTexture,R,Ue+On):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dn.__webglTexture,R),Qn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_n.__webglTexture,he,Pt+On):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_n.__webglTexture,he),R!==0?W.blitFramebuffer(Pe,Ke,ye,Ee,ot,_t,ye,Ee,W.COLOR_BUFFER_BIT,W.NEAREST):Qn?W.copyTexSubImage3D(At,he,ot,_t,Pt+On,Pe,Ke,ye,Ee):W.copyTexSubImage2D(At,he,ot,_t,Pe,Ke,ye,Ee);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Qn?k.isDataTexture||k.isData3DTexture?W.texSubImage3D(At,he,ot,_t,Pt,ye,Ee,Me,wt,Le,Ct.data):L.isCompressedArrayTexture?W.compressedTexSubImage3D(At,he,ot,_t,Pt,ye,Ee,Me,wt,Ct.data):W.texSubImage3D(At,he,ot,_t,Pt,ye,Ee,Me,wt,Le,Ct):k.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,he,ot,_t,ye,Ee,wt,Le,Ct.data):k.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,he,ot,_t,Ct.width,Ct.height,wt,Ct.data):W.texSubImage2D(W.TEXTURE_2D,he,ot,_t,ye,Ee,wt,Le,Ct);W.pixelStorei(W.UNPACK_ROW_LENGTH,ut),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,An),W.pixelStorei(W.UNPACK_SKIP_PIXELS,mr),W.pixelStorei(W.UNPACK_SKIP_ROWS,Un),W.pixelStorei(W.UNPACK_SKIP_IMAGES,yo),he===0&&L.generateMipmaps&&W.generateMipmap(At),Ce.unbindTexture()},this.initRenderTarget=function(k){Ne.get(k).__webglFramebuffer===void 0&&Je.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Je.setTextureCube(k,0):k.isData3DTexture?Je.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Je.setTexture2DArray(k,0):Je.setTexture2D(k,0),Ce.unbindTexture()},this.resetState=function(){O=0,b=0,N=null,Ce.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Zt=[{id:"pass",name:"Mountain Pass",env:"desert",laps:0,out:635.1,stars:0,pts:[[0,0,20],[0,250,20],[87,480,24],[319,640,32],[609,700,40],[870,820,46],[928,1020,44],[783,1200,38],[551,1330,36],[493,1520,42],[667,1700,50],[986,1760,52],[1276,1860,44],[1392,2060,34],[1305,2280,28],[1276,2520,26],[1305,2760,26],[1350,3010,26],[1420,3230,26]]},{id:"pine",name:"Pine Valley",env:"forest",laps:2,stars:2,pts:[[0,0,10],[0,220,10],[-20,420,14],[-130,560,20],[-300,590,26],[-420,490,28],[-460,320,24],[-570,200,18],[-720,120,14],[-760,-40,12],[-650,-170,10],[-470,-170,9],[-320,-120,9],[-170,-200,8],[-30,-180,8]]},{id:"coast",name:"Sunset Coast",env:"coast",laps:0,out:622.8,stars:5,pts:[[0,0,14],[0,260,14],[-88,500,18],[-315,680,26],[-420,880,32],[-280,1080,30],[-35,1220,22],[70,1420,14],[-70,1620,12],[-385,1740,16],[-665,1880,24],[-735,2090,30],[-595,2290,26],[-350,2450,16],[-280,2660,10],[-315,2900,9],[-332,3100,9],[-360,3340,9],[-430,3560,9]]},{id:"neon",name:"Neon Harbour",env:"city",laps:2,stars:9,pts:[[0,0,6],[0,300,6],[30,480,6],[170,570,6],[380,570,6],[520,480,6],[560,320,6],[680,210,6],[860,180,6],[950,60,6],[900,-100,6],[740,-170,6],[520,-160,6],[370,-220,6],[190,-270,6],[40,-200,6]]},{id:"snow",name:"Snow Summit",env:"snow",laps:0,out:618.8,stars:13,pts:[[0,0,30],[0,240,30],[108,440,38],[324,560,50],[594,560,62],[796,660,72],[810,850,80],[621,980,86],[364,1020,92],[202,1160,96],[243,1350,92],[459,1460,82],[729,1480,70],[945,1580,58],[999,1780,48],[878,1970,42],[756,2150,38],[756,2380,36],[756,2600,36],[770,2840,36],[830,3060,36]]},{id:"storm",name:"Storm Ridge",env:"storm",laps:2,stars:18,pts:[[0,0,40],[0,260,42],[60,450,50],[230,540,60],[410,480,66],[520,330,64],[690,260,58],[860,340,50],[1010,240,44],[1020,50,40],[880,-80,38],[690,-60,40],[540,-160,44],[380,-260,44],[180,-270,42],[40,-180,40]]}],je=(i,e,t)=>i<e?e:i>t?t:i,Ze=(i,e,t)=>i+(e-i)*t,Nn=(i,e,t)=>(t=je((t-i)/(e-i),0,1),t*t*(3-2*t));function wn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function UO(i,e){let t=i.length,n=[],s=r=>e?i[(r+t)%t]:r<0?i[0].map((o,a)=>2*o-i[1][a]):r>=t?i[t-1].map((o,a)=>2*o-i[t-2][a]):i[r];for(let r=0;r<(e?t:t-1);r++){let o=[s(r-1),s(r),s(r+1),s(r+2)],a=[0];for(let c=1;c<4;c++)a[c]=a[c-1]+Math.sqrt(Math.hypot(o[c][0]-o[c-1][0],o[c][1]-o[c-1][1]));for(let c=0;c<60;c++){let l=Ze(a[1],a[2],c/60),u=(_,w,m,g)=>_.map((z,p)=>z+(w[p]-z)*(l-a[m])/(a[g]-a[m])),h=u(o[0],o[1],0,1),f=u(o[1],o[2],1,2),d=u(o[2],o[3],2,3);n.push(u(u(h,f,0,2),u(f,d,1,3),1,2))}}return n.push(e?n[0]:i[t-1]),n}function pg(i){let e=i.laps>0,t=UO(i.pts,e),n=[0];for(let O=1;O<t.length;O++)n[O]=n[O-1]+Math.hypot(t[O][0]-t[O-1][0],t[O][1]-t[O-1][1]);let s=Math.round(n.at(-1)/2),r=n.at(-1)/s,o=e?s:s+1,a=new Float64Array(o),c=new Float64Array(o),l=new Float64Array(o);for(let O=0,b=0;O<o;O++){let N=O*r;for(;b<n.length-2&&n[b+1]<N;)b++;let v=(N-n[b])/(n[b+1]-n[b]||1);a[O]=Ze(t[b][0],t[b+1][0],v),c[O]=-Ze(t[b][1],t[b+1][1],v),l[O]=Ze(t[b][2],t[b+1][2],v)}let u=O=>e?(O%o+o)%o:je(O,0,o-1),h=(O,b,N)=>{for(let v=0;v<N;v++){let x=new Float64Array(o),E=0;for(let q=-b;q<=b;q++)E+=O[u(q)];for(let q=0;q<o;q++)x[q]=E/(2*b+1),E+=O[u(q+b+1)]-O[u(q-b)];O=x}return O},f=[a[0],c[0],a[o-1],c[o-1]];a=h(a,6,2),c=h(c,6,2),l=h(l,22,2),e||(a[0]=f[0],c[0]=f[1],a[o-1]=f[2],c[o-1]=f[3]);let d=new Float64Array(o),_=0;for(let O=0;O<o;O++){let b=u(O-1),N=u(O+1),v=Math.atan2(-(a[N]-a[b]),-(c[N]-c[b]));for(;v-_>Math.PI;)v-=2*Math.PI;for(;v-_<-Math.PI;)v+=2*Math.PI;d[O]=_=v}let w=new Float64Array(o),m=new Float64Array(o);for(let O=0;O<o;O++){let b=u(O-1),N=u(O+1),v=Math.hypot(a[N]-a[b],c[N]-c[b])||1,x=d[N]-d[b];x=Math.atan2(Math.sin(x),Math.cos(x)),w[O]=-x/v,m[O]=(l[N]-l[b])/v}w=h(w,7,2);let g=Float64Array.from(w,O=>je(O*9,-.085,.085)),z=s*r,p={def:i,id:i.id,closed:e,N:o,ds:r,len:z,X:a,Y:l,Z:c,H:d,K:w,G:m,B:g,start:e?0:70,wrap:O=>e?(O%z+z)%z:je(O,0,z-.01),at(O,b={}){O=p.wrap(O)/r;let N=Math.min(Math.floor(O),o-1),v=u(N+1),x=O-N;b.x=Ze(a[N],a[v],x),b.y=Ze(l[N],l[v],x),b.z=Ze(c[N],c[v],x);let E=d[v]-d[N];return E>3&&(E-=2*Math.PI),E<-3&&(E+=2*Math.PI),b.h=d[N]+E*x,b.k=Ze(w[N],w[v],x),b.g=Ze(m[N],m[v],x),b.b=Ze(g[N],g[v],x),b},point(O,b,N={}){return p.at(O,N),N.x+=Math.cos(N.h)*b,N.z-=Math.sin(N.h)*b,N.y-=b*N.b,N},k:O=>w[Math.min(Math.floor(p.wrap(O)/r),o-1)]};p.total=e?z*i.laps:z-p.start-i.out;let y=48,M=new Map;for(let O=0;O<o;O+=2){let b=Math.floor(a[O]/y)+","+Math.floor(c[O]/y);(M.get(b)||M.set(b,[]).get(b)).push(O)}return p.near=(O,b,N=6)=>{let v=Math.floor(O/y),x=Math.floor(b/y),E=1e12,q=-1;for(let F=0;F<=N;F++){for(let $=-F;$<=F;$++)for(let te=-F;te<=F;te++){if(Math.max(Math.abs($),Math.abs(te))!==F)continue;let ae=M.get(v+$+","+(x+te));if(ae)for(let H of ae){let ge=(a[H]-O)**2+(c[H]-b)**2;ge<E&&(E=ge,q=H)}}if(q>=0&&E<(F*y)**2)break}if(q<0)return null;let j=(O-a[q])*Math.cos(d[q])-(b-c[q])*Math.sin(d[q]);return{i:q,d:Math.sqrt(E),a:j,s:q*r}},p}var fa=1/120,jh=[{top:78,acc:15,grip:25,nitro:3.2},{top:84,acc:19.8,grip:25.2,nitro:3.4},{top:95,acc:21.8,grip:30,nitro:4.8}],Cl=4.6,Ph=2.02,LO={steer:0,gas:0,brake:1},RO=.5,VO=300,IO=12,PO=i=>Math.round(i.total/130),jO=20,Xh=[{top:76.5,acc:14.6,grip:24.6,nitro:3,skill:.9},{top:84,acc:17,grip:26.6,nitro:3.2,skill:.92},{top:93,acc:20,grip:29,nitro:3.6,skill:.95}],sr={hit:.1,scrape:5,drag:.19,wait:.05,chase:.085,self:3.1,easy:.6};function no(i,e={}){return{spec:i,s:0,prog:0,a:0,v:0,psi:0,st:0,slip:0,nitro:1,boost:!1,drift:!1,driftT:0,touch:0,hit:0,bump:0,air:0,draft:!1,brake:!1,thr:0,fin:0,rank:1,...e}}var XO=(i,e)=>je((i.k(e+30)+i.k(e+65))*.5*620,-5.2,5.2);function KO(i,e,t,n){let s=200;for(let r=0;r<230;r+=14){let o=Math.abs(i.k(e+r))+1e-5;s=Math.min(s,Math.sqrt(t/o+2*n*r))}return s}function Kh(i,e,t,{skill:n=1,seed:s=1,easy:r=sr.easy,duel:o=""}={}){let a=wn(s),c=[e,...t],l=c.length;c.forEach((p,y)=>{let M=o?y<2?4:y-2:p===e?l-1:y-1;p.prog=-7-M*8.5,p.a=o&&y<2?y===0==(o==="host")?-3.3:3.3:M%2?3.3:-3.3,p.remote=!!o&&(y===1||y>1&&o==="guest"),p.s=i.start+p.prog,p.lane=(a()-.5)*3.4,p.ph=a()*9,p.pace=n*(1+(.018*(l-2-(y-1))-.03)),p.fin=0});let u={T:i,cars:c,player:e,duel:o,t:-3.2,ends:0,events:[],near:0};u.order=[...c].sort((p,y)=>y.prog-p.prog),u.order.forEach((p,y)=>p.rank=y+1);let h=(p,y,M)=>{y===e&&u.events.push({type:p,x:M})};function f(p,y){let M=Math.sign(p.a);if(Math.abs(p.a)<8.75){p.touch=Math.max(0,p.touch-y*4);return}let O=Math.max(0,p.v*Math.sin(p.psi*M));p.a=M*8.75,p.touch<=0&&O>1.2?(p.v-=Math.min(O*.8+p.v*sr.hit,p.v*.25),p.hit=Math.min(1,O/16),h("rail",p,p.hit)):p.v>12&&(p.v-=y*(sr.scrape+p.v*sr.drag)),p.touch=.3,p.psi=M*Math.min(p.psi*M,0)-M*Math.min(.05,O*.004),p.v=Math.max(p.v,6*(p.thr>0))}function d(p,y,M){let O=p.spec,b=i.at(p.s),N=y.drift&&Math.abs(p.st)>.25&&p.v>17;p.thr=y.gas,p.brake=y.brake>0,p.st+=je(y.steer-p.st,-M*(y.steer?5.5:8),M*(y.steer?5.5:8)),!y.nitro||p.nitro>RO?p.dry=!1:p.nitro<=.01&&(p.dry=!0),p.boost=!!(y.nitro&&!p.dry&&p.nitro>.01&&p.v>4&&!y.brake),N?(p.drift||(p.driftSide=Math.sign(p.st)),p.driftT+=M):p.drift&&(p.driftT>.8&&(p.nitro=Math.min(1,p.nitro+.06),h("driftEnd",p,p.driftT)),p.driftT=0),p.drift=N,p.nitro=je(p.nitro+M*(p.boost?-1/O.nitro:N?.13:p.draft?.06:.022),0,1);let v=O.top*(p.boost?1.2:1)*(p.draft?1.045:1),x=y.brake?-36:y.gas?O.acc*(1-(p.v/v)**1.7)+(p.boost?13*(1-(p.v/v)**4):0):-4-p.v*.05;p.v>v&&(x=Math.min(x,-9)),x-=b.g*6,N&&(x-=3.6),p.v=Math.max(0,p.v+x*M);let E=b.k*p.v,q=O.grip*(N?1.42:1)*(y.brake?.9:1)/Math.max(p.v,9),j=E*r+p.st*Math.min(1.25,.34+19/Math.max(p.v,10))*(N?1.25:1);j=je(j,-q,q);let F=Math.max(0,Math.abs(E)-q),$=j-E;Math.abs(p.st)<.12&&($-=p.psi*sr.self),p.psi=je(p.psi+$*M,-.5,.5),p.slide=F,p.slip=Ze(p.slip,N?p.st*.52:p.st*.05*Math.min(1,p.v/30)+je(F*2,0,.1)*Math.sign(b.k),1-Math.exp(-M*(N?5:7))),p.a+=p.v*Math.sin(p.psi)*M,p.prog+=p.v*Math.cos(p.psi)/(1-je(p.a*b.k,-.4,.4))*M}function _(p,y){let M=p.spec,O=i.at(p.s),b=(o?Math.max(e.prog,c[1].prog):e.prog)-p.prog,N=je(b/420,-sr.wait,sr.chase),v=Math.min(M.top*p.pace*(1+N),KO(i,p.s,M.grip*1.12*p.pace*(1+N*.6),24)),x=XO(i,p.s)+p.lane+Math.sin(u.t*.35+p.ph)*.7;for(let j of c)if(j!==p){let F=j.prog-p.prog;F>0&&F<9+p.v*.35&&Math.abs(j.a-p.a)<2.7&&j.v<p.v+2&&(x=j.a+(j.a>0?-3.3:3.3),F<Cl+2.2&&(v=Math.min(v,j.v-.5)))}p.boost=p.nitro>.3&&b>25&&Math.abs(O.k)<.002||p.boost&&p.nitro>.02&&b>5,p.nitro=je(p.nitro+y*(p.boost?-1/M.nitro:.04),0,1),p.boost&&(v*=1.08);let E=v-p.v;p.brake=E<-3,p.v+=je(E*3,-27,M.acc*(1-(p.v/(M.top*1.25))**2)+(p.boost?6:0))*y,p.v=Math.max(0,p.v),x=je(x,-7.6,7.6);let q=je((x-p.a)*.9,-1,1)*Math.min(5.5,p.v*.16);p.lat=Ze(p.lat||0,q,1-Math.exp(-y*3)),p.a+=p.lat*y,p.psi=p.v>3?Math.atan2(p.lat,p.v):0,p.st=je(O.k*90+p.psi*3,-1,1),p.slip=Ze(p.slip,je(O.k*p.v*p.v/M.grip,-1,1)*.06,y*4),p.prog+=p.v*Math.cos(p.psi)/(1-je(p.a*O.k,-.4,.4))*y}let w=p=>{let y=c.indexOf(p);return o==="guest"&&y<2?1-y:y};function m(p,y){let M=0;for(let E of c)E!==p&&E.fin&&(E.fin<p.fin||E.fin===p.fin&&w(E)<w(p))&&M++;p.home||(p.home=!0,p.lat=p.v*Math.sin(p.psi));let O=i.at(p.s),b=i.total+VO-M*IO-p.prog,N=Math.sqrt(Math.max(0,b)*26),v=p.v;p.v=v>N?Math.max(N,v-34*y):v>42?v-8*y:Math.min(N,v+9*y,Math.max(v,42)),b<.05&&p.v<1&&(p.v=0),p.thr=p.v>v?.5:0,p.brake=p.v<v-10*y,p.boost=p.drift=!1,p.driftT=0;let x=je(((M%2?3.4:-3.4)-p.a)*.9,-1,1)*Math.min(4.5,p.v*.12);p.lat=je(Ze(p.lat,x,1-Math.exp(-y*3)),-p.v*.2,p.v*.2),p.a+=p.lat*y,p.v>.5&&(p.psi=Math.atan2(p.lat,p.v)),p.st=je(O.k*90+p.psi*3,-1,1),p.slip=Ze(p.slip,0,1-Math.exp(-y*5)),p.prog+=Math.min(p.v*Math.cos(p.psi)/(1-je(p.a*O.k,-.4,.4))*y,Math.max(0,b)||p.v*y)}function g(p,y){let M=p.net;if(!M)return;let O=u.t-M.t,b=je(O,0,1),N=Math.min(b,.25);O>1&&(M.v=Math.max(0,M.v-22*y)),p.v=Ze(p.v,Math.max(0,M.v+M.acc*N),1-Math.exp(-y*14)),p.psi=Ze(p.psi,M.psi,1-Math.exp(-y*12)),p.slip=Ze(p.slip,M.slip,1-Math.exp(-y*12)),p.st=Ze(p.st,M.st,1-Math.exp(-y*12));let v=1-Math.exp(-y*7),x=M.prog+M.v*b+M.acc*N*N*.5-p.prog,E=je(M.a+M.v*Math.sin(M.psi)*N,-8.75,8.75);p.prog+=Math.abs(x)>30?x:p.v*y+x*v,p.a=je(p.a+p.v*Math.sin(p.psi)*y+(E-p.a)*v,-8.75,8.75),p.lat=p.v*Math.sin(p.psi)}u.report=(p,y,M)=>{if(!p||!p.remote||!Array.isArray(M)||M.length<8||![y,...M].every(Number.isFinite))return;let O=p.net;if(O&&y<=O.t)return;let b=je(M[2],0,140);p.net={t:Math.min(y,u.t+.5),prog:je(M[0],-80,i.total+900),a:je(M[1],-8.75,8.75),v:b,psi:je(M[3],-.5,.5),slip:je(M[4],-1,1),st:je(M[5],-1,1),acc:O?je((b-O.v)/Math.max(y-O.t,.02),-36,22):0},p.brake=!!(M[6]&1),p.boost=!!(M[6]&2),p.drift=!!(M[6]&4),p.thr=M[6]&8?1:0,M[7]>0&&!p.fin&&(p.fin=M[7])},u.pack=p=>[+p.prog.toFixed(2),+p.a.toFixed(2),+p.v.toFixed(2),+p.psi.toFixed(3),+p.slip.toFixed(3),+p.st.toFixed(2),(p.brake?1:0)|(p.boost?2:0)|(p.drift?4:0)|(p.thr?8:0),+p.fin.toFixed(3)],u.adopt=()=>{for(let p of c)p.remote=!1};function z(){for(let p=0;p<l;p++)for(let y=p+1;y<l;y++){let M=c[p],O=c[y],b=O.prog-M.prog,N=O.a-M.a;if(!(Math.abs(b)>=Cl||Math.abs(N)>=Ph)){if(Cl-Math.abs(b)<(Ph-Math.abs(N))*1.4){let[v,x]=b>0?[M,O]:[O,M],E=v.v-x.v,q=Cl-Math.abs(b);if(v.remote||(v.prog-=q*.7),x.remote||(x.prog+=q*.3),E>0){v.remote||(v.v-=E*.72),x.remote||(x.v+=E*.34);let j=je(E/22,0,1);if(j>.06)for(let F of[v,x])F.bump=j,h("bump",F,j)}}else{let v=(Ph-Math.abs(N))/2+.01,x=Math.sign(N)||1;M.remote||(M.a-=x*v),O.remote||(O.a+=x*v);for(let[E,q]of[[M,-x],[O,x]])E.remote||(E.psi+=q*.012,E.lat!==void 0&&(E.lat=q*2.6),E===e&&!E.bump&&(E.bump=.25,h("bump",E,.25)));M.v*=.9995,O.v*=.9995}for(let v of[M,O])v.a=je(v.a,-8.75,8.75)}}}return u.step=(p,y=fa)=>{if(u.t+=y,u.t<0)return;for(let O of c)O.remote?g(O,y):O.fin?m(O,y):O===e||O.dnf?d(O,O.dnf?LO:p,y):_(O,y),O.remote||f(O,y),O.hit=Math.max(0,O.hit-y*2.6),O.bump=Math.max(0,O.bump-y*3);if(z(),e.draft=!1,!e.fin){for(let O of c)if(O!==e){let b=O.prog-e.prog;b>5&&b<26&&Math.abs(O.a-e.a)<1.7&&e.v>30&&(e.draft=!0);let N=O.gap;O.gap=b,N>0&&b<=0&&Math.abs(O.a-e.a)<2.9&&e.v>O.v+2&&e.v>35&&(u.near++,e.nitro=Math.min(1,e.nitro+.07),h("pass",e,1))}}for(let O of c)O.s=i.wrap(i.start+O.prog),!O.fin&&!O.remote&&O.prog>=i.total&&(O.fin=u.t,O===e&&u.events.push({type:"finish"}));let M=[...c].sort((O,b)=>(O.fin||1e9)-(b.fin||1e9)||b.prog-O.prog);M.forEach((O,b)=>O.rank=b+1),u.order=M,!e.fin&&!e.dnf&&(!u.ends&&(c.every(O=>O===e||O.fin||O.dnf)||u.t>i.total/jO)&&(u.ends=u.t+PO(i)),u.ends&&u.t>=u.ends&&(e.dnf=!0,u.events.push({type:"dnf"})))},u.lap=()=>i.closed?je(Math.floor(e.prog/i.len)+1,1,i.def.laps):0,u}var xn=()=>performance.now(),gg=()=>{var e;let i=(e=document.querySelector("meta[name=race-server]"))==null?void 0:e.content;return i?new URL(i,location.href).href.replace(/^http/,"ws"):""},Zh=()=>!!gg(),Qh=i=>{let e=document.querySelector("meta[name=race-server]");return e?(e.dataset.page||location.origin+location.pathname)+"?room="+i:""},me={host:!1,code:"",peer:null,rtt:0,off:0,round:0,free:!0,swap:24e4},En=null,es={},da=[],Tl=0,mg=0,jt=null,xs=[],_g=0,Dh=0,El=0,Nl=0,Fh=new Set,yg=0,Gl=0,Jh=0,Ei=!1,wg=i=>{es=i},xg=["s","p","q","rtt","ok"],pa=i=>{(En==null?void 0:En.readyState)===1&&En.send(JSON.stringify(i))},Tn=i=>{if(me.peer!==null){if(xg.includes(i.k))return pa(i);xs.length>60||(i={...i,i:Dh,n:++_g},xs.push(i),pa(i))}};function FO(i){if(i.i!==El){if(i.n!==1||Fh.has(i.i))return!1;Fh.add(El=i.i),Nl=0}let e=i.n===Nl+1;return e&&Nl++,pa({k:"ok",i:El,n:Nl}),e}var vg=()=>xn()+me.off;function YO(){clearInterval(Tl),clearInterval(mg),Object.assign(me,{host:!1,code:"",peer:null,rtt:0,off:0,free:!0}),da=[],xs=[],El=0,Fh.clear(),jt=null,Ei=!1}function hi(i,e){if(i){i.onopen=i.onclose=i.onmessage=i.onerror=null;try{e&&i.readyState===1&&i.send("!bye"),i.close()}catch{}}}function ma(){let i=En;En=null,YO(),hi(i,!0)}var ga=i=>{ma(),es.fail(i)};function Bh(){me.peer=null,me.free=!0,clearInterval(Tl),Jh=xn(),me.host||ma(),es.left()}var Og=i=>new Promise(e=>setTimeout(e,i)),Hh=()=>new Promise((i,e)=>{let t,n=()=>{clearTimeout(s),hi(t),e(["no","offline"])},s=setTimeout(n,9e3);try{t=new WebSocket(gg())}catch{return n()}t.onopen=()=>{clearTimeout(s),i(t)},t.onclose=n}),Wl=(i,e)=>new Promise(t=>{let n=r=>{clearTimeout(s),t(r)},s=setTimeout(()=>n(["no","offline"]),9e3);i.onclose=()=>n(["no","offline"]),i.onmessage=r=>{let o=String(r.data).slice(1).split(" ");["room","joined","again"].includes(o[0])?i.onmessage=a=>{jt&&DO(String(a.data),i)}:i.onmessage=null,n(o)},i.send(e)});async function Sg(i,e,t){let n=xn()+e;for(let s=2;;s=Math.min(s+2,6)){let r=Array.from({length:s},async()=>{let o=await Hh(),a=await Wl(o,"!find "+i);if(a[0]==="here")return o;throw hi(o),a});try{let o=await Promise.any(r);for(let a of r)a.then(c=>{c!==o&&hi(c)},()=>{});return o}catch(o){let a=o.errors;if(a.some(c=>c[2]==="sure"))throw"none";if(xn()>n||!t())throw a.every(c=>c[1]==="offline")?"offline":"none"}await Og(250)}}var Yh=!1;function Mg(i){$h(i),Yh&&me.peer===null?ef(jt.me):!Yh&&me.peer!==null&&Bh()}function $h(i){En=i,yg=xn(),i.onclose=()=>{En===i&&(En=null,kg())},xs.forEach(pa)}async function zg(i,e){let t=await Sg(me.code,e,()=>jt===i);if(jt!==i)throw hi(t),"gone";let n=await Wl(t,`!back ${me.code} ${i.side} ${i.key}`);if(n[0]!=="again"||jt!==i)throw hi(t),n[1]==="offline"?"offline":"gone";return Yh=n[1]==="1",t}async function kg(){let i=jt,e=xn()+11e3;if(!(!i||Ei)){for(Ei=!0;jt===i&&!En;)try{let t=await zg(i,Math.max(0,e-xn()-1500));return Ei=!1,Mg(t)}catch(t){if(jt!==i)return;if(t==="gone"||xn()>e-600)break;await Og(300)}if(jt===i){if(me.host&&me.peer===null)try{let t=await Hh(),n=await Wl(t,"!new "+me.code);if(jt===i&&n[0]==="room")return i.key=n[2],me.code=n[1],Ei=!1,$h(t),es.room();hi(t,!0)}catch{}jt===i&&(Ei=!1,ga("lost"))}}}async function ZO(){let i=jt,e=En;Ei=!0;try{let t=await zg(i,8e3);Ei=!1,Mg(t),e&&(e.onclose=null,setTimeout(()=>hi(e),3e3))}catch{if(jt!==i)return;Ei=!1,En||kg()}}function QO(){let i=xn();if(jt){if(me.peer!==null&&xs.forEach(pa),me.peer!==null){if(i-Gl>(me.free?15e4:25e3))return Bh()}else if(i-Jh>20*6e4)return ga("idle");En&&!Ei&&i-yg>me.swap*(me.host?1:.8)&&ZO()}}var ef=i=>{me.peer={},Gl=xn(),xs=[],_g=0,Dh=1+Math.floor(Math.random()*1e9),Tn({k:"hi",v:1,...i})};async function tf(i,e){ma();let t={side:i?"g":"h",key:"",me:e};me.host=!i,jt=t;try{let n=i?await Sg(i,14e3,()=>jt===t):await Hh();if(jt!==t)return hi(n);let s=await Wl(n,i?"!join "+i:"!new");if(jt!==t)return hi(n,!0);if(s[0]==="no")return hi(n),ga(s[1]);t.key=s[2],me.code=s[1],Jh=Gl=xn(),$h(n),mg=setInterval(QO,700),me.host?es.room():ef(e)}catch(n){jt===t&&ga(Array.isArray(n)?n[1]:String(n))}}function DO(i,e){if(i[0]==="!"){if(e!==En)return;i==="!peer"?ef(jt.me):i==="!left"&&(me.peer!==null||!me.host)&&Bh();return}let t;try{t=JSON.parse(i)}catch{return}if(!(!t||typeof t!="object"||me.peer===null)){if(Gl=xn(),t.k==="ok"){t.i===Dh&&(xs=xs.filter(n=>n.n>t.n));return}if(!(!xg.includes(t.k)&&!FO(t)))if(t.k==="hi"){if(t.v!==1)return ga("version");if(me.peer={car:t.car|0,paint:t.paint|0},!me.host){clearInterval(Tl);let n=()=>Tn({k:"p",a:xn()});n(),Tl=setInterval(n,1e3);for(let s=1;s<5;s++)setTimeout(n,s*150)}es.peer()}else if(t.k==="p")Tn({k:"q",a:t.a,b:xn()});else if(t.k==="q"){let n=xn(),s=n-t.a;if(!(s>=0&&s<9e3&&Number.isFinite(t.b)))return;da.push([s,t.b-(t.a+n)/2]),da.length>12&&da.shift();let r=[...da].sort((o,a)=>o[0]-a[0])[0];me.rtt=r[0],me.off=r[1],Tn({k:"rtt",v:Math.round(r[0])}),es.ping()}else t.k==="rtt"?(me.rtt=Math.min(9999,Math.max(0,+t.v||0)),es.ping()):es.msg(t)}}var bg={desert:{sky:{top:2845880,mid:9420772,hor:15784120,low:11897954,sun:[-.55,.42,-.72],sunCol:16773328,sunSize:1,cloud:.42,cloudCol:16777215,cloudDark:11121860,ridge:[.085,11041372],stars:0},fog:[14929328,.00125],sun:[16769720,3.5],hemi:[13624319,11105354,.75],envI:.75,exp:1.02,soil:[14727564,.9],rock:[16763296,1.05],steep:[.16,.34],road:[12763325,.84],wall:38,wallW:16,bias:.25,drop:26,hills:34,strata:7.5,line:16760362,props:{cactus:5,rock:7,bush:16}},forest:{sky:{top:3900105,mid:11129580,hor:15397350,low:7309922,sun:[.5,.55,-.66],sunCol:16775910,sunSize:1,cloud:.52,cloudCol:16777215,cloudDark:10729158,ridge:[.07,7180166],stars:0},fog:[13623519,.00155],sun:[16773586,3.3],hemi:[13953535,5861436,.8],envI:.7,exp:1,soil:[8823372,.5],rock:[12170150,.45],steep:[.24,.42],road:[11909049,.86],wall:10,wallW:34,bias:.1,drop:10,hills:52,line:16777215,props:{pine:30,leaf:12,rock:3,tuft:60},kerb:1},coast:{sky:{top:3105453,mid:10335439,hor:16764820,low:6258572,sun:[.8,.2,-.58],sunCol:16765066,sunSize:1.7,cloud:.46,cloudCol:16769988,cloudDark:11111068,ridge:[.03,10841962],stars:0},fog:[15123362,85e-5],sun:[16763278,3.5],hemi:[12900080,8220501,.95],envI:.8,exp:1.04,soil:[11117160,.55],rock:[14205862,.5],steep:[.2,.38],road:[12235952,.8],wall:26,wallW:20,bias:.45,drop:0,hills:40,sea:1,line:16777215,props:{palm:7,rock:5,bush:12,tuft:26,lamp:1}},city:{sky:{top:330004,mid:1055288,hor:3877468,low:658712,sun:[-.4,.5,-.75],sunCol:11126015,sunSize:.9,cloud:.35,cloudCol:4867698,cloudDark:1184810,ridge:[0,0],stars:.8,skyline:1},fog:[2301762,.0019],sun:[10334975,.9],hemi:[7635148,3812424,1.5],envI:1.5,exp:1.3,soil:[3816774,.1],rock:[5593702,.1],steep:[.9,.99],road:[9278371,.34],wall:0,wallW:10,bias:0,drop:0,hills:0,flat:1,night:1,wet:.75,line:16777215,props:{building:1,lamp:1,box:1},kerb:1,concrete:1},snow:{sky:{top:5210040,mid:11849702,hor:15985897,low:13621732,sun:[-.62,.3,-.72],sunCol:16773340,sunSize:1.3,cloud:.55,cloudCol:16777215,cloudDark:10465992,ridge:[.11,11124436],stars:0},fog:[14543090,.0018],sun:[16771535,3],hemi:[14083839,11123148,1],envI:.7,exp:.95,soil:[16054527,.05],rock:[11120827,.25],steep:[.3,.44],road:[12831443,.66],snow:1,wall:26,wallW:24,bias:.1,drop:36,hills:80,line:16760362,props:{pineS:22,rock:4},fall:"snow"},storm:{sky:{top:1317412,mid:2897476,hor:5661035,low:1843494,sun:[.35,.5,-.8],sunCol:9413821,sunSize:.2,cloud:.95,cloudCol:6122362,cloudDark:1514790,ridge:[.1,2831421],stars:0},fog:[4937570,.0025],sun:[11847388,1.3],hemi:[9677250,4474428,1.5],envI:1.2,exp:1.22,soil:[6713420,.4],rock:[9277330,.3],steep:[.2,.38],road:[9146519,.3],wall:34,wallW:16,bias:.15,drop:44,hills:60,night:.6,wet:.9,line:16777215,props:{pine:14,rock:6,tuft:30,lamp:.34},fall:"rain",kerb:1}};var Wt=i=>new We(i),mn=A;tt.opaque_fragment+=`
if(!(gl_FragColor.r<1e4&&gl_FragColor.g<1e4&&gl_FragColor.b<1e4))gl_FragColor.rgb=vec3(0.);
`;var _a=new Uint8Array(512);{let i=wn(77),e=[...Array(256).keys()];for(let t=255;t;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let t=0;t<512;t++)_a[t]=e[t&255]}function ts(i,e){let t=Math.floor(i),n=Math.floor(e);i-=t,e-=n,i=i*i*(3-2*i),e=e*e*(3-2*e);let s=(r,o)=>_a[_a[t+r&255]+(n+o&255)]/255;return Ze(Ze(s(0,0),s(1,0),i),Ze(s(0,1),s(1,1),i),e)}var Cg=(i,e,t=4)=>{let n=0,s=.5,r=0;for(let o=0;o<t;o++)n+=s*ts(i,e),r+=s,i=i*2.03+17,e=e*2.03+9,s*=.5;return n/r},fi;function Gg(){if(fi)return fi;let i=256,e=new Uint8Array(i*i*4),t=(n,s,r,o)=>_a[_a[(n%r+r)%r+o]+(s%r+r)%r]/255;for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=0,o=.5,a=0;for(let l=8,u=0;l<=128;l*=2,u++){let h=s/i*l,f=n/i*l,d=Math.floor(h),_=Math.floor(f),w=h-d,m=f-_;w=w*w*(3-2*w),m=m*m*(3-2*m),r+=o*Ze(Ze(t(d,_,l,u),t(d+1,_,l,u),w),Ze(t(d,_+1,l,u),t(d+1,_+1,l,u),w),m),a+=o,o*=.5}let c=(n*i+s)*4;e[c]=e[c+1]=e[c+2]=je((r/a-.5)*1.5+.5,0,1)*255,e[c+3]=255}return fi=new Xs(e,i,i),fi.wrapS=fi.wrapT=Sn,fi.magFilter=Jt,fi.minFilter=jn,fi.generateMipmaps=!0,fi.anisotropy=4,fi.needsUpdate=!0,fi}var JO=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.07+vec2(13.1,7.7);a*=.5;}return s;}`;function BO(i,e){let t=new tn(2048,1024,{type:Cn,magFilter:Jt,minFilter:Jt});t.texture.mapping=Fr,t.texture.wrapS=Sn;let n=h=>({value:h}),s=new mn(...e.sun).normalize(),r=new Vt({depthTest:!1,uniforms:{top:n(Wt(e.top)),mid:n(Wt(e.mid)),hor:n(Wt(e.hor)),low:n(Wt(e.low)),sun:n(s),sc:n(Wt(e.sunCol)),ss:n(e.sunSize),cl:n(e.cloud),cc:n(Wt(e.cloudCol)),cd:n(Wt(e.cloudDark)),rh:n(e.ridge[0]),rc:n(Wt(e.ridge[1])),st:n(e.stars),sl:n(e.skyline||0)},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 top,mid,hor,low,sun,sc,cc,cd,rc;uniform float ss,cl,rh,st,sl;${JO}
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
  c=mix(c,low,smoothstep(.0,-.05,d.y));gl_FragColor=vec4(c,1.);}`}),o=new et(new dn(2,2),r),a=new Pn(-1,1,1,-1,0,1),c=i.getRenderTarget();i.setRenderTarget(t),i.render(o,a),i.setRenderTarget(c),r.dispose(),o.geometry.dispose();let l=new eo(i),u=l.fromEquirectangular(t.texture);return l.dispose(),{rt:t,env:u,sun:s}}function Ng(i,e,t){let n=new Et({roughness:e.wet?.72:.95,metalness:0,envMapIntensity:e.night?.5:.45});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:Gg()},tS:{value:i.soil},tR:{value:i.rock},cS:{value:Wt(e.soil[0])},cR:{value:Wt(e.rock[0])},sat:{value:new qe(e.soil[1],e.rock[1])},steep:{value:new qe(...t?[-2,-1]:e.steep)},snow:{value:e.snow||0}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
    diffuseColor.rgb=mix(sc_,rc_,k);gK=k;`).replace("#include <normal_fragment_maps>","float far=BUMP*clamp(1.-length(vViewPosition)/90.,0.,1.);if(far>0.){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float h0=hh(wP,wN,gK),bx=hh(wP+dFdx(wP),wN,gK)-h0,by=hh(wP+dFdy(wP),wN,gK)-h0;vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);    vec3 nn=abs(det)*normal-sign(det)*(bx*r1+by*r2)*.42*far;float l2=dot(nn,nn);if(l2>1e-24)normal=nn*inversesqrt(l2);}")},n.customProgramCacheKey=()=>"ground"+!!i.bump,n}function HO(i,e){let t=new Et({map:i.road,normalMap:i.roadN,normalScale:new qe(.35,.35),roughness:e.road[1],color:e.road[0],envMapIntensity:e.wet?1.5:.8});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tN:{value:Gg()},line:{value:Wt(e.line)},wet:{value:e.wet||0},kerb:{value:e.kerb||0},snow:{value:e.snow||0}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
normal=normalize(mix(normal,nonPerturbedNormal,pud*.94));`)},t.customProgramCacheKey=()=>"road",t}function io(i){let e=[],t=[],n=[],s=new We;for(let[o,a,c]of i)if(o=o.index?o.toNonIndexed():o,c&&o.applyMatrix4(c),o.attributes.normal||o.computeVertexNormals(),e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),o.attributes.color)n.push(...o.attributes.color.array);else{s.set(a);for(let l=0;l<o.attributes.position.count;l++)n.push(s.r,s.g,s.b)}let r=new lt;return r.setAttribute("position",new Re(e,3)),r.setAttribute("normal",new Re(t,3)),r.setAttribute("color",new Re(n,3)),r}var an=(i,e,t,n=0,s=0,r=0,o=1)=>new De().compose(new mn(i,e,t),new Mn().setFromEuler(new In(n,s,r)),typeof o=="number"?new mn(o,o,o):new mn(...o)),Kn=(i,e,t)=>new vi(i,e,t),rr=(i,e,t,n=6,s=!1)=>new Xr(i,e,t,n,1,s);function Eg(i,e){let t=wn(e),n=[[rr(.1,.2,2.4,5),4929576,an(0,1.2,0)]],s=6,r=12;for(let o=0;o<s;o++){let a=o/s,c=(1.75*(1-a)+.25)*(.9+t()*.2),l=1.1+a*6.2,u=2*(1-a*.45),h=[],f=[],d=new mn(0,l+u,0),_=t()*6,w=[...Array(r)].map((y,M)=>{let O=_+M/r*6.2832,b=c*(M%2?.66:1)*(.86+t()*.28);return new mn(Math.cos(O)*b,l-(M%2?0:.32)+t()*.16,Math.sin(O)*b)}),m=Wt(i?3099196:1915424),g=Wt(i?15923199:5208629),z=Wt(i?12899554:3498026);for(let y=0;y<r;y++){let M=w[y],O=w[(y+1)%r];h.push(d.x,d.y,d.z,O.x,O.y,O.z,M.x,M.y,M.z),f.push(m.r,m.g,m.b,...(y%2?[g,z]:[z,g]).flatMap(b=>[b.r,b.g,b.b]))}let p=new lt;p.setAttribute("position",new Re(h,3)),p.setAttribute("color",new Re(f,3)),p.computeVertexNormals(),n.push([p])}return io(n)}function Tg(i,e,t,n,s,r){let o=[],a=[],c=[],l=[],u=Wt(s),h=Wt(r),f=new mn,d=new mn,_=new mn,w=new mn,m=new mn(0,1,0);for(let[z,p,y,M]of e)for(let O=0;O<t;O++){let b=i()*2-1,N=i()*6.283,v=Math.sqrt(1-b*b),x=.72+i()*.3;_.set(v*Math.cos(N),b,v*Math.sin(N)),w.set(z,p,y).addScaledVector(_,M*x),f.crossVectors(m,_).normalize().applyAxisAngle(_,i()*6.3),d.crossVectors(_,f),_.y+=.35,_.normalize();let E=n*(.75+i()*.5),q=je(.5+(w.y-p)/M*.45+(i()-.5)*.3,0,1);for(let[j,F]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(w.x+(f.x*j+d.x*F)*E,w.y+(f.y*j+d.y*F)*E,w.z+(f.z*j+d.z*F)*E),a.push(_.x,_.y,_.z),c.push(j/2+.5,F/2+.5),l.push(Ze(u.r,h.r,q),Ze(u.g,h.g,q),Ze(u.b,h.b,q))}let g=new lt;for(let[z,p,y]of[["position",o,3],["normal",a,3],["uv",c,2],["color",l,3]])g.setAttribute(z,new Re(p,y));return g}var $O=()=>di(128,128,i=>{let e=wn(8);for(let t=0;t<120;t++){let n=e()*6.3,s=Math.sqrt(e())*50,r=150+e()*105|0;i.save(),i.translate(64+Math.cos(n)*s,64+Math.sin(n)*s),i.rotate(e()*6.3),i.fillStyle=`rgb(${r},${r},${r*.92|0})`,i.beginPath(),i.ellipse(0,0,8.5,3.6,0,0,7),i.fill(),i.restore()}}),eS=i=>io([[rr(.12,.27,4.2,6),5521452,an(0,2.1,0)],[rr(.05,.1,2,4),5521452,an(.6,3.3,.2,.2,0,-.7)],[rr(.05,.1,2,4),5521452,an(-.6,3.4,-.2,-.2,0,.7)]]);function tS(i){let e=wn(i),t=[],n=0,s=0;for(let r=0;r<7;r++){let o=n+.05+r*.035;t.push([rr(.15-r*.01,.19-r*.011,1.15,6),r%2?8414538:7164988,an((n+o)/2,s+.52,0,0,0,-Math.atan2(o-n,1.05))]),n=o,s+=1.05}for(let r=0;r<11;r++){let o=r/11*6.283+e()*.3,a=2.9+e()*.7,c=.5+e()*.5,l=[],u=[],h=6,f=Wt(3099934),d=Wt(9085511),_=null;for(let m=0;m<=h;m++){let g=m/h,z=a*g,p=c*z*.75-z*z*.31,y=.42*Math.sin(Math.min(1,g*1.25+.12)*3)*(1-g*.55)+.02,M=Math.cos(o),O=Math.sin(o),b=[new mn(n+M*z-O*y,s+p-.16*y*2,O*z+M*y),new mn(n+M*z,s+p+.1,O*z),new mn(n+M*z+O*y,s+p-.16*y*2,O*z-M*y)];if(_)for(let[N,v]of[[0,1],[1,2]]){for(let x of[_[N],_[v],b[v],_[N],b[v],b[N]])l.push(x.x,x.y,x.z);for(let x=0;x<6;x++){let E=f.clone().lerp(d,g*.8+(v-1)*.15);u.push(E.r,E.g,E.b)}}_=b}let w=new lt;w.setAttribute("position",new Re(l,3)),w.setAttribute("color",new Re(u,3)),w.computeVertexNormals(),t.push([w])}return io(t)}var nS=()=>io([[new Zi(.24,2.6,3,9),6257987,an(0,1.5,0)],[new Zi(.15,.8,3,8),5797184,an(.62,1.95,0)],[new Zi(.14,.35,3,8),5797184,an(.4,1.5,0,0,0,1.5)],[new Zi(.14,.6,3,8),6718281,an(-.55,1.6,.1)],[new Zi(.13,.28,3,8),5797184,an(-.33,1.28,.05,0,0,1.5)]]);function iS(i,e){let t=wn(5),n=[],s=[],r=Wt(i),o=Wt(e);for(let c=0;c<9;c++){let l=t()*6.3,u=t()*.22,h=Math.cos(l)*u,f=Math.sin(l)*u,d=.045,_=.35+t()*.4,w=.25*t(),m=t()*6.3;n.push(h-d*Math.cos(m),0,f-d*Math.sin(m),h+d*Math.cos(m),0,f+d*Math.sin(m),h+Math.cos(l)*w,_,f+Math.sin(l)*w),s.push(r.r,r.g,r.b,r.r,r.g,r.b,o.r,o.g,o.b)}let a=new lt;return a.setAttribute("position",new Re(n,3)),a.setAttribute("color",new Re(s,3)),a.setAttribute("normal",new Re(n.map((c,l)=>l%3===1?1:0),3)),a}function di(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new jo(s);return r.colorSpace=Nt,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Sn),r}var sS=()=>di(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffff88"),e.addColorStop(1,"#ffffff00"),i.fillStyle=e,i.fillRect(0,0,64,64)}),rS=(i,e,t,n=512,s=128,r="900 italic 84px Display,sans-serif")=>di(n,s,o=>{o.fillStyle=e,o.fillRect(0,0,n,s),o.fillStyle=t,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,n/2,s/2+4,n-40)});function Wg(i,e,t,n){let s=bg[e.def.env],r=new Dt,o=wn(e.id.length*977+e.N),a=[],c=BO(i,s.sky),l=G=>(a.push(G),G),u=l(Ng(t,s)),h=l(Ng(t,s,!0)),f=l(HO(t,s)),d=l(new Et({vertexColors:!0,roughness:.9,side:pn,envMapIntensity:.5})),_=l(new Et({color:12172994,metalness:.65,roughness:.42,envMapIntensity:1.1,side:pn})),w=l(new Et({vertexColors:!0,roughness:.6,metalness:.1})),m=0,g=[];for(let G=0;G<e.N;G+=14)g.push([e.X[G],e.Z[G],e.Y[G]]);let z=(G,U)=>{let oe=0,Q=0;for(let[Y,le,C]of g){let J=(Y-G)**2+(le-U)**2+300,X=1/(J*J);oe+=C*X,Q+=X}return oe/Q};function p(G,U,oe){let Q=oe.i,Y=oe.d,le=oe.a>0?1:-1,C=e.Y[Q]-je(oe.a,-11,11)*e.B[Q];if(Y<10.6)return C-.3;if(s.flat)return C-.04;let J=Nn(10.6,13,Y),X=(ts(G*.0105+37,U*.0105+5)-.5)*2.4+s.bias,se=Nn(34,120,Y),V=se>0?Ze(C,z(G,U),se):C;if(s.sea){if(le>0){let it=Nn(15,62,Y);return Ze(C,-9+ts(G*.05,U*.05)*3,it)-.3+J*.3+ts(G*.11,U*.11)*2.2*Nn(15,24,Y)*(1-it)}X=Math.max(X,.3)}let I=Math.abs(ts(G*.021+4,U*.021)-.5)*2,ie=Cg(G*.017,U*.017,4),de=Math.max(0,X),Oe=Math.max(0,-X-.1),xe=de*s.wall*Nn(12.2,12.2+s.wallW,Y)*(.45+.8*ie+.35*I)+de*s.wall*.9*Nn(12.2+s.wallW*.8,90,Y)*ie,nt=de*Nn(13,17,Y);if(xe+=nt*((ts(G*.13+7,U*.13)-.5)*6+(ts(G*.33,U*.33)-.5)*2.4),s.strata){let it=xe/s.strata,Be=Math.floor(it),yt=it-Be;xe=Ze(xe,(Be+Nn(.55,.95,yt))*s.strata,.72*Math.min(1,nt*1.6))}return xe-=Oe*s.drop*Nn(14,64,Y)*(.7+.5*ie),xe+=s.hills*(Cg(G*.0048+9,U*.0048,5)-.36)*Nn(20,170,Y)*1.5,xe+=(ts(G*.16,U*.16)-.5)*1.1*Nn(12,20,Y)*(s.snow?.5:1),xe=Ze(C-.3,V+xe-.05,J),s.sea?Ze(xe,-9,Nn(120,230,Y)):xe}let y=1e9,M=-1e9,O=1e9,b=-1e9;for(let G=0;G<e.N;G++)y=Math.min(y,e.X[G]),M=Math.max(M,e.X[G]),O=Math.min(O,e.Z[G]),b=Math.max(b,e.Z[G]);let N=s.flat?190:290,v=s.flat?18:11,x=Math.ceil((M-y+2*N)/v)+1,E=Math.ceil((b-O+2*N)/v)+1,q=y-N,j=O-N,F=new Float32Array(x*E).fill(1e9),$=new Int32Array(x*E).fill(-1),te=Math.ceil(N/v);for(let G=0;G<e.N;G+=4){let U=Math.round((e.X[G]-q)/v),oe=Math.round((e.Z[G]-j)/v);for(let Q=Math.max(0,oe-te);Q<=Math.min(E-1,oe+te);Q++){let Y=(j+Q*v-e.Z[G])**2;for(let le=Math.max(0,U-te),C=Q*x+le;le<=Math.min(x-1,U+te);le++,C++){let J=q+le*v-e.X[G],X=J*J+Y;X<F[C]&&(F[C]=X,$[C]=G)}}}let ae=new Float32Array(x*E),H={};for(let G=0;G<E;G++)for(let U=0;U<x;U++){let oe=G*x+U,Q=$[oe];if(Q<0||F[oe]>N*N){$[oe]=-1;continue}let Y=q+U*v,le=j+G*v,C=F[oe];for(let J=-3;J<=3;J++){let X=e.closed?(Q+J+e.N)%e.N:je(Q+J,0,e.N-1),se=(e.X[X]-Y)**2+(e.Z[X]-le)**2;se<C&&(C=se,$[oe]=X)}Q=$[oe],H.i=Q,H.d=Math.sqrt(C),H.a=(Y-e.X[Q])*Math.cos(e.H[Q])-(le-e.Z[Q])*Math.sin(e.H[Q]),ae[oe]=p(Y,le,H)-(H.d<16?3.2:Ze(2.6,0,Nn(22,34,H.d)))}let ge=(G,U)=>{let oe=(Y,le)=>(Y=je(Y,0,x-1),le=je(le,0,E-1),$[le*x+Y]<0?ae[U*x+G]:ae[le*x+Y]);return new mn(oe(G-1,U)-oe(G+1,U),2*v,oe(G,U-1)-oe(G,U+1)).normalize()},ve=(G,U)=>{let oe=(G-q)/v,Q=(U-j)/v,Y=Math.floor(oe),le=Math.floor(Q);if(le<0||Y<0||le>E-2||Y>x-2)return null;let C=le*x+Y;if($[C]<0||$[C+1]<0||$[C+x]<0||$[C+x+1]<0)return null;let J=oe-Y,X=Q-le;return J+X<1?ae[C]+(ae[C+1]-ae[C])*J+(ae[C+x]-ae[C])*X:ae[C+x+1]+(ae[C+x]-ae[C+x+1])*(1-J)+(ae[C+1]-ae[C+x+1])*(1-X)},Te=24;for(let G=0;G<E-1;G+=Te)for(let U=0;U<x-1;U+=Te){let oe=[],Q=[],Y=[],le=Math.min(Te,x-1-U),C=Math.min(Te,E-1-G);for(let se=0;se<=C;se++)for(let V=0;V<=le;V++){let I=(G+se)*x+U+V;oe.push(q+(U+V)*v,ae[I],j+(G+se)*v);let ie=$[I]<0?{x:0,y:1,z:0}:ge(U+V,G+se);if(Q.push(ie.x,ie.y,ie.z),V<le&&se<C&&$[I]>=0&&$[I+1]>=0&&$[I+x]>=0&&$[I+x+1]>=0){let de=se*(le+1)+V;Y.push(de,de+le+1,de+1,de+1,de+le+1,de+le+2)}}if(!Y.length)continue;let J=new lt;J.setAttribute("position",new Re(oe,3)),J.setAttribute("normal",new Re(Q,3)),J.setIndex(Y);let X=new et(J,u);X.receiveShadow=!0,r.add(X)}if(s.sea){let G=di(256,256,(oe,Q,Y)=>{let le=oe.createImageData(Q,Y),C=(J,X)=>{let se=0;for(let V=1;V<7;V++)se+=Math.sin((J*[1,2,3,-2,5,-4][V-1]+X*[2,-1,3,4,-3,5][V-1])/Q*6.2832+V*1.9)/V**.7;return se};for(let J=0;J<Y;J++)for(let X=0;X<Q;X++){let se=C(X-1,J)-C(X+1,J),V=C(X,J-1)-C(X,J+1),I=(J*Q+X)*4;le.data[I]=128+se*190,le.data[I+1]=128+V*190,le.data[I+2]=235,le.data[I+3]=255}oe.putImageData(le,0,0)},!0);G.colorSpace=ui,G.repeat.set(330,330);let U=new et(new dn(9e3,9e3),l(new Et({color:879238,roughness:.16,metalness:0,normalMap:G,normalScale:new qe(.32,.32),envMapIntensity:1.1})));U.rotation.x=-Math.PI/2,U.position.set((y+M)/2,m,(O+b)/2),r.add(U),r.userData.water=G}let He=60,dt=[],zt=[];function ct(G,U,oe,Q,Y,le,C){let J=[],X=[],se=[],V=[],I=[],ie=Q.length,de={};for(let nt=U;nt<=oe;nt++){let it=e.closed?nt%e.N:Math.min(nt,e.N-1);for(let Be=0;Be<ie;Be++){e.point(it*e.ds+1e-4,Q[Be],de);let yt=le?le(de,Q[Be],it,Be):de.y;if(J.push(de.x,yt,de.z),se.push((Q[Be]+10)/7.3,nt*e.ds/7.3),V.push(Q[Be],nt*e.ds,e.K[it]),nt>U&&Be){let qt=(nt-U)*ie+Be;I.push(qt-ie-1,qt-ie,qt,qt-ie-1,qt,qt-1)}}}let Oe=new lt;Oe.setAttribute("position",new Re(J,3)),Oe.setAttribute("uv",new Re(se,2)),C&&Oe.setAttribute("rd",new Re(V,3)),Oe.setIndex(I),Oe.computeVertexNormals();let xe=new et(Oe,Y);return xe.receiveShadow=!0,G.add(xe),xe}let re=[[0,.4],[.07,.46],[.07,.53],[0,.59],[0,.63],[.07,.69],[.07,.76],[0,.82]],ce=[[0,0],[-.34,.02],[-.26,.3],[-.1,.86],[.1,.86],[.16,0]];function ze(G,U,oe,Q,Y,le,C){let J=[],X=[],se=[],V=le.length,I={};for(let Oe=U;Oe<=oe;Oe++){let xe=e.closed?Oe%e.N:Math.min(Oe,e.N-1),nt=xe*e.ds+1e-4;for(let it=0;it<V;it++){if(e.point(nt,Q*(Y-le[it][0]*(le===ce?-1:1)),I),J.push(I.x,I.y+le[it][1],I.z),le===ce){let Be=Math.floor(Oe/3)%2;se.push(...it>1&&it<5&&Be?[.62,.05,.05]:it>1&&it<5?[.78,.78,.8]:[.3,.3,.33])}if(Oe>U&&it){let Be=(Oe-U)*V+it;Q>0?X.push(Be-V-1,Be-V,Be,Be-V-1,Be,Be-1):X.push(Be-V-1,Be,Be-V,Be-V-1,Be-1,Be)}}}let ie=new lt;ie.setAttribute("position",new Re(J,3)),se.length&&ie.setAttribute("color",new Re(se,3)),ie.setIndex(X),ie.computeVertexNormals();let de=new et(ie,C);de.castShadow=!!n.shadows,de.receiveShadow=!0,G.add(de)}let Xe=l(new Et({map:l($O()),alphaTest:.42,vertexColors:!0,side:pn,roughness:.85,envMapIntensity:.5})),we={post:[io([[Kn(.1,.86,.14),9146516,an(0,.34,0)],[Kn(.07,.16,.05),16774096,an(0,.9,0)],[Kn(.075,.07,.055),16747039,an(0,.9,0)]]),w]},Ve=s.props,kt=G=>[0,1,2].map(G);Ve.pine&&kt(G=>we["pine"+G]=[Eg(0,G+3),d]),Ve.pineS&&kt(G=>we["pineS"+G]=[Eg(1,G+3),d]),Ve.leaf&&kt(G=>{let U=wn(G+40);we["leaf"+G]=[eS(),d],we["leafC"+G]=[Tg(U,[[0,5,0,1.75],[1.25+U()*.4,4,.5,1.25],[-1.2,4.2,-.6,1.2],[.2,3.9,-1.2,1.1]],30,.62,1914130,[8824890,7839804,10135612][G]),Xe]}),Ve.palm&&kt(G=>we["palm"+G]=[tS(G+2),d]),Ve.cactus&&kt(G=>we["cactus"+G]=[nS(),d]),Ve.rock&&kt(G=>{let U=new Yo(1,1),oe=U.attributes.position,Q=new mn;for(let Y=0;Y<oe.count;Y++)Q.fromBufferAttribute(oe,Y),Q.multiplyScalar(.55+.95*ts(Q.x*1.7+G*9.3+Q.y*1.3,Q.z*1.7+G*4.1)),oe.setXYZ(Y,Q.x*1.15,Q.y*.85,Q.z);U.computeVertexNormals(),we["rock"+G]=[U,h]}),Ve.bush&&kt(G=>we["bush"+G]=[Tg(wn(G+9),[[0,.3,0,.5],[.45,.22,.2,.36]],15,.26,s.sea?2898456:6179882,s.sea?9083472:12756840),Xe]),Ve.tuft&&kt(G=>we["tuft"+G]=[iS(s.sea?7234104:4151842,s.sea?13809779:10466634),d]);let W=l(new Rt({color:s.night?Wt(16767392).multiplyScalar(5):16118504}));Ve.lamp&&(we.lamp=[io([[rr(.07,.12,7.6,6),4870232,an(0,3.8,0)],[Kn(2.5,.09,.12),4870232,an(-1.2,7.55,0,0,0,-.05)],[Kn(.8,.12,.3),3817286,an(-2.4,7.6,0)]]),w],we.lampH=[Kn(.7,.05,.24).translate(-2.4,7.51,0),W]);let vt=l(new Rt({map:l(di(128,128,G=>{let U=G.createRadialGradient(64,64,0,64,64,63);for(let oe=0;oe<=10;oe++)U.addColorStop(oe/10,`rgba(255,255,255,${(Math.cos(oe/10*Math.PI)*.5+.5)**1.6})`);G.fillStyle=U,G.fillRect(0,0,128,128)})),color:Wt(16764826).multiplyScalar(s.flat?.26:.3),blending:Bn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Ve.lamp&&s.night&&(we.pool=[new dn(19,20).rotateX(-Math.PI/2),vt]);let Fe=[1,-1].map(G=>l(new Et({map:l(di(128,128,U=>{U.fillStyle="#f5b700",U.fillRect(0,0,128,128),U.translate(64,64),U.scale(G,1),U.lineWidth=28,U.strokeStyle="#15181b",U.beginPath(),U.moveTo(-32,-70),U.lineTo(28,0),U.lineTo(-32,70),U.stroke()})),roughness:.5,emissive:16777215,emissiveIntensity:s.night?.5:.08})));Fe.forEach(G=>{G.emissiveMap=G.map}),we.chevR=[Kn(1.3,1.3,.06).translate(0,1.65,0),Fe[0]],we.chevL=[Kn(1.3,1.3,.06).translate(0,1.65,0),Fe[1]];let Ie=s.flat&&[0,1,2].map(G=>l(di(128,256,(U,oe,Q)=>{U.fillStyle="#000",U.fillRect(0,0,oe,Q);let Y=wn(G+4);for(let le=0;le<16;le++)for(let C=0;C<8;C++)Y()<.42&&(U.fillStyle=[["#ffd59a","#ffc06a","#fff1d6"],["#9fd4ff","#d6ecff","#6fb7ff"],["#ffd0f0","#ffb36b","#a5e7ff"]][G][Math.floor(Y()*3)],U.globalAlpha=.35+Y()*.65,U.fillRect(C*16+3,le*16+4,10,8),U.globalAlpha=1)},!0))),Ce=Ie&&Ie.map(G=>l(new Et({color:1712176,roughness:.35,metalness:.4,emissive:16777215,emissiveMap:G,emissiveIntensity:1.5}))),Ot=[16723320,1692671,16756768,9067519,3014576],Ne=s.flat&&Ot.map(G=>l(new Rt({color:Wt(G).multiplyScalar(3.2)}))),Je=s.flat&&[10827820,2973583,3963472,12159533,7106936].map(G=>l(new Et({color:G,roughness:.7}))),It=["APEX RUSH","PIPKIN MOTORS","NITRO HOUR","TIDELINE GT","RIDGE RADIO"].map((G,U)=>l(new Et({map:l(rS(G,["#d8321c","#f5b700","#15181b","#0f5a46","#fffdf2"][U],["#fffdf2","#15181b","#f5b700","#fffdf2","#15181b"][U])),roughness:.6,emissive:16777215,emissiveIntensity:s.night?.75:0})));It.forEach(G=>G.emissiveMap=G.map);let bt=[],T=new De,S=n.props,K=Math.ceil((e.N-(e.closed?0:1))/He);for(let G=0;G<K;G++){let U=new Dt,oe=new Dt,Q=G*He,Y=Math.min(Q+He,e.closed?e.N:e.N-1),le={},C={};U.add(oe),r.add(U);{let X=e.at((Q+He/2)*e.ds);dt.push([oe,X.x,X.z])}let J=(X,se,V,I,ie,de=1,Oe=0,xe=0)=>(le[X]||(le[X]=[])).push(an(se,V,I,Oe,ie,xe,de).clone());ct(U,Q,Y,[-10.02,-9.3,-5,0,5,9.3,10.02],f,null,1);for(let X of[-1,1]){let se=[9.98,11,12.3,13.4,14.6,16,17.6,19.5,22,25,28.5,33].map(V=>V*X);X<0&&se.reverse(),ct(U,Q,Y,se,u,(V,I,ie,de)=>{let Oe=Math.abs(I);if(Oe<11.5)return e.Y[ie]-I*e.B[ie]-(Oe<10?.02:.03);let xe=e.near(V.x,V.z,1);return xe?xe.d<Oe-4?p(V.x,V.z,xe)-3:p(V.x,V.z,{i:ie,d:Oe,a:I})-(Oe>30?1.6:0):V.y-4}),s.concrete?ze(U,Q,Y,X,9.95,ce,w):ze(U,Q,Y,X,9.86,re,_)}for(let X=Q;X<Y;X++){let se=X*e.ds;if(!s.concrete&&X%2===0)for(let I of[-1,1])e.point(se,I*9.98,C),J("post",C.x,C.y,C.z,C.h);let V=e.K[X%e.N];if(X%9===0&&Math.abs(V)>.0052){let I=-Math.sign(V);e.point(se,I*11.3,C),J(V>0?"chevR":"chevL",C.x,C.y-.1,C.z,C.h)}if(Ve.lamp&&X%Math.round(17/Ve.lamp)===0){let I=X/Math.round(17/Ve.lamp)%2?1:-1;e.point(se,I*11.2,C);let ie=C.h+(I<0?Math.PI:0);J("lamp",C.x,C.y-.1,C.z,ie),J("lampH",C.x,C.y-.1,C.z,ie),s.night&&(e.point(se,I*8.4,C),bt.push(C.x,C.y+7.4,C.z),e.point(se,I*6,C),J("pool",C.x,C.y+.05,C.z,C.h,1,0,0))}}for(let[X,se]of Object.entries(Ve)){if(["lamp","building","box"].includes(X))continue;let V=X==="tuft"||X==="bush";for(let I=0;I<se*2*S;I++){let ie=(Q+o()*(Y-Q))*e.ds,de=o()<.5?-1:1,Oe=de*(V?11.6+o()*o()*26:14+o()**1.5*(X==="rock"?60:110));e.point(ie,Oe,C);let xe=e.near(C.x,C.z,3);if(!xe||xe.d<(V?11.4:13.5))continue;let nt=p(C.x,C.z,xe);if(xe.d>33&&(nt=ve(C.x,C.z),nt===null))continue;let it=p(C.x+1.2,C.z,xe),Be=p(C.x,C.z+1.2,xe),yt=Math.hypot(it-nt,Be-nt)/1.2;if(yt>(X==="rock"?.55:X.startsWith("pine")?1.1:.75)||s.sea&&nt<2)continue;let qt=V?.7+o()*.9:X==="rock"?.5+o()*o()*3.4:X==="palm"?.8+o()*.5:.75+o()*.75,mo=Math.floor(o()*3),_o=o()*6.3,Es=nt-(X==="rock"?(.3+yt*.7)*qt:.12);J(X+mo,C.x,Es,C.z,_o,qt),X==="leaf"&&J("leafC"+mo,C.x,Es,C.z,_o,qt)}}if(Ve.building)for(let X of[-1,1])for(let se=Q;se<Y;se+=10+Math.floor(o()*5)){let V=X*(25+o()*9),I=13+o()*9,ie=16+o()**2*72+(o()<.1?40:0),de=12+o()*10;e.point(se*e.ds,V+X*I*.3,C);let Oe=e.near(C.x,C.z,3);if(!Oe||Oe.d<11.5+Math.hypot(I,de)/2)continue;if(o()<.22){let Be=Je[Math.floor(o()*5)];for(let yt=0;yt<5;yt++){let qt=new et(new vi(6,2.5,2.4),Je[Math.floor(o()*5)]);qt.position.set(C.x+Math.cos(C.h)*0,C.y+1.25+2.5*(yt%3),C.z+(yt>2?2.6:0)),qt.rotation.y=C.h+1.57,U.add(qt)}continue}let xe=new vi(I,ie,de),nt=xe.attributes.uv;for(let Be=0;Be<nt.count;Be++){let yt=Math.floor(Be/4),qt=yt<2?de:I;yt===2||yt===3?nt.setXY(Be,.01,.01):nt.setXY(Be,nt.getX(Be)*Math.round(qt/3.2)/8,nt.getY(Be)*Math.round(ie/3.4)/16)}let it=new et(xe,Ce[Math.floor(o()*3)]);if(it.position.set(C.x,C.y+ie/2-.2,C.z),it.rotation.y=C.h,U.add(it),o()<.55){let Be=Ne[Math.floor(o()*5)],yt=o()<.5,qt=new et(yt?Kn(.35,ie*.7,.35):Kn(.3,.45,de*.92),Be);qt.position.set(-X*(I/2+.1),yt?0:ie*(.05+o()*.35)-ie*.15,yt?de/2*(o()<.5?1:-1):0),it.add(qt)}}if(G%3===1){let X=o()<.5?-1:1,se=(Q+20)*e.ds;e.point(se,X*15.5,C);let V=e.near(C.x,C.z,2);if(V&&V.d>14){let I=Math.max(p(C.x,C.z,V),C.y-1),ie=new et(Kn(9,2.6,.18),[_,_,_,_,It[Math.floor(G/3)%5],It[Math.floor(G/3+2)%5]]);ie.position.set(C.x,I+3.6,C.z),ie.rotation.y=C.h+X*-.32,ie.castShadow=!!n.shadows,U.add(ie);for(let de of[-3.4,3.4]){let Oe=new et(rr(.085,.085,4.4),_);Oe.position.set(de,-3.4,0),ie.add(Oe)}}}for(let[X,se]of Object.entries(le)){let[V,I]=we[X],ie=new Ks(V,I,se.length);se.forEach((de,Oe)=>ie.setMatrixAt(Oe,de)),ie.computeBoundingSphere(),ie.castShadow=!!n.shadows&&!/tuft|pool|lampH|post/.test(X),ie.receiveShadow=!/pool|lampH/.test(X),X==="pool"&&(ie.renderOrder=1),(/post|lampH|pool|chev/.test(X)?U:oe).add(ie)}}if(bt.length){let G=new lt;G.setAttribute("position",new Re(bt,3));let U=new Oi(G,l(new ys({map:l(sS()),size:6.5,color:Wt(16763276).multiplyScalar(.75),blending:Bn,transparent:!0,depthWrite:!1})));U.frustumCulled=!1,r.add(U)}function ne(G,U,oe,Q,Y){let le=e.point(G,0),C=new Dt;C.position.set(le.x,le.y,le.z),C.rotation.y=le.h;let J=l(di(1024,128,(V,I,ie)=>{if(V.fillStyle=oe,V.fillRect(0,0,I,ie),Y)for(let de=0;de<I/32;de++)for(let Oe=0;Oe<4;Oe++)de>7&&de<24||(V.fillStyle=(de+Oe)%2?"#fffdf2":"#15181b",V.fillRect(de*32,Oe*32,32,32));V.fillStyle=Q,V.font="900 italic 104px Display,sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillText(U,I/2,ie/2+6)})),X=l(new Et({map:J,roughness:.6,emissive:16777215,emissiveMap:J,emissiveIntensity:s.night?.8:.05})),se=new et(Kn(23,2.5,.5),[_,_,_,_,X,X]);se.position.y=6.9,C.add(se);for(let V of[-11.1,11.1])for(let I of[-.5,.5]){let ie=new et(Kn(.28,8.2,.28),_);ie.position.set(V,4.05,I),C.add(ie)}if(C.traverse(V=>{V.castShadow=!!n.shadows}),r.add(C),Y){let V=l(di(512,64,(ie,de,Oe)=>{for(let xe=0;xe<32;xe++)for(let nt=0;nt<4;nt++)ie.fillStyle=(xe+nt)%2?"#f4f2ea":"#17191b",ie.fillRect(xe*16,nt*16,16,16)})),I=ue(G,V);r.add(I)}}function ue(G,U){let oe=new dn(18.4,2.4).rotateX(-Math.PI/2),Q=e.at(G),Y=new et(oe,l(new Et({map:U,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2})));return Y.position.set(Q.x,Q.y+.02,Q.z),Y.rotation.set(Math.atan(Q.g),Q.h,-Q.b,"YXZ"),Y}e.closed?ne(2,e.name||"APEX RUSH","#15181b","#f5b700",!0):(ne(e.start+4,"START","#0f5a46","#fffdf2"),ne(e.start+e.total,"FINISH","#15181b","#fffdf2",!0));let ee=new Ds(s.sun[0],s.sun[1]),Ge=new Bo(...s.hemi);if(r.add(ee,ee.target,Ge),n.shadows){ee.castShadow=!0,ee.shadow.mapSize.set(n.shadows,n.shadows);let G=ee.shadow.camera;G.left=G.bottom=-58,G.right=G.top=58,G.near=10,G.far=420,ee.shadow.bias=-6e-4,ee.shadow.normalBias=.12}let pe=l(new Rt({map:c.rt.texture,side:on,fog:!1,depthWrite:!1})),ke=new et(new Zo(1e3,48,32),pe);pe.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 dr;`).replace("#include <begin_vertex>",`#include <begin_vertex>
dr=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 dr;`).replace("#include <map_fragment>","{vec3 d=normalize(dr);vec2 k=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);diffuseColor.rgb=textureGrad(map,k,vec2(0.),vec2(0.)).rgb;}")},ke.renderOrder=-10,ke.frustumCulled=!1,r.add(ke);let be=c.sun.clone();return be.y<.22&&(be.y=.26),be.normalize(),{root:r,e:s,envMap:c.env.texture,sun:ee,hemi:Ge,height:p,dir:be,update(G,U,oe,Q){for(let[Y,le,C]of dt)Y.visible=(le-U.position.x)**2+(C-U.position.z)**2<n.far*n.far;ke.position.copy(U.position),ee.target.position.copy(oe),ee.position.copy(oe).addScaledVector(be,180),r.userData.water&&r.userData.water.offset.set(Q*.012,Q*.007)},dispose(){var G,U,oe;r.traverse(Q=>{var Y;(Y=Q.geometry)==null||Y.dispose(),Q.isInstancedMesh&&Q.dispose()});for(let Q of a)(G=Q.map)!=null&&G.isCanvasTexture&&Q.map.dispose(),Q.dispose();c.rt.dispose(),c.env.dispose(),(oe=(U=ee.shadow)==null?void 0:U.map)==null||oe.dispose()}}}function nf(i,e){if(e===gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jr||e===la){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Jr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ql=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new uf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Mf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);o=Bi.resolveURL(l,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Rg){try{o[rt.KHR_BINARY_GLTF]=new zf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new cf;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new kf(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new bf;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new Cf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function oS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},af=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new We(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ds(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $o(u),l.distance=h;break;case"spot":l=new Qs(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},cf=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},uf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(a,a)}return Promise.all(r)}},hf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ff=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},df=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},pf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},vf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Of=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Sf=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Mf=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let _ of h){let w=new De,m=new A,g=new Mn,z=new A(1,1,1),p=new Ks(_.geometry,_.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,y),c.SCALE&&z.fromBufferAttribute(c.SCALE,y),p.setMatrixAt(y,w.compose(m,g,z));for(let y in c)if(y==="_COLOR_0"){let M=c[y];p.instanceColor=new _s(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,c[y]);Gt.prototype.copy.call(p,_),this.parser.assignFinalMaterial(p),d.push(p)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Rg="glTF",ya=12,qg={JSON:1313821514,BIN:5130562},zf=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ya,r=new DataView(e,ya),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===qg.JSON){let l=new Uint8Array(e,ya+o,a);this.content=n.decode(l)}else if(c===qg.BIN){let l=ya+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Ef[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Ef[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=so[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let _ in d.attributes){let w=d.attributes[_],m=c[_];m!==void 0&&(w.normalized=m)}h(d)},a,l,rn,f)})})}},bf=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cf=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Al=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,_=e*l,w=_-l,m=-2*d+3*f,g=d-f,z=1-m,p=g-f+h;for(let y=0;y!==a;y++){let M=o[w+y+a],O=o[w+y+c]*u,b=o[_+y+a],N=o[_+y]*u;r[y]=z*M+p*O+m*b+g*N}return r}},aS=new Mn,Nf=class extends Al{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return aS.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ag={9728:sn,9729:Jt,9984:Ic,9985:Yr,9986:Hs,9987:jn},Ug={33071:wi,33648:Gr,10497:Sn},sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cS={CUBICSPLINE:void 0,LINEAR:Is,STEP:Vs},rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function hS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fS(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+of(t.attributes):e=i.indices+":"+of(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+of(i.targets[n]);return e}function of(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Tf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pS=new De,Gf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new oS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Jo(this.options.manager):this.textureLoader=new ea(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return or(r,a,s),Ti(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=sf[s.type],a=so[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new St(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=sf[s.type],l=so[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,w,m;if(d&&d!==h){let g=Math.floor(f/d),z="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,p=t.cache.get(z);p||(w=new l(a,g*d,s.count*d/u),p=new Rr(w,d/u),t.cache.add(z,p)),m=new Vr(p,c,f%d/u,_)}else a===null?w=new l(s.count*c):w=new l(a,f,s.count*c),m=new St(w,c,_);if(s.sparse!==void 0){let g=sf.SCALAR,z=so[s.sparse.indices.componentType],p=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,M=new z(o[1],p,s.sparse.count*g),O=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,N=M.length;b<N;b++){let v=M[b];if(m.setX(v,O[b*c]),c>=2&&m.setY(v,O[b*c+1]),c>=3&&m.setZ(v,O[b*c+2]),c>=4&&m.setW(v,O[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ag[f.magFilter]||Jt,u.minFilter=Ag[f.minFilter]||jn,u.wrapS=Ug[f.wrapS]||Sn,u.wrapT=Ug[f.wrapT]||Sn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==sn&&u.minFilter!==Jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(w){let m=new Lt(w);m.needsUpdate=!0,f(m)}),t.load(Bi.resolveURL(h,r.path),_,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ti(h,o),h.userData.mimeType=o.mimeType||dS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ys,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new jr,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Nt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pn);let u=r.alphaMode||rf.OPAQUE;if(u===rf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===rf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Rt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rt){let h=r.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],rn)}return r.emissiveTexture!==void 0&&o!==Rt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ti(h,r),t.associations.set(h,{materials:e}),r.extensions&&or(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Lg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=fS(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Lg(new lt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?lS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,_=u.length;d<_;d++){let w=u[d],m=o[d],g,z=l[d];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Vo(w,z):new et(w,z),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?g.geometry=nf(g.geometry,la):m.mode===$n.TRIANGLE_FAN&&(g.geometry=nf(g.geometry,Jr));else if(m.mode===$n.LINES)g=new Ys(w,z);else if(m.mode===$n.LINE_STRIP)g=new Fs(w,z);else if(m.mode===$n.LINE_LOOP)g=new Po(w,z);else if(m.mode===$n.POINTS)g=new Oi(w,z);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&hS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ti(g,r),m.extensions&&or(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&or(s,h[0],r),h[0];let f=new Dt;r.extensions&&or(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(xh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Io(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],_=s.samplers[d.sampler],w=d.target,m=w.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,z=s.parameters!==void 0?s.parameters[_.output]:_.output;w.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",z)),l.push(_),u.push(w))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],_=h[2],w=h[3],m=h[4],g=[];for(let p=0,y=f.length;p<y;p++){let M=f[p],O=d[p],b=_[p],N=w[p],v=m[p];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let x=n._createAnimationTracks(M,O,b,N,v);if(x)for(let E=0;E<x.length;E++)g.push(x[E])}let z=new Do(r,void 0,g);return Ti(z,s),z})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,pS)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ir:l.length>1?u=new Dt:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ti(u,r),r.extensions&&or(n,u,r),r.matrix!==void 0){let h=new De;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&or(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof kn||f instanceof Lt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];vs[r.path]===vs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(vs[r.path]){case vs.weights:l=Si;break;case vs.rotation:l=Mi;break;case vs.translation:case vs.scale:l=zi;break;default:switch(n.itemSize){case 1:l=Si;break;case 2:case 3:default:l=zi;break}break}let u=s.interpolation!==void 0?cS[s.interpolation]:Is,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let _=new l(c[f]+"."+vs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?Nf:Al;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gS(i,e,t){let n=e.attributes,s=new Vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){let u=Tf(so[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,c=new A;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){let w=Tf(so[f.componentType]);c.multiplyScalar(w)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Lg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Ef[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ti(i,e),gS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?uS(i,e.targets,t):i})}var Vg="./a/apex-hi-KZAYDHTR.gz";var Ig="./a/apex-lo-DBJSGS5X.gz";var Pg="./a/apex-sh-DAK2ST4L.png";var jg="./a/pipkin-hi-XXV7J7MF.gz";var Xg="./a/pipkin-lo-MVLXQK3N.gz";var Kg="./a/pipkin-sh-O35DQV6C.png";var Fg="./a/bulwark-hi-IECUI2CQ.gz";var Yg="./a/bulwark-lo-Y5H4CWB7.gz";var Zg="./a/bulwark-sh-IEF45P4N.png";var Qg="./a/tideline-hi-TDK7PDCS.gz";var Dg="./a/tideline-lo-AURKHDYG.gz";var Jg="./a/tideline-sh-GTECZ7KG.png";var Bg="./a/nyx-hi-TFROKVCR.gz";var Hg="./a/nyx-lo-2PM6W3AN.gz";var $g="./a/nyx-sh-IRTRDQUM.png";var em="./a/road-WCXRCND5.webp";var tm="./a/roadN-DPJIWLCE.webp";var nm="./a/soil-IV5B7G3C.webp";var im="./a/rock-JS5LNG6O.webp";var Wf={road:em,roadN:tm,soil:nm,rock:im},Ul={apex:{hi:Vg,lo:Ig,sh:Pg,meta:{length:4.551,width:1.989,height:1.161,wheelRadiusF:.35,wheelRadiusR:.362,exhausts:[[.105,.455,2.21],[-.105,.455,2.21]],plate:[0,.6,2.182,.38,.1],plateTilt:0,shadow:[2.9,5.5],headlights:[[.63,.59,-1.93],[-.63,.59,-1.93]]}},pipkin:{hi:jg,lo:Xg,sh:Kg,meta:{length:3.75,width:1.771,height:1.451,wheelRadiusF:.318,wheelRadiusR:.318,exhausts:[[.4,.285,1.872],[-.4,.285,1.872]],plate:[0,.65,1.778,.44,.1],plateTilt:0,shadow:[2.7,4.7],headlights:[[.57,.66,-1.7],[-.57,.66,-1.7]]}},bulwark:{hi:Fg,lo:Yg,sh:Zg,meta:{length:4.825,width:2.068,height:1.3,wheelRadiusF:.358,wheelRadiusR:.378,exhausts:[[.58,.285,2.3],[-.58,.285,2.3]],plate:[0,.768,2.242,.42,.105],plateTilt:0,shadow:[3,5.8],headlights:[[.68,.62,-2.22],[-.68,.62,-2.22]]}},tideline:{hi:Qg,lo:Dg,sh:Jg,meta:{length:4.776,width:1.928,height:1.235,wheelRadiusF:.362,wheelRadiusR:.368,exhausts:[[.45,.335,2.262],[.6,.335,2.211],[-.45,.335,2.262],[-.6,.335,2.211]],plate:[0,.565,2.36,.44,.1],plateTilt:0,shadow:[2.85,5.75],headlights:[[.63,.575,-1.98],[-.63,.575,-1.98]]}},nyx:{hi:Bg,lo:Hg,sh:$g,meta:{length:5.012,width:2.027,height:1.165,wheelRadiusF:.342,wheelRadiusR:.358,exhausts:[[.078,.645,2.375],[-.078,.645,2.375]],plate:[0,.4,2.352,.4,.09],plateTilt:0,shadow:[3,5.9],headlights:[[.72,.5,-2.1],[-.72,.5,-2.1]]}}};var sm=i=>new Promise(e=>setTimeout(e,i)),Ll={stall:7e3,total:12e3,pause:[400,1200]},qf=0;async function AS(i,e){let t=new AbortController,n=performance.now(),s=setInterval(()=>{performance.now()-Math.max(n,qf)>Ll.stall&&t.abort()},400);try{let r=await fetch(i,{signal:t.signal,...e&&!i.startsWith("data:")?{cache:"reload"}:{}});if(!r.ok)throw new Error(i+" "+r.status);if(qf=performance.now(),!r.body)return await r.blob();let o=[],a=r.body.getReader();for(;;){let{done:c,value:l}=await a.read();if(c)break;qf=performance.now(),o.push(l)}return new Blob(o,{type:r.headers.get("content-type")||""})}finally{clearInterval(s)}}async function Af(i,e=t=>t){let t=performance.now();for(let n=0;;n++)try{return await e(await AS(i,n>0))}catch(s){if(n>=Ll.pause.length||navigator.onLine===!1||performance.now()-t>Ll.total)throw s;await sm(Ll.pause[n])}}var wa=i=>Af(i,async e=>{let t=URL.createObjectURL(e);try{let n=new Image;return n.src=t,await n.decode(),n}finally{URL.revokeObjectURL(t)}}),xa=(i,e)=>Promise.race([i.catch(()=>null),sm(e).then(()=>null)]);var $t=[{id:"apex",name:"Apex 01",note:"Balanced mid-engine coupe",price:0,top:78,acc:15,grip:25,nitro:3.2},{id:"pipkin",name:"Pipkin",note:"Small, light, sticks in every corner",price:2500,top:75,acc:16.5,grip:28.6,nitro:3},{id:"bulwark",name:"Bulwark",note:"Huge punch, needs a firm hand",price:6e3,top:82,acc:19,grip:24,nitro:3},{id:"tideline",name:"Tideline GT",note:"Built for long fast bends",price:14e3,top:87,acc:17,grip:26.5,nitro:3.8},{id:"nyx",name:"Nyx 9",note:"The fastest thing on the mountain",price:3e4,top:94,acc:20.5,grip:29,nitro:4.3}],pi=[["Azure",485080],["Signal red",13638162],["Chevron yellow",15902976],["Pearl",15328989],["Graphite",2303790],["Pine",875068],["Violet",5906368],["Copper",11685916]],Rl=[["engine","Engine"],["tyres","Tyres"],["nitro","Nitro"]],Uf=(i,e)=>Math.round((500+i.price*.07)*(e+1)/50)*50,Lf=(i,e={})=>({top:i.top*(1+.02*(e.engine||0)),acc:i.acc*(1+.055*(e.engine||0)),grip:i.grip*(1+.04*(e.tyres||0)),nitro:i.nitro*(1+.13*(e.nitro||0))});var US=new ql,Rf={},If={},Vl={},Il=(i,e)=>i+(e?"-lo":""),LS=i=>Af(i,async e=>{let t=new Uint8Array(await e.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139&&(e=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),(await US.parseAsync(await e.arrayBuffer(),"")).scene});function ar(i,e){let t=Il(i,e);return Rf[t]||(Rf[t]=LS(Ul[i][e?"lo":"hi"]).then(n=>If[t]=n,n=>{throw delete Rf[t],Vl[t]=performance.now(),n}))}var Pf=(i,e)=>performance.now()-(Vl[Il(i,e)]??-1e9)<3e4;addEventListener("online",()=>{for(let i in Vl)delete Vl[i]});var cr=(i,e)=>If[Il(i,e)]?e?1:2:If[Il(i,!e)]?e?2:1:0,jf=async(i,e)=>Pf(i,e)&&cr(i,e)||ar(i,e).catch(t=>cr(i,e)||ar(i,!e).catch(()=>{throw t})),Vf={},RS=i=>Vf[i]||(Vf[i]=wa(Ul[i].sh).then(e=>{let t=new Lt(e);return t.colorSpace=Nt,t.needsUpdate=!0,t},()=>(setTimeout(()=>delete Vf[i],3e4),null))),ro=i=>new Et({vertexColors:!0,...i});P=i=>new nn({vertexColors:!0,...i});var rm;function VS(i){return rm??={glass:new nn({color:921878,metalness:.35,roughness:.07,clearcoat:1,envMapIntensity:1.5,vertexColors:!0}),plastic:P({color:1118481,roughness:.66,specularIntensity:.25}),carbon:P({color:1645084,roughness:.42,specularIntensity:.45}),tire:ro({color:1315860,roughness:.86}),rim:ro({color:11382446,roughness:.26,metalness:.85,envMapIntensity:1.6}),chrome:ro({color:12961221,roughness:.16,metalness:1,envMapIntensity:1.6}),brake:ro({color:7895160,roughness:.4,metalness:.8}),caliper:ro({color:15105570,roughness:.45}),accent:ro({color:15855590,roughness:.3,metalness:.1}),lights_white:new Et({color:15267071,emissive:13624319,emissiveIntensity:1,roughness:.2})},{...rm,body:new nn({color:i,metalness:.34,roughness:.27,clearcoat:.9,clearcoatRoughness:.07,envMapIntensity:1.15,vertexColors:!0}),lights_red:new Et({color:9045520,emissive:16711698,emissiveIntensity:.5,roughness:.2})}}var IS=new Fo(.055,1,10,1,!0).translate(0,.5,0).rotateX(Math.PI/2);async function Xf(i,e,t,n){let s=Ul[i].meta,[r,o]=await Promise.all([ar(i,t<2),xa(RS(i),3e3)]),a=new Dt,c=r.clone(!0),l=VS(e),u=[];c.traverse(w=>{if(/^wheel_/.test(w.name)&&(w.rotation.order="YXZ",w.userData.front=w.name[6]==="f",w.userData.r=w.userData.front?s.wheelRadiusF:s.wheelRadiusR,u.push(w)),w.isMesh){let m=w.name.replace(/_(fl|fr|rl|rr)(_\d+)?$/,"").replace(/_\d+$/,"");w.material=l[m]||l.plastic,w.castShadow=!!n}});let h=new Dt;h.add(c),a.add(h);let f=new et(new dn(...s.shadow),new Rt({map:o,transparent:!0,blending:ia,premultipliedAlpha:!0,toneMapped:!1,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.035,f.renderOrder=2,o&&a.add(f);let d=new Rt({color:new We(.35,1.5,4),blending:Bn,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!0}),_=s.exhausts.map(w=>{let m=new et(IS,d);return m.position.set(...w),m.visible=!1,a.add(m),m});return a.rotation.order="YXZ",a.userData={id:i,meta:s,wheels:u,tilt:h,mats:l,flames:_,spin:0,sh:f},a}function Pl(i){var e;i&&(i.userData.mats.body.dispose(),i.userData.mats.lights_red.dispose(),i.userData.sh.material.dispose(),(e=i.userData.flames[0])==null||e.material.dispose(),i.removeFromParent())}function Kf(i,e,t,n,s,r,o,a,c={}){let l=i.userData,u=e.point(e.start+t,n,c);i.position.set(u.x,u.y+.01,u.z),i.rotation.set(Math.atan(u.g),u.h-s-r,-u.b),l.spin-=o.v*a/.355;for(let h of l.wheels)h.rotation.x=l.spin%6.28318,h.rotation.y=h.userData.front?-o.st*.32+r*.8:0;l.roll=(l.roll||0)+(o.st*-.02*Math.min(1,o.v/40)-r*.05-(l.roll||0))*Math.min(1,a*8),l.dive=(l.dive||0)+((o.brake?-.022:o.boost?.016:o.thr?.007:0)*Math.min(1,o.v/12)-(l.dive||0))*Math.min(1,a*6),l.tilt.rotation.z=-l.roll,l.tilt.rotation.x=l.dive,l.mats.lights_red.emissiveIntensity=o.brake?2.2:.55;for(let h of l.flames)h.visible=!!o.boost,o.boost&&h.scale.set(1,1,.55+Math.random()*.55);return u}var jl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},PS=new Pn(-1,1,1,-1,0,1),Ff=class extends lt{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},jS=new Ff,Xl=class{constructor(e){this._mesh=new et(jS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var om={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oo=class i extends jl{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:Cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new tn(r,o,{type:Cn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new tn(r,o,{type:Cn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=om;this.highPassUniforms=ua.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new qe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ua.clone(Kl.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Rt,this._fsQuad=new Xl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};oo.BlurDirectionX=new qe(1,0);oo.BlurDirectionY=new qe(0,1);function am(i=420){let e=new lt,t=new Float32Array(i*3),n=new Float32Array(i*4),s=new Float32Array(i),r=[],o=0;e.setAttribute("position",new St(t,3)),e.setAttribute("col",new St(n,4)),e.setAttribute("siz",new St(s,1));let a=new Vt({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float siz;varying vec4 c;varying float k;uniform float h;void main(){c=col;k=siz;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(abs(siz)*h/-p.z,h*.5);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=k>.18?smoothstep(1.,.1,r):smoothstep(1.,.5,r);if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb,a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),c=new Oi(e,a);c.frustumCulled=!1,c.renderOrder=5;for(let l=0;l<i;l++)r.push({t:0});return c.userData={mat:a,smoke(l,u,h,f,d,_,w=1,m=.16){let g=r[o];o=(o+1)%i,Object.assign(g,{t:1,life:.9+Math.random()*.6,x:l,y:u,z:h,vx:f+(Math.random()-.5)*1.6,vy:.7+Math.random()*.8,vz:d+(Math.random()-.5)*1.6,s:.5*w,g:2.9*w,a:m,c:_,f:0})},spark(l,u,h,f,d,_){let w=r[o];o=(o+1)%i,Object.assign(w,{t:1,life:.35+Math.random()*.4,x:l,y:u,z:h,vx:f,vy:d,vz:_,s:.07,g:-.06,a:1,c:-1,f:14})},step(l){for(let u=0;u<i;u++){let h=r[u];if(h.t<=0){s[u]=0,n[u*4+3]=0;continue}h.t-=l/h.life,h.vy-=h.f*l,h.x+=h.vx*l,h.y+=h.vy*l,h.z+=h.vz*l;let f=Math.max(h.t,0);t[u*3]=h.x,t[u*3+1]=h.y,t[u*3+2]=h.z,s[u]=Math.max(.02,h.s+h.g*(1-f)),h.c<0?(n[u*4]=6,n[u*4+1]=2.6*f+.6,n[u*4+2]=.7*f):n[u*4]=n[u*4+1]=n[u*4+2]=h.c,n[u*4+3]=h.a*(h.c<0?1:f)}e.attributes.position.needsUpdate=e.attributes.col.needsUpdate=e.attributes.siz.needsUpdate=!0}},c}function cm(i=360){let e=new Float32Array(i*12),t=new Float32Array(i*4),n=[];for(let l=0;l<i;l++){let u=l*4;n.push(u,u+1,u+2,u+1,u+3,u+2)}let s=new lt;s.setAttribute("position",new St(e,3)),s.setAttribute("al",new St(t,1)),s.setIndex(n);let r=new Vt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}"}),o=new et(s,r);o.frustumCulled=!1;let a=0,c=[null,null];return o.userData.add=(l,u,h,f)=>{let d=c[l];if(c[l]=f>0?[u,h,f]:null,!d||f<=0)return;let _=a;a=(a+1)%i,e.set([d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,u.x,u.y,u.z,h.x,h.y,h.z],_*12),t.set([d[2],d[2],f,f],_*4),s.attributes.position.needsUpdate=s.attributes.al.needsUpdate=!0},o.userData.clear=()=>{t.fill(0),s.attributes.al.needsUpdate=!0,c[0]=c[1]=null},o}function lm(i,e){let t=new lt,n=[],s=[],r=i==="rain";for(let c=0;c<e;c++){let l=Math.random()*40,u=Math.random()*22,h=Math.random()*40;r?(n.push(l,u,h,l,u,h),s.push(0,1)):(n.push(l,u,h),s.push(Math.random()))}t.setAttribute("position",new Re(n,3)),t.setAttribute("e",new Re(s,1));let o=new Vt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},cam:{value:new A},vel:{value:new A},h:{value:700}},vertexShader:`attribute float e;uniform float t,h;uniform vec3 cam,vel;varying float a;void main(){vec3 fall=vec3(${r?"1.5,-24.,.5":".8*sin(t*.7+e*30.),-2.6,.6*cos(t*.5+e*20.)"});vec3 q=position+fall*${r?"t":"vec3(1.,t,1.)"};vec3 o=cam-vec3(20.,9.,20.);q=mod(q-o,vec3(40.,22.,40.))+o;${r?"q+=e*(fall-vel)*.022;":""}vec4 v=viewMatrix*vec4(q,1.);a=clamp(1.-length(v.xyz)/22.,0.,1.)*smoothstep(.6,2.5,-v.z);${r?"":"gl_PointSize=clamp(h*.055/-v.z,1.,9.);"}gl_Position=projectionMatrix*v;}`,fragmentShader:`varying float a;void main(){${r?"gl_FragColor=vec4(.62,.72,.82,a*.34);":"float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,1.,1.,a*smoothstep(1.,.3,r)*.95);"}}`}),a=r?new Ys(t,o):new Oi(t,o);return a.frustumCulled=!1,a.renderOrder=6,a}function um(i){let e=new tn(4,4,{type:Cn,samples:4}),t=new oo(new qe(4,4),.5,.5,1),n=new Pn(-1,1,1,-1,0,1),s=new Vt({depthTest:!1,depthWrite:!1,uniforms:{f:{value:e.texture},blur:{value:0},vig:{value:.24},hit:{value:0},warp:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D f;uniform float blur,vig,hit,warp;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec2 v=u-vec2(.5,.56);float e=smoothstep(.13,.58,length(v*vec2(1.25,1.)));vec3 s=vec3(0.);float j=h(gl_FragCoord.xy);if(blur*e<.0006)s=texture2D(f,u).rgb;else{for(int i=0;i<10;i++)s+=texture2D(f,u-v*e*blur*(float(i)+j)/10.).rgb;s*=.1;}
   float d=length((u-.5)*vec2(1.1,1.));s*=1.-vig*smoothstep(.35,.85,d);s=mix(s,vec3(.9,.12,.06),hit*smoothstep(.34,.8,d)*.5);s+=vec3(.02,.09,.16)*warp*smoothstep(.4,.9,d);gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}),r=new et(new dn(2,2),s);return r.frustumCulled=!1,{u:s.uniforms,bloom:t,msaa(o){e.samples!==o&&(e.samples=o,e.dispose())},size(o,a){e.setSize(o,a),t.setSize(o>>1,a>>1)},render(o,a,c){i.setRenderTarget(e),i.render(o,a),c&&t.render(i,null,e,0,!1),i.setRenderTarget(null),i.render(r,n)}}}var Ae,Gi,va,Ql,Dl,is,Zl,Oa={sound:!0,music:!0},XS=null,ao=0,ns=0,gi=(i,e,t=.05)=>i.setTargetAtTime(e,Ae.currentTime,t);function Yf(){if(!window.AudioContext)return;if(Ae){Ae.state==="suspended"&&Ae.resume();return}Ae=new AudioContext,Gi=Ae.createGain();let i=Ae.createDynamicsCompressor();Gi.connect(i).connect(Ae.destination),Gi.gain.value=.9,Zl=Ae.createBuffer(1,Ae.sampleRate*2,Ae.sampleRate);let e=Zl.getChannelData(0);for(let c=0;c<e.length;c++)e[c]=Math.random()*2-1;let t=(c,l,u)=>{let h=Ae.createBufferSource(),f=Ae.createBiquadFilter(),d=Ae.createGain();return h.buffer=Zl,h.loop=!0,f.type=c,f.frequency.value=l,f.Q.value=u,d.gain.value=0,h.connect(f).connect(d).connect(Gi),h.start(),{b:f,g:d}};Ql=t("bandpass",950,3.5),Dl=t("lowpass",420,.4);let n=Ae.createGain(),s=Ae.createBiquadFilter(),r=Ae.createWaveShaper(),o=new Float32Array(512);for(let c=0;c<512;c++){let l=c/256-1;o[c]=Math.tanh(l*2.6)}r.curve=o,s.type="lowpass",s.frequency.value=600,s.Q.value=1.1,n.gain.value=0;let a=Ae.createGain();a.gain.value=.42,a.connect(r).connect(s).connect(n).connect(Gi),va={out:n,lp:s,o:[["sawtooth",1,.5],["sawtooth",.5,.55],["square",1.5,.16],["triangle",.25,.5]].map(([c,l,u])=>{let h=Ae.createOscillator(),f=Ae.createGain();return h.type=c,f.gain.value=u,h.connect(f).connect(a),h.start(),[h,l]})},is=Ae.createGain(),is.gain.value=0,is.connect(Gi),ns=Ae.currentTime+.1,XS=setInterval(KS,60),hm()}function hm(){Ae&&(gi(Gi.gain,Oa.sound?.9:0),gi(is.gain,Oa.music?.17:0,.3))}function Jl(i){Object.assign(Oa,i),hm()}function fm(){Ae&&(gi(va.out.gain,0),gi(Ql.g.gain,0),gi(Dl.g.gain,0))}var Sa=i=>{Ae&&(i?Ae.suspend():Ae.resume())},Fl=1,Yl=0;function dm(i,e,t){let n=i.v/e,s=[0,.16,.31,.47,.64,.82,1.3],r=1;for(;r<6&&n>s[r];)r++;if(r!==Fl&&(Yl=.14,Fl=r),Yl=Math.max(0,Yl-t),!Ae)return Fl;let o=s[r-1],a=s[r],c=Math.min(1,(n-o)/(a-o)),l=(r===1?.22:.48)+c*(r===1?.78:.52),u=46+l*150+(i.boost?12:0);for(let[h,f]of va.o)h.frequency.setTargetAtTime(u*f,Ae.currentTime,.03);return gi(va.lp.frequency,380+l*(i.thr?2600:900)+(i.boost?1400:0)),gi(va.out.gain,(i.thr?.2:.1)*(Yl>0?.35:1),.03),gi(Ql.g.gain,i.drift?.16:Math.min(.14,(i.slide||0)*.7)+(i.brake&&i.v>12?.05:0)),gi(Ql.b.frequency,820+i.v*6),gi(Dl.g.gain,Math.min(.24,i.v*i.v*4e-5)+(i.boost?.16:0)),gi(Dl.b.frequency,300+i.v*9+(i.boost?900:0)),Fl}function Fn(i,e,t,n="sine",s=.4,r=Ae.currentTime,o=Gi){let a=Ae.createOscillator(),c=Ae.createGain();a.type=n,a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(e,r+t),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(c).connect(o),a.start(r),a.stop(r+t+.02)}function co(i,e,t,n=Ae.currentTime,s=Gi,r="bandpass"){let o=Ae.createBufferSource(),a=Ae.createBiquadFilter(),c=Ae.createGain();o.buffer=Zl,a.type=r,a.frequency.value=i,c.gain.setValueAtTime(t,n),c.gain.exponentialRampToValueAtTime(8e-4,n+e),o.connect(a).connect(c).connect(s),o.start(n,Math.random()),o.stop(n+e+.02)}var Xt={count:()=>Ae&&Fn(440,438,.22,"square",.16),go:()=>Ae&&(Fn(880,876,.6,"square",.18),Fn(1320,1316,.6,"square",.08)),rail:i=>Ae&&(co(1600,.3,.25+.5*i),Fn(150,45,.25,"triangle",.5*i+.1)),bump:i=>Ae&&(Fn(130,40,.22,"triangle",.3+.5*i),co(700,.14,.3*i)),pass:()=>Ae&&co(600,.35,.2),drift:()=>Ae&&Fn(660,990,.16,"triangle",.18),click:()=>Ae&&Fn(520,700,.06,"triangle",.14),buy:()=>Ae&&[523,659,784].forEach((i,e)=>Fn(i,i,.25,"triangle",.2,Ae.currentTime+e*.08)),no:()=>Ae&&Fn(170,120,.18,"square",.12),win:()=>Ae&&[523,659,784,1047].forEach((i,e)=>Fn(i,i,.5,"triangle",.22,Ae.currentTime+e*.13)),thunder:()=>Ae&&co(120,2.6,.9,Ae.currentTime+.25,Gi,"lowpass")};function KS(){if(!Ae||!Oa.music||!Oa.sound){ns=Ae?Ae.currentTime+.1:0;return}let i=60/118/4,e=[[55,[220,261.6,329.6]],[43.65,[174.6,220,261.6]],[65.4,[196,261.6,329.6]],[49,[196,246.9,293.7]]];for(;ns<Ae.currentTime+.25;){let t=Math.floor(ao/16)%4,n=ao%16,[s,r]=e[t],o=Math.floor(ao/128)%4;n%4===0&&Fn(140,42,.16,"sine",1,ns,is),n%8===4&&co(1900,.14,.5,ns,is),n%2===0&&o>0&&co(8e3,.035,.22,ns,is,"highpass"),(n%2===0||n===15)&&Fn(s*(n%8===6?2:1),s*(n%8===6?2:1),.17,"sawtooth",.36,ns,is),o!==2&&n%2===1&&Fn(r[(ao>>1)%3]*(o===3?2:1),r[(ao>>1)%3]*(o===3?2:1),.22,"triangle",.3,ns,is),ns+=i,ao++}}var $l="apexRush2",FS=$l+"-spare",mm=1,pm=["low","medium","high"],YS=()=>({v:mm,coins:0,car:"apex",own:["apex"],paint:{},up:{},stars:{},best:{},track:0,tier:0,sound:!0,music:!0,quality:"auto",auto:"",seen:!1}),Df=i=>i&&typeof i=="object"&&!Array.isArray(i)?i:{},Zf=(i,e,t,n)=>Number.isFinite(i)?Math.min(t,Math.max(e,Math.floor(i))):n,Qf=i=>$t.some(e=>e.id===i),gm=i=>Zt.some(e=>[0,1,2].some(t=>i===e.id+t)),Bl=(i,e,t)=>Object.fromEntries(Object.entries(Df(i)).filter(([n])=>e(n)).map(([n,s])=>[n,t(s)]).filter(n=>n[1]!==void 0));function _m(i){let e=Df(i),t=YS(),n=r=>typeof e[r]=="boolean"?e[r]:t[r],s=[...new Set(["apex",...(Array.isArray(e.own)?e.own:[]).filter(Qf)])];return{v:mm,coins:Zf(e.coins,0,99999999,0),own:s,car:s.includes(e.car)?e.car:"apex",paint:Bl(e.paint,Qf,r=>Number.isInteger(r)&&pi[r]?r:void 0),up:Bl(e.up,Qf,r=>Object.fromEntries(Rl.map(([o])=>[o,Zf(Df(r)[o],0,3,0)]))),stars:Bl(e.stars,gm,r=>Zf(r,0,3,void 0)),best:Bl(e.best,gm,r=>Number.isFinite(r)&&r>1&&r<3600?r:void 0),track:Zt[e.track]&&Number.isInteger(e.track)?e.track:0,tier:[0,1,2].includes(e.tier)?e.tier:0,sound:n("sound"),music:n("music"),seen:n("seen"),quality:["auto",...pm].includes(e.quality)?e.quality:"auto",auto:pm.includes(e.auto)?e.auto:""}}var ym=()=>{try{return localStorage.getItem($l)}catch{return null}},wm=i=>{try{return JSON.parse(i)}catch{return null}},Se=(()=>{let i=ym(),e=wm(i),t=_m(e);if(i&&(!e||Object.keys(t).some(n=>n!=="v"&&e[n]!==void 0&&JSON.stringify(e[n])!==JSON.stringify(t[n]))))try{localStorage.setItem(FS,i)}catch{}return t})(),ZS=["coins","own","paint","up","stars","best"],Hl=!1,xm=()=>{},vm=i=>{xm=i};function eu(){if(Hl)return;let i=wm(ym());if(i){let e=_m(i);for(let t of ZS)Se[t]=e[t]}}function Yn(i){if(eu(),i(Se)===!1)return!1;try{localStorage.setItem($l,JSON.stringify(Se)),Hl=!1}catch{Hl||(Hl=!0,xm())}return!0}var Om=i=>addEventListener("storage",e=>{e.key===$l&&e.newValue&&(eu(),i())}),Jf=()=>Object.values(Se.stars).reduce((i,e)=>i+e,0),tu=i=>Se.up[i]||(Se.up[i]={engine:0,tyres:0,nitro:0});var fe=i=>document.getElementById(i),Na=matchMedia("(pointer:coarse)").matches,qa=A,fu=i=>{let e=Math.round(i*100);return Math.floor(e/6e3)+":"+(e%6e3/100).toFixed(2).padStart(5,"0")},Os=i=>i.toLocaleString("en-US"),pr=i=>i+(["","st","nd","rd"][i]||"th"),Wm=["Rookie","Pro","Legend"],rd={low:{shadows:0,props:.4,post:Na?0:1,bloom:0,pr:Na?1.5:1,msaa:2,far:480,bump:0,detail:1,rival:1,fall:900},medium:{shadows:1024,props:.7,post:1,bloom:0,pr:1.25,msaa:2,far:640,bump:0,detail:2,rival:1,fall:1800},high:{shadows:2048,props:1,post:1,bloom:1,pr:1.6,msaa:4,far:900,bump:1,detail:2,rival:2,fall:3200}},qm=()=>Se.quality==="auto"?Se.auto||(Na?"low":"high"):Se.quality,os=qm(),Mt=rd[os],hr=1;function Aa(i){let e=fe("load");e.classList.remove("thin","off"),e.classList.add("stop"),fe("loadT").textContent=i,fe("reload").hidden=!1,fe("reload").focus()}fe("reload").onclick=()=>location.reload();var vn;try{vn=new zl({canvas:fe("view"),antialias:!1,powerPreference:"high-performance"})}catch(i){throw Aa("This game needs WebGL 2, and this browser does not offer it. Turn on hardware acceleration in the browser settings or update the browser, then try again."),i}vn.toneMapping=Rc;vn.shadowMap.type=na;var ln=new Ro,ft=new Yt(50,1,.15,2200),Gn=um(vn),Ua=am(),du=cm();ln.add(Ua,du);var Wi=new et(new dn(6.4,7.6).rotateX(-Math.PI/2),new Rt({map:di(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffff70"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,64,64)}),color:2784255,blending:Bn,transparent:!0,depthWrite:!1,fog:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-8}));Wi.renderOrder=3;ln.add(Wi);var Ms=new Qs(16773328,0,95,.44,.65,1.15);ln.add(Ms,Ms.target);var La=Zt.map(i=>{let e=pg(i);return e.name=i.name,e}),Ea,Ye,Kt,Wn,mt,Ns=[],Z,Qe="load",fr=0,lo=0,Ri=0,zs=0,ru=50,za=0,ba=0,Cs=0,fo=null,mi=0,Sm="",po="",nu=0,Ca=0,Bf=new qa,Mm=new qa,Tt=null,Qt=!1,cs=!1,cn={},Zn={},ks=(i,e)=>{fe("bar").style.width=i*100+"%",e&&(fe("loadT").textContent=e)},pu=(i,e)=>{let t=fe("load");t.classList.add("thin"),t.classList.remove("off"),ks(i,e)},go=()=>{cs||fe("load").classList.add("off")},Ta=()=>new Promise(i=>{requestAnimationFrame(()=>setTimeout(i,0)),setTimeout(i,250)}),zm;function Am(i){let e=fe("notice");e.textContent=i,e.hidden=!1,clearTimeout(zm),zm=setTimeout(()=>e.hidden=!0,7e3)}var km={road:"#5b5955",roadN:"#7f7ff7",soil:"#ac9479",rock:"#836950"},QS=i=>{let e=document.createElement("canvas");e.width=e.height=4;let t=e.getContext("2d");return t.fillStyle=i,t.fillRect(0,0,4,4),e},uo=[];function DS(i,e){let t=new Lt(i);return t.wrapS=t.wrapT=Sn,t.anisotropy=8,e&&(t.colorSpace=Nt),t.needsUpdate=!0,t}async function Um(){for(let i of[...uo])try{let e=await wa(Wf[i]),t=Ea[i];t.dispose(),t.image=e,t.needsUpdate=!0,uo=uo.filter(n=>n!==i)}catch{}uo.length&&setTimeout(Um,2e4)}async function JS(){await Promise.all(["900 italic 40px Display","600 20px Text","900 italic 40px Logo"].map(e=>xa(document.fonts.load(e),4e3))),ks(.15),Ea={},await Promise.all(Object.keys(km).map(async e=>{let t=await wa(Wf[e]).catch(()=>(uo.push(e),QS(km[e])));Ea[e]=DS(t,e!=="roadN")})),ks(.45),uo.length&&setTimeout(Um,15e3),await jf(Se.car,Mt.detail<2),ks(.7),Jl({sound:Se.sound,music:Se.music}),dr(),await Ga(Se.track),ks(1),un("home"),go();let i=new URLSearchParams(location.search).get("room");i&&Zh()&&Im(i),requestAnimationFrame(e=>{Ri=e,Fm(e)}),setTimeout(BS,300)}async function BS(){let i=$t.map(e=>e.id).filter(e=>e!==Se.car);if(await Promise.all(i.map(e=>ar(e,!0).catch(()=>{}))),Mt.detail>1)for(let e of i)await ar(e).catch(()=>{}),await Ta()}async function Ga(i,e){if(Ye===La[i]&&!e)return;let t=!Ye,n=Qt;Qt=!0;try{t||(pu(.3,Zt[i].name),await Ta()),Ui(),Lm(i),ks(.8),await Ra(),as(),lu(-.71,6.9,1.16,.72,38,.14),mu()}catch(s){if(t)throw s;console.error(s),Aa("The road could not be opened. Try again.")}finally{Qt=n,!t&&!n&&!fe("load").classList.contains("stop")&&go()}}function Lm(i){Kt&&(ln.remove(Kt.root),Kt.dispose()),Ye=La[i],vn.shadowMap.enabled=!!Mt.shadows,Ea.bump=Mt.bump,Kt=Wg(vn,Ye,Ea,{shadows:Mt.shadows,props:Mt.props,far:Mt.far}),ln.add(Kt.root);let e=Kt.e;ln.environment=Kt.envMap,ln.environmentIntensity=e.envI,ln.fog=new Lo(e.fog[0],e.fog[1]),vn.toneMappingExposure=e.exp,Gn.bloom.strength=e.night?.6:.2,Gn.bloom.radius=.6,Gn.bloom.threshold=e.night?1:2.4,Wn&&(ln.remove(Wn),Wn.geometry.dispose(),Wn.material.dispose(),Wn=null),e.fall&&(Wn=lm(e.fall,e.fall==="rain"?Mt.fall:Mt.fall*1.3|0),Wn.material.uniforms.h.value=innerHeight*vn.getPixelRatio(),ln.add(Wn)),Ms.intensity=e.night?60*e.night:0,Ms.visible=!!e.night,du.userData.clear()}var gu=()=>Mt.post?Gn.render(ln,ft,Mt.bloom):vn.render(ln,ft);function mu(){let i=[];ln.traverse(e=>{(e.isMesh||e.isPoints||e.isLine)&&(i.push([e,e.frustumCulled,e.visible]),e.frustumCulled=!1,e.visible=!0)}),ln.updateMatrixWorld(),Kt.update(0,ft,mt.position,fr),gu();for(let[e,t,n]of i)e.frustumCulled=t,e.visible=n;vn.getContext().finish()}var Hf=0;async function Ra(i=Se.car){let e=++Hf,t=pi[od(i)][1],n=[i,t,Mt.detail,!!Mt.shadows].join();if(n===Sm&&mt||(await jf(i,Mt.detail<2),e!==Hf))return;let s=await Xf(i,t,cr(i,Mt.detail<2),Mt.shadows);if(e!==Hf)return Pl(s);Pl(mt),mt=s,Sm=n,ln.add(mt)}var HS={v:0,st:-.35,brake:!1,boost:!1,thr:0};function as(){mt&&(Kf(mt,Ye,28,2.6,0,0,HS,0),mt.visible=!0)}function Ui(){Ns.forEach(Pl),Ns=[],Z=null,fe("tags").textContent=""}var _u=["Mara","Oskar","Juno","Teo","Ilse","Ravi","Kit","Noor","Bruno","Wren"],od=i=>Se.paint[i]??$t.findIndex(e=>e.id===i);function Rm(){fe("tags").innerHTML=Z.cars.slice(1).map(()=>"<span hidden></span>").join(""),du.userData.clear(),lo=0,za=Z.player.a,ru=50,mi=0,po="",Cs=0,Zn.left=Zn.right=Zn.brake=Zn.drift=Zn.nitro=!1;for(let i in cn)cn[i]=!1;u0(),document.body.classList.toggle("net",!!Z.duel),document.body.classList.toggle("guest",Z.duel==="guest")}async function $S(i,e){let t=Mt.rival<2;return!cr(i.id,t)&&!Pf(i.id,!0)&&await xa(ar(i.id,!0),8e3),cr(i.id,t)||(i.id=mt.userData.id),Xf(i.id,e,cr(i.id,t),Mt.shadows)}var Vm=i=>{let e=0;return Promise.all(i.map(([t,n])=>$S(t,n).then(s=>(ks(.3+.6*++e/i.length),s))))};async function ou(){if(Z!=null&&Z.duel||Qt)return;if(!Wa(Se.track)||!uu(Se.track,Se.tier))return Xt.no(),un("home");Qt=!0,Yf();let i=setTimeout(()=>pu(.2,Zt[Se.track].name),30);try{let e=$t.find(h=>h.id===Se.car),t=Se.tier;await Ga(Se.track),await Ra(),Ui();let n=wn(Date.now()),s=$t.map(h=>h.id).sort(()=>n()-.5),r=od(e.id),o=pi.filter((h,f)=>f!==r).map(h=>h[1]).sort(()=>n()-.5),a=[..._u].sort(()=>n()-.5),c=Xh[t],l=[0,1,2,3,4].map(h=>no({...c},{name:a[h],id:s[h%s.length]}));Ns=await Vm(l.map((h,f)=>[h,o[f]])),Ns.forEach(h=>{ln.add(h),h.position.copy(mt.position)}),mu();let u=no(Lf(e,tu(e.id)),{name:"You",id:e.id});Z=Kh(Ye,u,l,{skill:c.skill,seed:Date.now()&65535}),Z.tier=t,Z.driftPay=0,Rm(),Ri=performance.now(),un("race")}catch(e){console.error(e),Ui(),as(),un("home"),Am("The race could not be opened. Check your connection and try again.")}finally{clearTimeout(i),Qt=!1,fe("load").classList.contains("stop")||go()}}var Li={track:0,tier:0},ti="",Ai=null,bm=0,Cm=0,ad=()=>({car:$t.findIndex(i=>i.id===Se.car),paint:od(Se.car)}),lr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Im(i){if(i=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5),i.length<5){ti="The code has 5 letters and digits",un("lobby");return}ti="Looking for the race\u2026",tf(i,ad()),un("lobby")}function Nm(){if(!me.host||!me.peer||!me.free||Qt)return;let i=wn(Date.now()),e=a=>[...Array(a).keys()].sort(()=>i()-.5),t=e($t.length),n=[ad().paint,me.peer.paint],s=e(pi.length).filter(a=>!n.includes(a)),r=e(_u.length),o={k:"start",r:++me.round,...Li,seed:Date.now()&65535,bots:[0,1,2,3].map(a=>[t[a],s[a],r[a]])};Tn(o),Pm(o)}async function Pm(i){var t,n;for(;Qt;)await Ta();if(!me.peer)return;Qt=!0,me.round=i.r,me.free=!1,Sa(!1),fe("settings").hidden=!0,pu(.2,Zt[i.track].name);let e={go:null,ready:0};Ai=e;try{await Ga(i.track),await Ra(),Ui();let s=Xh[i.tier],r=$t[(t=me.peer)==null?void 0:t.car]||$t[0],o=pi[(n=me.peer)==null?void 0:n.paint]||pi[1],a=no({...jh[i.tier]},{name:"Friend",id:r.id}),c=i.bots.map(h=>no({...s},{name:_u[h[2]],id:$t[h[0]].id})),l=no({...jh[i.tier]},{name:"You",id:Se.car});Ns=await Vm([[a,o[1]],...i.bots.map((h,f)=>[c[f],pi[h[1]][1]])]),Ns.forEach(h=>{ln.add(h),h.position.copy(mt.position)}),mu(),Z=Kh(Ye,l,[a,...c],{skill:s.skill,seed:i.seed,duel:me.host?"host":"guest"}),Object.assign(Z,{tier:i.tier,track:i.track,driftPay:0,round:i.r}),Rm(),ks(.9,"Waiting for your friend"),me.host?(e.ready++,jm()):Tn({k:"ready",r:i.r});let u=performance.now();for(;e.go===null&&me.peer&&performance.now()-u<45e3;)await Ta();if(e.go===null)throw new Error(me.peer?"Your friend could not open the race":"Your friend left");Ri=performance.now(),Z.t=(Ri-e.go)/1e3,Qt=!1,go(),un("race")}catch(s){ti=s.message,Qt=!1,Z=null,Ui(),go(),me.free=!0,as(),un("lobby")}Ai===e&&(Ai=null)}function jm(){if(Ai&&Ai.ready>1){let i=performance.now()+3500+me.rtt/2;Tn({k:"go",r:me.round,at:i}),Ai.go=i}}function e0(){let i=performance.now();i-bm<48||!me.peer||(bm=i,Tn({k:"s",r:Z.round,t:+Z.t.toFixed(3),c:(Z.duel==="host"?[Z.player,...Z.cars.slice(2)]:[Z.player]).map(Z.pack)}))}function $f(i){Z!=null&&Z.duel&&!Z.alone&&(Z.alone=!0,Z.adopt(),(Qe==="race"||Qe==="paused")&&id(i))}wg({room(){ti="",Qe==="lobby"&&qi()},ping(){Qe==="lobby"&&(fe("lPing").textContent=Jm())},peer(){ti="",me.host&&Tn({k:"pick",...Li}),Xt.buy(),Qe==="lobby"&&qi()},left(){$f("Your friend left"),ti="Your friend left",Qe==="lobby"&&qi(),Qe==="result"&&ho()},fail(i){$f("Connection lost"),ti={none:"No race with this code. Check it with your friend",full:"This race already has two players",busy:"The race server is full. Try again in a few minutes",version:"You and your friend have different versions. Both reload the page",lost:"The connection was lost. Create the race again",idle:"Nobody joined for 20 minutes, so the race was closed"}[i]||"Could not reach the race server. Check your connection and try again",Qe==="lobby"&&qi(),Qe==="result"&&ho()},msg(i){if(i.k==="s"){if(!(Z!=null&&Z.duel)||Z.alone||i.r!==Z.round||!Array.isArray(i.c))return;if(Z.report(Z.cars[1],i.t,i.c[0]),Z.duel==="guest")for(let e=1;e<5;e++)i.c[e]&&Z.report(Z.cars[e+1],i.t,i.c[e])}else if(i.k==="fin"&&i.r===me.round){me.free=!0;let e=(Z==null?void 0:Z.duel)&&Z.round===i.r&&Z.cars[1];e&&!e.fin&&i.dnf?e.dnf=!0:e&&!e.fin&&i.t>0&&i.t<9999&&(e.fin=+i.t),Qe==="result"&&ho()}else if(i.k==="gone"&&i.r===me.round)me.free=!0,$f("Your friend went back to the lobby"),Qe==="lobby"&&qi(),Qe==="result"&&ho();else if(i.k==="ready"&&me.host&&i.r===me.round&&Ai)Ai.ready++,jm();else{if(me.host)return;if(i.k==="pick"&&lr(i.track,Zt.length)&&lr(i.tier,3))Li={track:i.track,tier:i.tier},Qe==="lobby"&&qi();else if(i.k==="go"&&i.r===me.round&&Ai&&Number.isFinite(i.at)){let e=performance.now()+(i.at-vg());Ai.go=je(e,performance.now()-4e3,performance.now()+9e3)}else i.k==="start"&&lr(i.track,Zt.length)&&lr(i.tier,3)&&Number.isInteger(i.r)&&Number.isInteger(i.seed)&&Array.isArray(i.bots)&&i.bots.length===4&&i.bots.every(e=>Array.isArray(e)&&lr(e[0],$t.length)&&lr(e[1],pi.length)&&lr(e[2],_u.length))&&(Li={track:i.track,tier:i.tier},Pm(i))}}});function t0(){Z!=null&&Z.duel&&!Z.alone&&Tn({k:"gone",r:Z.round}),Ui(),as(),un("lobby")}function nd(){ma(),ti="",Ui(),as(),un("home")}setInterval(()=>{if(!document.hidden&&!cs||Qt||!(Z!=null&&Z.duel)||Z.alone)return;let i=performance.now(),e=(i-Ri)/1e3;Ri=i,Ym(e),mi&&Qe!=="result"&&(mi+=e,mi>1.9&&Bm())},200);function n0(i){let e=Z.player;if(i.type==="dnf"){mi=.01,Z.duel?Tn({k:"fin",t:0,dnf:1,r:Z.round}):Tt={rank:e.rank,st:0,time:0,dnf:!0,rows:[["Not finished",0]],total:0},Ss("Time is up"),Xt.no();return}if(Z.duel&&i.type==="finish"){mi=.01,Tn({k:"fin",t:e.fin,r:Z.round}),Ss("Finish"),Xt.win();return}if(i.type==="rail")Xt.rail(i.x),zs=Math.max(zs,.25+i.x*.8),Ca=Math.max(Ca,i.x*.8),Km(18);else if(i.type==="bump")Xt.bump(i.x),zs=Math.max(zs,.15+i.x*.5);else if(i.type==="pass")Xt.pass(),Z.driftPay+=25,id("Overtake +25");else if(i.type==="driftEnd"){let t=Math.min(200,Math.round(i.x*40/5)*5);Z.driftPay+=t,Xt.drift(),id("Drift +"+t)}else i.type==="finish"&&i0(e)}var Xm=i=>Math.round([1e3,700,500,300,200,120][i-1]*(1+Z.tier*.8)*(1+(Z.track??Se.track)*.12)/10)*10;function i0(i){eu();let e=Ye.def,t=i.rank,n=Math.max(0,4-t),s=e.id+Z.tier,r=Se.stars[s]||0,o=Se.best[s],a=i.fin,c=Xm(t),l=Math.max(0,n-r)*200*(1+Z.tier);Tt={rank:t,st:n,time:a,record:!o||a<o,rows:[[pr(t)+" place",c],...Z.driftPay?[["Drifts and overtakes",Z.driftPay]]:[],...l?[["New stars",l]]:[]]},Tt.total=Tt.rows.reduce((u,h)=>u+h[1],0),Yn(u=>{u.coins+=Tt.total,u.stars[s]=Math.max(r,n),Tt.record&&(u.best[s]=a)}),mi=.01,t===1?Xt.win():Xt.drift(),Ss(t===1?"Victory":pr(t))}var s0=()=>{var s;let i=(s=navigator.getGamepads)==null?void 0:s.call(navigator)[0],e=i&&Math.abs(i.axes[0])>.18?i.axes[0]:0,t=r=>{var o;return(o=i==null?void 0:i.buttons[r])==null?void 0:o.pressed},n=cn.KeyS||cn.ArrowDown||Zn.brake||t(6)||t(1);return{steer:je((cn.KeyD||cn.ArrowRight||Zn.right?1:0)-(cn.KeyA||cn.ArrowLeft||Zn.left?1:0)+e,-1,1),gas:!n&&(cn.KeyW||cn.ArrowUp||document.body.classList.contains("hasTouch")||t(7)||t(0))?1:0,brake:n?1:0,drift:cn.Space||Zn.drift||t(2)||t(5),nitro:cn.ShiftLeft||cn.ShiftRight||Zn.nitro||t(3)||t(4)}};function Km(i){let e=Z.player,t=Math.sign(e.a)||1,n=Ye.point(Ye.start+e.prog+.6,t*9.7),s=-Math.sin(n.h),r=-Math.cos(n.h),o=Math.cos(n.h),a=-Math.sin(n.h);for(let c=0;c<i;c++){let l=e.v*(.45+Math.random()*.45),u=-t*Math.random()*4;Ua.userData.spark(n.x+(Math.random()-.5)*2*s,n.y+.35+Math.random()*.4,n.z+(Math.random()-.5)*2*r,s*l+o*u,1+Math.random()*4,r*l+a*u)}}var Ma=new qa,Em=new qa;function r0(i){let e=Z.player,t=e.drift||e.brake&&e.v>14||e.thr&&e.v<9&&Z.t>0;mt.updateMatrixWorld();for(let[n,s]of[[0,-.8],[1,.8]])if(Ma.set(s-.14,.05,1.36).applyMatrix4(mt.matrixWorld),Em.set(s+.14,.05,1.36).applyMatrix4(mt.matrixWorld),du.userData.add(n,Ma.clone(),Em.clone(),t&&!Kt.e.snow?.55:t?.25:0),t&&(e.drift||e.v<9)){let r=mt.rotation.y,o=Kt.e.snow?.95:Kt.e.night?.22:.72;Ua.userData.smoke(Ma.x,Ma.y+.15,Ma.z,-Math.sin(r)*e.v*.25,-Math.cos(r)*e.v*.25,o,e.drift?1.15:.7)}e.touch>.25&&e.v>8&&Km(Math.random()<i*70?2:0)}var ei={},rs={},qn=new qa;function o0(i){let e=innerWidth>innerHeight?i:0;e?ft.setViewOffset(innerWidth,innerHeight,-innerWidth*e,0,innerWidth,innerHeight):ft.clearViewOffset()}var ur={a:.18,sway:.05,d:9.2,h:2.4,look:.75,f:40,off:.05};function a0(){let i=Z.cars.length,e=Tt.rank,t=e%2?-1:1,n=t*(ur.a+Math.sin(Cs)*ur.sway);lu(e>i/2?n:Math.PI-n,ur.d,ur.h,innerWidth>innerHeight?ur.look:-1.8,ur.f,ur.off)}function lu(i,e,t,n,s,r){let o=mt.position,a=mt.rotation.y+i;ft.position.set(o.x+Math.sin(a)*e,o.y+t,o.z+Math.cos(a)*e),ft.lookAt(o.x,o.y+n,o.z),ft.fov=innerWidth>innerHeight?s:s*1.55,o0(r),ft.updateProjectionMatrix()}function c0(i,e,t,n){za=Ze(za,t,1-Math.exp(-i*9));let s=51+n.v*.085+(n.boost?7:0);ru=Ze(ru,s,1-Math.exp(-i*4)),ft.clearViewOffset();let r=Ye.start+e;if(ba===2)Ye.point(r+.35,t,ei),ft.position.set(ei.x,ei.y+1.12,ei.z),Ye.point(r+16,t*.96+n.psi*9,rs),ft.up.set(Math.sin(ei.b)*Math.cos(ei.h),1,0).normalize(),ft.lookAt(rs.x,rs.y+.55,rs.z),mt.visible=!1;else{let a=(ba?8.4:6.15)+n.v*.011+(n.boost?.7:0);Ye.point(r-a,za*.95,ei),Ye.point(r+14,za*.9,rs),ft.position.set(ei.x,Math.max(ei.y,mt.position.y-ei.g*a)+(ba?2.9:2.12),ei.z),ft.up.set(0,1,0),ft.lookAt(rs.x,Ze(rs.y,mt.position.y+ei.g*14,.4)-.15,rs.z),ft.rotateZ(-n.st*.012*Math.min(1,n.v/40)),mt.visible=!0}zs=Math.max(0,zs-i*2.2);let o=zs*zs*.35+n.v*n.v*9e-7+(n.boost?.006:0);ft.position.x+=(Math.random()-.5)*o,ft.position.y+=(Math.random()-.5)*o,ft.fov=ru*(innerWidth<innerHeight?1.35:1),ft.updateProjectionMatrix()}var l0=fe("gauge").getContext("2d"),ss=fe("map").getContext("2d"),ka,au,ed=0,iu=(i,e)=>{let t=fe(i);t._v!==e&&(t._v=e,t.textContent=e)};function u0(){let i=1e9,e=-1e9,t=1e9,n=-1e9,s=Ye.closed?Ye.N:Math.ceil((Ye.start+Ye.total)/Ye.ds)+3;for(let u=0;u<s;u++)i=Math.min(i,Ye.X[u]),e=Math.max(e,Ye.X[u]),t=Math.min(t,Ye.Z[u]),n=Math.max(n,Ye.Z[u]);let r=252/Math.max(e-i,n-t);au=(u,h)=>[150+(u-(i+e)/2)*r,150+(h-(t+n)/2)*r],ka=document.createElement("canvas"),ka.width=ka.height=300;let o=ka.getContext("2d");o.lineJoin=o.lineCap="round";for(let[u,h]of[[17,"#0c1013b0"],[7,"#fffdf2"]]){o.beginPath();for(let f=0;f<s;f+=3)o.lineTo(...au(Ye.X[f],Ye.Z[f]));Ye.closed&&o.closePath(),o.lineWidth=u,o.strokeStyle=h,o.stroke()}let a=Ye.at(Ye.closed?0:Ye.start+Ye.total);o.fillStyle="#d8321c";let[c,l]=au(a.x,a.z);o.fillRect(c-7,l-7,14,14)}function Ss(i){if(i===po)return;po=i;let e=fe("msg");e.textContent=i,e.classList.remove("pop"),i&&(e.offsetWidth,e.classList.add("pop"))}var Tm;function id(i){let e=fe("toast");e.textContent=i,e.classList.add("on"),clearTimeout(Tm),Tm=setTimeout(()=>e.classList.remove("on"),1100)}function h0(i,e){let t=Z.player,n=Z.t;if(iu("posN",t.rank),iu("posT","/ "+Z.cars.length),iu("kmh",Math.round(t.v*3.6)),iu("gear",e),fe("nos").firstChild.style.transform=`scaleX(${t.nitro.toFixed(3)})`,fe("nos").classList.toggle("on",t.boost),n<0){let c=Math.ceil(-n);c<=3&&po!==""+c&&(Ss(""+c),Xt.count())}else if(n<1)po!=="Go"&&(Ss("Go"),Xt.go());else if(!t.fin&&n>1){let c=Z.lap();if(Ye.closed&&c===Ye.def.laps&&c>1&&t.prog-Ye.len*(c-1)<t.v*2)Ss("Final lap");else{let l=Z.ends?Math.ceil(Z.ends-n):99;l>0&&l<6&&!t.dnf?po!==""+l&&(Ss(""+l),Xt.count()):t.dnf||Ss("")}}if(ed-=i,ed>0)return;ed=.033,fe("lap").innerHTML=`<b>${fu(Math.max(0,t.fin||n))}</b>${Z.ends&&!t.fin?`<i>Finish within ${Math.max(0,Math.ceil(Z.ends-n))} s</i>`:Ye.closed?`Lap ${Z.lap()} of ${Ye.def.laps}`:`${((Ye.total-je(t.prog,0,Ye.total))/1e3).toFixed(1)} km to go`}`;let s=l0,r=t.spec.top*1.24,o=2.36,a=4.56;s.clearRect(0,0,440,440),s.save(),s.translate(220,220),s.lineCap="butt",s.lineWidth=15,s.strokeStyle="#fffdf22e",s.beginPath(),s.arc(0,0,196,o,o+a),s.stroke(),s.strokeStyle="#d8321c99",s.beginPath(),s.arc(0,0,196,o+a*.86,o+a),s.stroke(),s.strokeStyle=t.boost?"#39c8ff":"#f5b700",s.beginPath(),s.arc(0,0,196,o,o+a*Math.min(1,t.v/r)),s.stroke(),s.strokeStyle="#fffdf2";for(let c=0;c<=r*3.6;c+=20){let l=o+a*c/(r*3.6),u=c%40===0,h=Math.cos(l),f=Math.sin(l);s.lineWidth=u?4:2,s.beginPath(),s.moveTo(h*184,f*184),s.lineTo(h*(u?166:173),f*(u?166:173)),s.stroke()}s.restore(),ss.clearRect(0,0,300,300),ss.drawImage(ka,0,0);for(let c of[...Z.cars].reverse()){let l=Ye.at(Ye.start+c.prog,rs),[u,h]=au(l.x,l.z);ss.beginPath(),ss.arc(u,h,c===t?12:8,0,7),ss.fillStyle=c===t?"#f5b700":Z.duel&&c===Z.cars[1]?"#39c8ff":"#d8321c",ss.fill(),ss.lineWidth=3,ss.strokeStyle="#15181b",ss.stroke()}}function f0(){let i=[...fe("tags").children],e=[];Z.cars.slice(1).forEach((t,n)=>{let s=i[n],r=t.prog-Z.player.prog,o=Z.duel&&n===0,a=Qe==="race"&&r>4&&r<(o?420:110)&&!Z.player.fin;if(a){if(qn.copy(Ns[n].position),qn.y+=1.75,qn.project(ft),a=qn.z<1,a){let c=(qn.x+1)*innerWidth/2,l=(1-qn.y)*innerHeight/2;a=!e.some(u=>Math.abs(u[0]-c)<innerWidth*.04&&Math.abs(u[1]-l)<innerHeight*.045),a&&e.push([c,l])}if(a){let c=`translate(${((qn.x+1)*innerWidth/2).toFixed(1)}px,${((1-qn.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`;s.style.transform=c;let l=o?"Friend "+pr(t.rank):pr(t.rank);s._v!==l&&(s.textContent=s._v=l,s.classList.toggle("pal",o))}}s.hidden=!a})}function Fm(i){if(requestAnimationFrame(Fm),cs)return;let e=(i-Ri)/1e3;if(Ri=i,Qt)return;let t=Math.min(.1,Math.max(0,e));fr+=t;let n=(Z==null?void 0:Z.duel)&&!Z.alone;if(Qe==="paused"&&!n)return;let s=mt.position;if(Kt.e.night&&(Ms.intensity=(Qe==="result"?10:60)*Kt.e.night),Z&&(Qe==="race"||Qe==="result"||Qe==="paused")){let r=Qe==="result";Ym(n?e:t);let o=lo/fa,a=Z.player,c=(h,f,d)=>h[f]===void 0?h[d]:Ze(h[f],h[d],o);Z.cars.forEach((h,f)=>{let d=f?Ns[f-1]:mt;if(Kf(d,Ye,c(h,"p0","prog"),c(h,"a0","a"),c(h,"h0","psi"),c(h,"l0","slip"),h,t),f){let _=h.prog-a.prog;d.visible=(_>(r?-420:-60)&&_<420||Ye.closed&&Math.abs(_)>Ye.len-60)&&(!r||d.position.distanceToSquared(ft.position)>9)}}),r?(Cs+=t*.35,a0(),mt.visible=!0):c0(t,c(a,"p0","prog"),c(a,"a0","a"),a);let l=dm(a,a.spec.top,t);r||(h0(t,l),r0(t)),f0(),r&&(Cm-=t)<0&&(Cm=.5,Z.duel?ho():fe("rList").innerHTML=ld()),Wi.material.opacity=Ze(Wi.material.opacity,a.boost?.85+Math.random()*.25:0,.25),Wi.visible=Wi.material.opacity>.01,Wi.visible&&(qn.set(0,.05,3.5).applyMatrix4(mt.matrixWorld),Wi.position.copy(qn),Wi.rotation.copy(mt.rotation)),mi&&!r&&(mi+=t,mi>1.9&&Bm()),Ca=Math.max(0,Ca-t*2);let u=r?0:je((a.v-24)*.0011,0,.06)+(a.boost?.028:0);Gn.u.blur.value=Ze(Gn.u.blur.value,u,.15),Gn.u.hit.value=Ca,Gn.u.warp.value=Ze(Gn.u.warp.value,a.boost?1:0,.12),Qe==="race"&&d0(e)}else Wi.visible=!1,Gn.u.blur.value=Gn.u.hit.value=Gn.u.warp.value=0,Qe==="garage"?(fo||(Cs+=t*.22),lu(-.72+Cs,7.5,1.35,.5,38,.17)):lu(-.71+Math.sin(fr*.16)*.16,6.9,1.16+Math.sin(fr*.11)*.14,.72,38,.14);if(Ms.intensity&&(mt.updateMatrixWorld(),qn.set(0,.75,-1.6).applyMatrix4(mt.matrixWorld),Ms.position.copy(qn),qn.set(0,-.4,-26).applyMatrix4(mt.matrixWorld),Ms.target.position.copy(qn)),Kt.e.fall==="rain"&&Math.random()<t*.07&&Qe==="race"&&(Kt.hemi.intensity=6,Xt.thunder()),Kt.hemi.intensity=Ze(Kt.hemi.intensity,Kt.e.hemi[2],Math.min(1,t*7)),Ua.userData.step(t),Kt.update(t,ft,s,fr),Bf.copy(ft.position).sub(Mm).divideScalar(Math.max(t,.004)),Mm.copy(ft.position),Wn){let r=Wn.material.uniforms;r.t.value=fr,r.cam.value.copy(ft.position),Bf.length()<140&&r.vel.value.lerp(Bf,.2)}gu()}function Ym(i){let e=Z.duel&&!Z.alone,t=Qe==="race"?s0():{steer:0,gas:0,brake:0},n=e?1500:14;lo+=e?Math.min(i,12):Math.min(i,.1);let s=0;for(;lo>=fa&&s++<n;){for(let r of Z.cars)r.p0=r.prog,r.a0=r.a,r.h0=r.psi,r.l0=r.slip;if(Z.step(t),lo-=fa,Z.events.length){for(let r of Z.events)n0(r);Z.events.length=0}}s>=n&&(lo=0),e&&e0()}var td=0,su=0;function d0(i){if(Se.quality!=="auto"||document.hidden||i>.25||(td++,su+=i,su<1.5))return;let e=su/td*1e3;td=su=0,e>21.5?nu++:nu=0,nu&&(e<27&&hr>.8?(hr-=.1,dr()):os!=="low"?(os=os==="high"?"medium":"low",Yn(t=>{t.auto=os}),Mt=rd[os],hr=1,vn.shadowMap.enabled=!!Mt.shadows,Kt.sun.castShadow=!!Mt.shadows,dr()):hr>.62&&(hr-=.12,dr()),nu=0)}function dr(){let i=innerWidth,e=innerHeight,t=Math.min(Mt.pr,devicePixelRatio||1)*hr;vn.setPixelRatio(t),vn.setSize(i,e,!1),vn.shadowMap.type=os==="high"?na:ta,Gn.msaa(Mt.msaa),Gn.size(Math.round(i*t),Math.round(e*t)),ft.aspect=i/e,ft.updateProjectionMatrix(),Ua.userData.mat.uniforms.h.value=e*t,Wn&&(Wn.material.uniforms.h.value=e*t),Qe==="paused"&&!cs&&!Qt&&gu()}addEventListener("resize",dr);fe("view").addEventListener("webglcontextlost",i=>{if(i.preventDefault(),cs=!0,!Ye)return Aa("The graphics card stopped while the game was loading.");(!(Z!=null&&Z.duel)||Z.alone)&&bs.pause(),pu(.5,"The graphics card stopped. Waiting for it to come back"),setTimeout(()=>{cs&&(fe("reload").hidden=!1)},4e3)});fe("view").addEventListener("webglcontextrestored",async()=>{if(Ye){for(;Qt;)await Ta();Qt=!0;try{if(Lm(La.indexOf(Ye)),Wn){let i=Wn.material.uniforms;i.t.value=fr,i.cam.value.copy(ft.position)}dr(),mu(),gu()}catch(i){return console.error(i),Aa("The picture could not be restored. Your progress is saved.")}finally{Qt=!1}cs=!1,fe("reload").hidden=!0,go(),(!(Z!=null&&Z.duel)||Z.alone)&&(Ri=performance.now(),bs.pause())}});var p0=["home","garage","pause","result","settings","lobby"],yu=0,cu=null,Zm=[-99,-99],sd=(i,e)=>{yu=performance.now()+i,cu=e?null:Zm},g0=i=>performance.now()<yu&&(!cu||Math.hypot(i.clientX-cu[0],i.clientY-cu[1])<40),cd=new Set,Qm=["Space","Enter","NumpadEnter"];addEventListener("keydown",i=>{!Qm.includes(i.code)||i.target.tagName==="INPUT"||(i.repeat||performance.now()<yu?i.preventDefault():cd.add(i.code))},!0);addEventListener("keyup",i=>{Qm.includes(i.code)&&i.target.tagName!=="INPUT"&&!cd.delete(i.code)&&i.preventDefault()},!0);function un(i){i!==Qe&&(Qe!=="load"&&sd(i==="result"?700:300,i==="result"),cd.clear()),Qe=i;for(let t of p0)fe(t).hidden=t!==({paused:"pause"}[i]||i);if(fe("hud").hidden=i!=="race"&&i!=="paused",fe("touch").hidden=i!=="race"||!document.body.classList.contains("hasTouch"),i!=="race"&&fm(),i==="home"&&hu(),i==="garage"&&gr(),i==="lobby"&&qi(),i==="paused"){let t=(Z==null?void 0:Z.duel)&&!Z.alone;fe("pTitle").textContent=t?"Race menu":"Paused",fe("pNote").textContent=t?"The race goes on while this is open.":""}i!=="race"&&fe("tags").querySelectorAll("span").forEach(t=>t.hidden=!0);let e={home:"raceBtn",result:"nextBtn"}[i];e&&!Na&&fe(e).focus({preventScroll:!0})}var m0=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),_0=i=>{let e=[],t=1e9,n=-1e9,s=1e9,r=-1e9;for(let a=0;a<i.N;a+=8)t=Math.min(t,i.X[a]),n=Math.max(n,i.X[a]),s=Math.min(s,i.Z[a]),r=Math.max(r,i.Z[a]);let o=88/Math.max(n-t,r-s);for(let a=0;a<i.N;a+=8)e.push((50+(i.X[a]-(t+n)/2)*o).toFixed(1)+" "+(50+(i.Z[a]-(s+r)/2)*o).toFixed(1));return`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${e.join("L")}${i.closed?"Z":""}"/></svg>`},Dm=La.map(_0),Wa=i=>Jf()>=Zt[i].stars,uu=(i,e)=>e===0||(Se.stars[Zt[i].id+(e-1)]||0)>0;function hu(){let i=Se.track,e=Zt[i],t=La[i];uu(i,Se.tier)||(Se.tier=0),fe("starN").textContent=Jf()+" / 54",fe("coinN").textContent=Os(Se.coins),fe("tName").textContent=e.name;let n=!Wa(i);fe("tInfo").textContent=n?`Collect ${e.stars} stars to open this road`:e.laps?`${e.laps} laps, ${(t.total/1e3).toFixed(1)} km`:`Sprint, ${(t.total/1e3).toFixed(1)} km`,fe("tiers").innerHTML=Wm.map((r,o)=>`<button data-tier="${o}" aria-pressed="${o===Se.tier}" ${n||!uu(i,o)?"disabled":""}>${r}<small>${m0(Se.stars[e.id+o]||0)}</small></button>`).join("");let s=Se.best[e.id+Se.tier];fe("tBest").textContent=n?"":s?"Best time "+fu(s):"No time set yet",fe("raceBtn").disabled=n,fe("routes").innerHTML=Zt.map((r,o)=>{let a=Wa(o),c=[0,1,2].reduce((l,u)=>l+(Se.stars[r.id+u]||0),0);return`<button data-track="${o}" aria-pressed="${o===i}" class="${a?"":"lock"}"><b>${r.name}</b><small>${a?`\u2605 ${c} / 9`:`\u2605 ${r.stars} to open`}</small>${Dm[o]}</button>`}).join("")}var _i=Se.car;function gr(){let i=$t.find(a=>a.id===_i),e=Se.own.includes(i.id),t=tu(i.id),n=Lf(i,e?t:{});fe("coinG").textContent=Os(Se.coins),fe("cName").textContent=i.name,fe("cNote").textContent=i.note;let s=(a,c,l,u,h)=>`<dt>${a}</dt><dd><i style="width:${(100*(c-u)/(h-u)).toFixed(0)}%"></i><i style="left:${(100*(l-u)/(h-u)).toFixed(0)}%;width:${Math.max(0,100*(c-l)/(h-u)).toFixed(0)}%"></i></dd>`;fe("cStats").innerHTML=s("Top speed",n.top,i.top,60,101)+s("Acceleration",n.acc,i.acc,8,25)+s("Grip",n.grip,i.grip,17,33)+s("Nitro",n.nitro,i.nitro,1,6.2),fe("cUp").innerHTML=e?Rl.map(([a,c])=>{let l=t[a],u=Uf(i,l);return`<button data-up="${a}" ${l>2?"disabled":""}>${c} ${"\u25CF".repeat(0)}${l} / 3<small>${l>2?"Full":Os(u)}</small></button>`}).join(""):"";let r=!Wa(Se.track);fe("cBuy").innerHTML=e?Se.car===i.id?`<button class="go" data-a="race" ${r?"disabled":""}><b>Race</b></button>${r?`<span>${Zt[Se.track].name} opens with ${Zt[Se.track].stars} stars</span>`:""}`:'<button class="go" data-a="use"><b>Drive this</b></button>':`<button class="go" data-a="buy" ${Se.coins<i.price?"disabled":""}><b>Buy for ${Os(i.price)}</b></button>${Se.coins<i.price?`<span>${Os(i.price-Se.coins)} more coins needed</span>`:""}`;let o=Se.paint[i.id]??$t.indexOf(i);fe("paints").innerHTML=pi.map((a,c)=>`<button data-paint="${c}" aria-label="${a[0]}" aria-pressed="${c===o}" style="background:#${a[1].toString(16).padStart(6,"0")}"></button>`).join(""),fe("carList").innerHTML=$t.map(a=>`<button data-car="${a.id}" aria-pressed="${a.id===_i}" class="${Se.own.includes(a.id)?"":"lock"}"><b>${a.name}</b><small>${Se.own.includes(a.id)?Se.car===a.id?"Your car":"Owned":Os(a.price)+" coins"}</small></button>`).join("")}var Jm=()=>me.rtt?`Connection ${Math.round(me.rtt)} ms`:"";function qi(){document.body.classList.remove("net","guest");let i=!!me.code,e=!!me.peer;if(fe("lNote").textContent=ti||(e?me.host?"Your friend is here. Pick a road and start.":"You are in. Your friend picks the road and starts.":i?"Send the link or the code to your friend, then wait here.":"You and a friend, each on your own computer, with four rivals on the road."),fe("lOff").hidden=i,fe("lRoom").hidden=!i||e,fe("lCodeBig").textContent=me.code,fe("lCopy").textContent=Qh(me.code)?"Copy link":"Copy code",fe("lPick").hidden=!e,fe("lPing").textContent=e?Jm():"",fe("lGo").hidden=!(e&&me.host),fe("lGo").disabled=!me.free,e&&!me.free&&me.host&&(fe("lNote").textContent="Your friend is still racing. You can start when they finish."),e){let t=me.host?"":"disabled";fe("lTracks").innerHTML=Zt.map((n,s)=>`<button data-ltrack="${s}" aria-pressed="${s===Li.track}" ${t}><b>${n.name}</b><small>${n.laps?n.laps+" laps":"Sprint"}</small>${Dm[s]}</button>`).join(""),fe("lTiers").innerHTML="<span>Rivals</span>"+Wm.map((n,s)=>`<button data-ltier="${s}" aria-pressed="${s===Li.tier}" ${t}>${n}</button>`).join("")}}function ld(){return Z.order.map((i,e)=>`<li class="${i===Z.player?"me":Z.duel&&i===Z.cars[1]?"pal":""}"><span>${e+1}</span><span>${i.name}, ${$t.find(t=>t.id===i.id).name}</span><span>${i.fin?fu(i.fin):i.dnf?"not finished":"racing"}</span></li>`).join("")}function ho(){if(!(Z!=null&&Z.duel)||!Z.player.fin&&!Z.player.dnf)return;let i=Z.player,e=Z.cars[1],t=e.fin-i.fin;fe("rPos").textContent=i.dnf?"Time is up":i.rank===1?"Victory":pr(i.rank)+" place",fe("rList").innerHTML=ld(),fe("rDuel").textContent=i.dnf?e.fin?"Your friend reached the finish, you did not":e.dnf?"Neither of you reached the finish":Z.alone?"Your friend left the race":"Your friend is still racing":e.dnf?"Your friend did not reach the finish":e.fin?Math.abs(t)<.005?"A dead heat with your friend":t>0?`You beat your friend by ${t.toFixed(2)} s`:`Your friend was ${(-t).toFixed(2)} s faster`:Z.alone?"Your friend left the race":"Your friend is still racing",fe("againBtn").hidden=Z.duel!=="host",fe("againBtn").disabled=!me.peer||!me.free,fe("rWait").textContent=me.peer?Z.duel==="guest"?"Your friend starts the next race.":"":"Your friend is no longer connected."}function Bm(){if(Z.duel){let e=Z.player,t=Xm(e.rank);Tt={rank:e.rank,st:0,time:e.fin,dnf:e.dnf,rows:e.dnf?[["Not finished",0]]:[[pr(e.rank)+" place",t],...Z.driftPay?[["Drifts and overtakes",Z.driftPay]]:[]]},Tt.total=Tt.rows.reduce((n,s)=>n+s[1],0),Tt.total&&Yn(n=>{n.coins+=Tt.total})}if(Cs=0,un("result"),fe("rPos").textContent=Tt.dnf?"Time is up":Tt.rank===1?"Victory":pr(Tt.rank)+" place",fe("rTime").textContent=Tt.dnf?"The others were home and you were still on the road":fu(Tt.time)+(Tt.record?", your best time":""),fe("rStars").innerHTML="\u2605".repeat(Tt.st)+`<span class="off">${"\u2605".repeat(3-Tt.st)}</span>`,fe("rPay").innerHTML=Tt.rows.map(e=>`<tr><td>${e[0]}</td><td>${Os(e[1])}</td></tr>`).join("")+`<tr><td>Coins</td><td>+${Os(Tt.total)}</td></tr>`,fe("rList").innerHTML=ld(),Z.duel)return ho();let i=Hm();fe("nextBtn").firstChild.textContent=i?"Next race":"Race again",document.querySelector("#result [data-a=retry]").hidden=!i}function Hm(){if(!(Tt!=null&&Tt.st))return null;let i=(t,n)=>Wa(t)&&uu(t,n)&&!Se.stars[Zt[t].id+n],e=Se.track+1;if(e<Zt.length){for(let t=Se.tier;t>=0;t--)if(i(e,t))return[e,t]}for(let t=0;t<3;t++)for(let n=0;n<Zt.length;n++)if(i(n,t))return[n,t];return null}function $m(){let i=(e,t,n)=>`<span>${e}</span><span class="seg">${n.map(([s,r])=>`<button data-set="${t}" data-v="${s}" aria-pressed="${String(Se[t])===String(s)}">${r}</button>`).join("")}</span>`;fe("sets").innerHTML=i("Sound","sound",[[!0,"On"],[!1,"Off"]])+i("Music","music",[[!0,"On"],[!1,"Off"]])+i("Graphics","quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]]),fe("settings").hidden=!1}async function Gm(i){_i=i,gr();let e=n=>{_i===i&&Qe==="garage"&&(fe("cNote").textContent=n)},t=setTimeout(()=>e("Loading this car"),150);try{await Ra(i),clearTimeout(t),_i===i&&Qe==="garage"&&gr(),as()}catch{clearTimeout(t),e("This car did not load. Check your connection and choose it again.")}}var bs={friend:()=>{ti="",un("lobby")},host:()=>{ti="Opening a race\u2026",Li={track:Se.track,tier:0},tf("",ad()),qi()},start:Nm,again:Nm,lobby:t0,leave:nd,copy:async()=>{let i=Qh(me.code)||me.code,e=!1;try{await navigator.clipboard.writeText(i),e=!0}catch{let t=document.createElement("textarea");t.value=i,document.body.append(t),t.select();try{e=document.execCommand("copy")}catch{}t.remove()}ti=e?"Copied. Send it to your friend, then wait here.":"Could not copy. Read the code to your friend.",qi()},race:ou,retry:ou,garage:()=>{Ui(),_i=Se.car,Cs=0,as(),un("garage")},home:async()=>{Ui(),await Ra().catch(()=>{}),as(),un("home")},quit:async()=>{if(Z!=null&&Z.duel)return nd();Ui(),as(),un("home")},pause:()=>{Qe==="race"&&!mi&&(un("paused"),(!Z.duel||Z.alone)&&Sa(!0))},resume:()=>{Sa(!1),(!Z.duel||Z.alone)&&(Ri=performance.now()),un("race")},settings:$m,closeset:()=>{fe("settings").hidden=!0},next:()=>{let i=Hm();i&&Yn(e=>{[e.track,e.tier]=i}),ou()},use:()=>{Yn(i=>{i.car=_i}),Xt.buy(),gr(),sd(600)},buy:()=>{let i=$t.find(t=>t.id===_i);Yn(t=>{if(!t.own.includes(i.id)){if(t.coins<i.price)return!1;t.coins-=i.price,t.own.push(i.id),t.car=i.id}})?Xt.buy():Xt.no(),gr(),sd(600)}};vm(()=>Am("Progress is not being saved: this browser blocks storage or it is full."));Om(()=>{Qe==="home"?hu():Qe==="garage"&&gr()});document.addEventListener("click",async i=>{let e=i.target.closest("button");if(!e||e.disabled||Qt||cs||g0(i))return;Zm=[i.clientX,i.clientY],Yf();let t=e.dataset;if(Xt.click(),t.a)Qe==="paused"&&t.a!=="settings"&&t.a!=="closeset"&&Sa(!1),bs[t.a]();else if(t.track)Yn(n=>{n.track=+t.track}),hu(),await Ga(Se.track);else if(t.ltrack||t.ltier)me.host&&(t.ltrack?Li.track=+t.ltrack:Li.tier=+t.ltier,Tn({k:"pick",...Li}),qi());else if(t.tier)Yn(n=>{n.tier=+t.tier}),hu();else if(t.car)Gm(t.car);else if(t.paint)Yn(n=>{n.paint[_i]=+t.paint}),Gm(_i);else if(t.up){let n=$t.find(r=>r.id===_i);Yn(r=>{let o=tu(n.id),a=Uf(n,o[t.up]);if(o[t.up]>2||r.coins<a)return!1;r.coins-=a,o[t.up]++})?(Xt.buy(),gr()):(Xt.no(),e.animate([{translate:"-4px"},{translate:"4px"},{translate:0}],120))}else t.set&&(Yn(n=>{n[t.set]=t.set==="quality"?t.v:t.v==="true",t.set==="quality"&&(n.auto="")}),Jl({sound:Se.sound,music:Se.music}),t.set==="quality"&&(os=qm(),Mt=rd[os],hr=1,dr(),Z?(vn.shadowMap.enabled=!!Mt.shadows,Kt.sun.castShadow=!!Mt.shadows):await Ga(Se.track,!0)),$m())});fe("lForm").addEventListener("submit",i=>{i.preventDefault(),Qt||Im(fe("lCode").value)});fe("friendBtn").hidden=!Zh();addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"){i.code==="Escape"&&i.target.blur();return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&Qe==="race"&&i.preventDefault(),cn[i.code]=!0,!(i.repeat||Qt||cs)&&(i.code==="KeyP"||i.code==="Escape"?fe("settings").hidden?Qe==="race"?bs.pause():Qe==="paused"?bs.resume():Qe==="garage"?bs.home():Qe==="lobby"&&nd():bs.closeset():i.code==="KeyR"&&(Qe==="race"||Qe==="result")&&performance.now()>=yu?ou():i.code==="KeyC"&&Qe==="race"?ba=(ba+1)%3:i.code==="KeyM"&&(Yn(e=>{e.sound=!e.sound}),Jl({sound:Se.sound})))});addEventListener("keyup",i=>cn[i.code]=!1);var e_=()=>{for(let i in cn)cn[i]=!1;for(let i in Zn)Zn[i]=!1;document.querySelectorAll("#touch .on").forEach(i=>i.classList.remove("on")),Qe==="race"&&(!(Z!=null&&Z.duel)||Z.alone)&&bs.pause()};addEventListener("blur",e_);document.addEventListener("visibilitychange",()=>document.hidden&&e_());var t_=()=>document.body.classList.add("hasTouch");Na&&t_();addEventListener("touchstart",()=>{document.body.classList.contains("hasTouch")||(t_(),Qe==="race"&&(fe("touch").hidden=!1))},{passive:!0});for(let i of document.querySelectorAll("#touch [data-k]")){let e=t=>n=>{n.preventDefault(),Zn[i.dataset.k]=t,i.classList.toggle("on",t)};i.addEventListener("pointerdown",t=>{e(!0)(t);try{i.setPointerCapture(t.pointerId)}catch{}});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,e(!1))}fe("garage").addEventListener("pointerdown",i=>{i.target===fe("garage")&&(fo=i.clientX)});addEventListener("pointermove",i=>{fo!==null&&(Cs-=(i.clientX-fo)*.008,fo=i.clientX)});addEventListener("pointerup",()=>fo=null);addEventListener("contextmenu",i=>i.preventDefault());JS().catch(i=>{console.error(i),Aa("The game could not load. Check your connection and try again."),addEventListener("online",()=>location.reload(),{once:!0})});})();
