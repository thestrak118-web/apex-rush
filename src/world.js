// Builds everything around the road from a track: sky, terrain, road, rails, props.
import * as THREE from 'three';
import {HALF,clamp,lerp,smooth,rng} from './track.js';
import {ENVS} from './env.js';
const C=h=>new THREE.Color(h), V3=THREE.Vector3;
// One bad pixel (NaN) would be smeared over the whole picture by the bloom, so no material may ever output one.
THREE.ShaderChunk.opaque_fragment+='\nif(!(gl_FragColor.r<1e4&&gl_FragColor.g<1e4&&gl_FragColor.b<1e4))gl_FragColor.rgb=vec3(0.);\n';
// ---------- noise ----------
const P=new Uint8Array(512);{const r=rng(77),a=[...Array(256).keys()];for(let i=255;i;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,z){const X=Math.floor(x),Z=Math.floor(z);x-=X;z-=Z;x=x*x*(3-2*x);z=z*z*(3-2*z);const h=(i,j)=>P[P[(X+i)&255]+((Z+j)&255)]/255;return lerp(lerp(h(0,0),h(1,0),x),lerp(h(0,1),h(1,1),x),z)}
const fbm=(x,z,o=4)=>{let s=0,a=.5,n=0;for(let i=0;i<o;i++){s+=a*noise(x,z);n+=a;x=x*2.03+17;z=z*2.03+9;a*=.5}return s/n};
let nTex;function noiseTex(){if(nTex)return nTex;const N=256,d=new Uint8Array(N*N*4),h=(i,j,p,s)=>P[P[(i%p+p)%p+s]+(j%p+p)%p]/255;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,a=.5,n=0;for(let p=8,k=0;p<=128;p*=2,k++){const u=x/N*p,v=y/N*p,i=Math.floor(u),j=Math.floor(v);let f=u-i,g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g);s+=a*lerp(lerp(h(i,j,p,k),h(i+1,j,p,k),f),lerp(h(i,j+1,p,k),h(i+1,j+1,p,k),f),g);n+=a;a*=.5}const o=(y*N+x)*4;d[o]=d[o+1]=d[o+2]=clamp((s/n-.5)*1.5+.5,0,1)*255;d[o+3]=255}
  nTex=new THREE.DataTexture(d,N,N);nTex.wrapS=nTex.wrapT=THREE.RepeatWrapping;nTex.magFilter=THREE.LinearFilter;nTex.minFilter=THREE.LinearMipmapLinearFilter;nTex.generateMipmaps=true;nTex.anisotropy=4;nTex.needsUpdate=true;return nTex}
// ---------- sky ----------
const NOISE_GLSL=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.07+vec2(13.1,7.7);a*=.5;}return s;}`;
function bakeSky(renderer,k){
  const rt=new THREE.WebGLRenderTarget(2048,1024,{type:THREE.HalfFloatType,magFilter:THREE.LinearFilter,minFilter:THREE.LinearFilter});rt.texture.mapping=THREE.EquirectangularReflectionMapping;rt.texture.wrapS=THREE.RepeatWrapping;
  const u=(v)=>({value:v}),sun=new V3(...k.sun).normalize();
  const m=new THREE.ShaderMaterial({depthTest:false,uniforms:{top:u(C(k.top)),mid:u(C(k.mid)),hor:u(C(k.hor)),low:u(C(k.low)),sun:u(sun),sc:u(C(k.sunCol)),ss:u(k.sunSize),cl:u(k.cloud),cc:u(C(k.cloudCol)),cd:u(C(k.cloudDark)),rh:u(k.ridge[0]),rc:u(C(k.ridge[1])),st:u(k.stars),sl:u(k.skyline||0)},
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform vec3 top,mid,hor,low,sun,sc,cc,cd,rc;uniform float ss,cl,rh,st,sl;${NOISE_GLSL}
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
  c=mix(c,low,smoothstep(.0,-.05,d.y));gl_FragColor=vec4(c,1.);}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),old=renderer.getRenderTarget();renderer.setRenderTarget(rt);renderer.render(q,cam);renderer.setRenderTarget(old);m.dispose();q.geometry.dispose();
  const pm=new THREE.PMREMGenerator(renderer),env=pm.fromEquirectangular(rt.texture);pm.dispose();
  return{rt,env,sun};
}
// ---------- materials ----------
function groundMaterial(tex,e,rockOnly){
  const m=new THREE.MeshStandardMaterial({roughness:e.wet?.72:.95,metalness:0,envMapIntensity:e.night?.5:.45});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:noiseTex()},tS:{value:tex.soil},tR:{value:tex.rock},cS:{value:C(e.soil[0])},cR:{value:C(e.rock[0])},sat:{value:new THREE.Vector2(e.soil[1],e.rock[1])},steep:{value:new THREE.Vector2(...(rockOnly?[-2,-1]:e.steep))},snow:{value:e.snow||0}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP,wN;').replace('#include <project_vertex>',`#include <project_vertex>
    vec4 w_=vec4(transformed,1.);vec3 n_=objectNormal;
    #ifdef USE_INSTANCING
    w_=instanceMatrix*w_;n_=mat3(instanceMatrix)*n_;
    #endif
    wP=(modelMatrix*w_).xyz;wN=mat3(modelMatrix)*n_+vec3(0.,1e-5,0.);`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    #define BUMP ${tex.bump?'1.':'0.'}
    varying vec3 wP,wN;uniform sampler2D tS,tR;uniform vec3 cS,cR;uniform vec2 sat,steep;uniform float snow;float gK;
    float hh(vec3 p,vec3 n,float k){vec3 a=abs(n);vec2 q=a.y>max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy;return k>.5?texture2D(tR,q*.055).g*3.2:texture2D(tS,q*.115).g*.8;}
    uniform sampler2D tN;vec3 tone(vec3 c,float s){return mix(vec3(dot(c,vec3(.3,.6,.1))),c,s);}`)
    .replace('#include <map_fragment>',`vec3 gn=wN*inversesqrt(max(dot(wN,wN),1e-12));float big=texture2D(tN,wP.xz*.0023).r,mid_=texture2D(tN,wP.zx*.017).r;
    float k=smoothstep(steep.x,steep.y,1.-gn.y+(big-.5)*.14+(mid_-.5)*.12);vec3 sc_=vec3(0.),rc_=vec3(0.);float gs=0.,gr=0.;vec2 dx1=dFdx(wP.xz),dy1=dFdy(wP.xz);
    if(k<.995){vec3 so=textureGrad(tS,wP.xz*.115,dx1*.115,dy1*.115).rgb*1.12;gs=so.g;sc_=tone(so,sat.x)*cS*(.62+.5*big+.5*mid_);if(snow>0.)sc_=mix(vec3(.80,.86,.95),vec3(1.),so.g)*cS*(.84+.14*mid_);}
    if(k>.005){vec3 dx=dFdx(wP),dy=dFdy(wP);float wx=smoothstep(.35,.65,abs(gn.x)/(abs(gn.x)+abs(gn.z)+1e-4));if(gn.y>.8)wx=step(.5,wx);vec3 ro=vec3(0.);const float q=.055;
      if(wx>.01)ro+=textureGrad(tR,wP.zy*q,dx.zy*q,dy.zy*q).rgb*wx;if(wx<.99)ro+=textureGrad(tR,wP.xy*q,dx.xy*q,dy.xy*q).rgb*(1.-wx);if(gn.y>.8)ro=textureGrad(tR,wP.xz*q,dx.xz*q,dy.xz*q).rgb;gr=ro.g;rc_=tone(ro,sat.y)*cR*(1.0+.75*mid_+.5*(big-.5));}
    diffuseColor.rgb=mix(sc_,rc_,k);gK=k;`)
    .replace('#include <normal_fragment_maps>',`float far=BUMP*clamp(1.-length(vViewPosition)/90.,0.,1.);if(far>0.){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float h0=hh(wP,wN,gK),bx=hh(wP+dFdx(wP),wN,gK)-h0,by=hh(wP+dFdy(wP),wN,gK)-h0;vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);    vec3 nn=abs(det)*normal-sign(det)*(bx*r1+by*r2)*.42*far;float l2=dot(nn,nn);if(l2>1e-24)normal=nn*inversesqrt(l2);}`)};
  m.customProgramCacheKey=()=>'ground'+!!tex.bump;return m;
}
function roadMaterial(tex,e){
  const m=new THREE.MeshStandardMaterial({map:tex.road,normalMap:tex.roadN,normalScale:new THREE.Vector2(.35,.35),roughness:e.road[1],color:e.road[0],envMapIntensity:e.wet?1.5:.8});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:noiseTex()},line:{value:C(e.line)},wet:{value:e.wet||0},kerb:{value:e.kerb||0},snow:{value:e.snow||0}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 rd;varying vec3 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rd;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 vR;uniform vec3 line;uniform float wet,kerb,snow;float pud,paint;uniform sampler2D tN;float fb(vec2 p){return texture2D(tN,p*.125).r;}
    float band(float x,float c,float w){float a=fwidth(x)+.0001;return smoothstep(w+a,w-a*.3,abs(x-c));}`)
    .replace('#include <map_fragment>',`#include <map_fragment>
    float la=vR.x,sd=vR.y,ab=abs(la);float wear=.55+.45*smoothstep(.05,.28,diffuseColor.g+.12*texture2D(tN,vR.xy*vec2(.12,.03)).r);
    float big=fb(vec2(la*.09,sd*.03));diffuseColor.rgb*=.78+.5*big;diffuseColor.rgb*=1.-.16*(band(ab,2.9,.55)+band(ab,6.2,.6));
    float a2=fwidth(sd)+.001;float dash=smoothstep(0.,a2,mod(sd,12.))*smoothstep(4.2+a2,4.2,mod(sd,12.));
    float edge=band(ab,9.15,.075),mid=band(ab,.16,.06),das=band(ab,4.7,.07)*dash;vec3 lc=mix(line,vec3(1.,.99,.93),step(.5,das+edge*0.));
    paint=clamp(edge+mid+das,0.,1.)*wear;diffuseColor.rgb=mix(diffuseColor.rgb,lc*.86,paint);
    if(kerb>0.){float kk=smoothstep(.0042,.006,abs(vR.z))*smoothstep(9.25,9.3,ab);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.72,.07,.04),vec3(.85),step(.5,fract(sd/3.))),kk);paint=max(paint,kk);}
    if(snow>0.){float sn=smoothstep(.42,.75,fb(vec2(la*.22,sd*.06))+smoothstep(6.,10.,ab)*.42);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.97),sn*.66);}
    pud=wet*smoothstep(.36,.62,fb(vec2(la*.16,sd*.05)+9.));`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.045,pud);roughnessFactor=mix(roughnessFactor,.5,paint*.6);')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,pud*.94));')};
  m.customProgramCacheKey=()=>'road';return m;
}
// ---------- small geometry kit ----------
function merge(list){ // [geometry, colour|null, matrix?] → one vertex-coloured geometry
  const pos=[],nor=[],col=[];const c=new THREE.Color();
  for(let[g,cc,m]of list){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);if(!g.attributes.normal)g.computeVertexNormals();pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array);
    if(g.attributes.color)col.push(...g.attributes.color.array);else{c.set(cc);for(let i=0;i<g.attributes.position.count;i++)col.push(c.r,c.g,c.b)}}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));o.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return o;
}
const at=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),typeof s==='number'?new V3(s,s,s):new V3(...s));
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d), cyl=(a,b,h,n=6,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o);
function pine(snow,seed){const r=rng(seed),L=[[cyl(.10,.2,2.4,5),0x4b3828,at(0,1.2,0)]],n=6,seg=12;
  for(let i=0;i<n;i++){const t=i/n,R=(1.75*(1-t)+.25)*(.9+r()*.2),y=1.1+t*6.2,h=2.0*(1-t*.45),pos=[],col=[];const tip=new V3(0,y+h,0),a0=r()*6;
    const rim=[...Array(seg)].map((_,k)=>{const a=a0+k/seg*6.2832,q=R*(k%2?.66:1)*(.86+r()*.28);return new V3(Math.cos(a)*q,y-(k%2?0:.32)+r()*.16,Math.sin(a)*q)});
    const d=C(snow?0x2f4a3c:0x1d3a20),l=C(snow?0xf2f7ff:0x4f7a35),m=C(snow?0xc4d4e2:0x35602a);
    for(let k=0;k<seg;k++){const p=rim[k],q=rim[(k+1)%seg];pos.push(tip.x,tip.y,tip.z,q.x,q.y,q.z,p.x,p.y,p.z);col.push(d.r,d.g,d.b,...(k%2?[l,m]:[m,l]).flatMap(c=>[c.r,c.g,c.b]))}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();L.push([g])}
  return merge(L)}
function blob(R,sq,seed,c1,c2){const g=new THREE.IcosahedronGeometry(R,2),p=g.attributes.position,col=[],a=C(c1),b=C(c2),v=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=.74+.52*noise(v.x*1.5/R+seed*7.1+v.y/R,v.z*1.5/R+seed*3.3);v.multiplyScalar(n);v.y*=sq;p.setXYZ(i,v.x,v.y,v.z);const t=clamp(.5+v.y/R*.5+(n-1)*.8,0,1);col.push(lerp(a.r,b.r,t),lerp(a.g,b.g,t),lerp(a.b,b.b,t))}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
function crown(r0,parts,n,size,c1,c2){const pos=[],nor=[],uv=[],col=[],a=C(c1),b=C(c2),X=new V3(),Y=new V3(),N=new V3(),P0=new V3(),UP=new V3(0,1,0);for(const[cx,cy,cz,R]of parts)for(let i=0;i<n;i++){const u=r0()*2-1,t=r0()*6.283,k=Math.sqrt(1-u*u),q=.72+r0()*.3;N.set(k*Math.cos(t),u,k*Math.sin(t));P0.set(cx,cy,cz).addScaledVector(N,R*q);X.crossVectors(UP,N).normalize().applyAxisAngle(N,r0()*6.3);Y.crossVectors(N,X);N.y+=.35;N.normalize();const s=size*(.75+r0()*.5),sh=clamp(.5+(P0.y-cy)/R*.45+(r0()-.5)*.3,0,1);
  for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){pos.push(P0.x+(X.x*x+Y.x*y)*s,P0.y+(X.y*x+Y.y*y)*s,P0.z+(X.z*x+Y.z*y)*s);nor.push(N.x,N.y,N.z);uv.push(x/2+.5,y/2+.5);col.push(lerp(a.r,b.r,sh),lerp(a.g,b.g,sh),lerp(a.b,b.b,sh))}}
  const g=new THREE.BufferGeometry();for(const[k,v,z]of[['position',pos,3],['normal',nor,3],['uv',uv,2],['color',col,3]])g.setAttribute(k,new THREE.Float32BufferAttribute(v,z));return g}
const leafTex=()=>canvasTex(128,128,g=>{const r=rng(8);for(let i=0;i<120;i++){const a=r()*6.3,d=Math.sqrt(r())*50,l=150+r()*105|0;g.save();g.translate(64+Math.cos(a)*d,64+Math.sin(a)*d);g.rotate(r()*6.3);g.fillStyle=`rgb(${l},${l},${l*.92|0})`;g.beginPath();g.ellipse(0,0,8.5,3.6,0,0,7);g.fill();g.restore()}});
const leaf=s=>merge([[cyl(.12,.27,4.2,6),0x54402c,at(0,2.1,0)],[cyl(.05,.1,2,4),0x54402c,at(.6,3.3,.2,.2,0,-.7)],[cyl(.05,.1,2,4),0x54402c,at(-.6,3.4,-.2,-.2,0,.7)]]);
function palm(seed){const r=rng(seed),L=[];let x=0,y=0;for(let i=0;i<7;i++){const nx=x+.05+i*.035;L.push([cyl(.15-i*.01,.19-i*.011,1.15,6),i%2?0x80654a:0x6d543c,at((x+nx)/2,y+.52,0,0,0,-Math.atan2(nx-x,1.05))]);x=nx;y+=1.05}
  for(let k=0;k<11;k++){const a=k/11*6.283+r()*.3,len=2.9+r()*.7,lift=.5+r()*.5,pos=[],col=[],N=6,c1=C(0x2f4d1e),c2=C(0x8aa247);let pr=null;for(let i=0;i<=N;i++){const t=i/N,rr=len*t,h=lift*rr*.75-rr*rr*.31,w=.42*Math.sin(Math.min(1,t*1.25+.12)*3.0)*(1-t*.55)+.02;const cx=Math.cos(a),sz=Math.sin(a),q=[new V3(x+cx*rr-sz*w,y+h-.16*w*2,sz*rr+cx*w),new V3(x+cx*rr,y+h+.1,sz*rr),new V3(x+cx*rr+sz*w,y+h-.16*w*2,sz*rr-cx*w)];
      if(pr)for(const[A,B]of[[0,1],[1,2]]){for(const v of[pr[A],pr[B],q[B],pr[A],q[B],q[A]])pos.push(v.x,v.y,v.z);for(let z=0;z<6;z++){const c=c1.clone().lerp(c2,t*.8+(B-1)*.15);col.push(c.r,c.g,c.b)}}pr=q}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();L.push([g])}
  return merge(L)}
const cactus=()=>merge([[new THREE.CapsuleGeometry(.24,2.6,3,9),0x5f7d43,at(0,1.5,0)],[new THREE.CapsuleGeometry(.15,.8,3,8),0x587540,at(.62,1.95,0)],[new THREE.CapsuleGeometry(.14,.35,3,8),0x587540,at(.4,1.5,0,0,0,1.5)],[new THREE.CapsuleGeometry(.14,.6,3,8),0x668349,at(-.55,1.6,.1)],[new THREE.CapsuleGeometry(.13,.28,3,8),0x587540,at(-.33,1.28,.05,0,0,1.5)]]);
function tuft(c1,c2){const r=rng(5),pos=[],col=[],a=C(c1),b=C(c2);for(let i=0;i<9;i++){const t=r()*6.3,d=r()*.22,x=Math.cos(t)*d,z=Math.sin(t)*d,w=.045,h=.35+r()*.4,l=.25*r(),u=r()*6.3;pos.push(x-w*Math.cos(u),0,z-w*Math.sin(u),x+w*Math.cos(u),0,z+w*Math.sin(u),x+Math.cos(t)*l,h,z+Math.sin(t)*l);col.push(a.r,a.g,a.b,a.r,a.g,a.b,b.r,b.g,b.b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(pos.map((_,i)=>i%3===1?1:0),3));return g}
export function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const glowTex=()=>canvasTex(64,64,(g)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,'#ffffff88');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,64,64)});
const sign=(txt,bg,fg,w=512,h=128,font='900 italic 84px Display,sans-serif')=>canvasTex(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4,w-40)});

export function buildWorld(renderer,T,tex,q){
  const e=ENVS[T.def.env],root=new THREE.Group(),R=rng(T.id.length*977+T.N),trash=[];
  const sky=bakeSky(renderer,e.sky);
  const use=m=>(trash.push(m),m);
  const ground=use(groundMaterial(tex,e)),rockM=use(groundMaterial(tex,e,true)),roadM=use(roadMaterial(tex,e)),vcol=use(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,side:THREE.DoubleSide,envMapIntensity:.5})),steel=use(new THREE.MeshStandardMaterial({color:0xb9bec2,metalness:.65,roughness:.42,envMapIntensity:1.1,side:THREE.DoubleSide})),
    plain=use(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.1}));
  // ---------- relief ----------
  const SEA=0,bs=[];for(let i=0;i<T.N;i+=14)bs.push([T.X[i],T.Z[i],T.Y[i]]);
  const base=(x,z)=>{let s=0,w=0;for(const[a,b,y]of bs){const d=(a-x)**2+(b-z)**2+300,q=1/(d*d);s+=y*q;w+=q}return s/w};
  /** ground height at a world point whose nearest road sample is n */
  function height(x,z,n){
    const i=n.i,d=n.d,side=n.a>0?1:-1,ry=T.Y[i]-clamp(n.a,-11,11)*T.B[i];if(d<10.6)return ry-.3;
    if(e.flat)return ry-.04;
    const g=smooth(10.6,13,d);let ev=(noise(x*.0105+37,z*.0105+5)-.5)*2.4+e.bias;const far=smooth(34,120,d),by=far>0?lerp(ry,base(x,z),far):ry;
    if(e.sea){if(side>0){const k=smooth(15,62,d);return lerp(ry,-9+noise(x*.05,z*.05)*3,k)-.3+g*.3+noise(x*.11,z*.11)*2.2*smooth(15,24,d)*(1-k)}ev=Math.max(ev,.3)}
    const rid=Math.abs(noise(x*.021+4,z*.021)-.5)*2,nn=fbm(x*.017,z*.017,4);
    const up=Math.max(0,ev),dn=Math.max(0,-ev-.1);
    let h=up*e.wall*smooth(12.2,12.2+e.wallW,d)*(.45+.8*nn+.35*rid)+up*e.wall*.9*smooth(12.2+e.wallW*.8,90,d)*nn;
    const rough=up*smooth(13,17,d);h+=rough*((noise(x*.13+7,z*.13)-.5)*6+(noise(x*.33,z*.33)-.5)*2.4);
    if(e.strata){const q=h/e.strata,fl=Math.floor(q),fr=q-fl;h=lerp(h,(fl+smooth(.55,.95,fr))*e.strata,.72*Math.min(1,rough*1.6))}
    h-=dn*e.drop*smooth(14,64,d)*(.7+.5*nn);h+=e.hills*(fbm(x*.0048+9,z*.0048,5)-.36)*smooth(20,170,d)*1.5;
    h+=(noise(x*.16,z*.16)-.5)*1.1*smooth(12,20,d)*(e.snow?.5:1);
    h=lerp(ry-.3,by+h-.05,g);return e.sea?lerp(h,-9,smooth(120,230,d)):h;
  }
  // ---------- terrain grid ----------
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<T.N;i++){x0=Math.min(x0,T.X[i]);x1=Math.max(x1,T.X[i]);z0=Math.min(z0,T.Z[i]);z1=Math.max(z1,T.Z[i])}
  const RG=e.flat?190:290,cs=e.flat?18:11,nx=Math.ceil((x1-x0+2*RG)/cs)+1,nz=Math.ceil((z1-z0+2*RG)/cs)+1,ox=x0-RG,oz=z0-RG;
  const best=new Float32Array(nx*nz).fill(1e9),bi=new Int32Array(nx*nz).fill(-1),rr=Math.ceil(RG/cs);
  for(let i=0;i<T.N;i+=4){const cx=Math.round((T.X[i]-ox)/cs),cz=Math.round((T.Z[i]-oz)/cs);for(let a=Math.max(0,cz-rr);a<=Math.min(nz-1,cz+rr);a++){const dz=(oz+a*cs-T.Z[i])**2;for(let b=Math.max(0,cx-rr),o=a*nx+b;b<=Math.min(nx-1,cx+rr);b++,o++){const dx=ox+b*cs-T.X[i],v=dx*dx+dz;if(v<best[o]){best[o]=v;bi[o]=i}}}}
  const hy=new Float32Array(nx*nz),nn={};
  for(let a=0;a<nz;a++)for(let b=0;b<nx;b++){const o=a*nx+b;let i=bi[o];if(i<0||best[o]>RG*RG){bi[o]=-1;continue}const x=ox+b*cs,z=oz+a*cs;
    let bb=best[o];for(let j=-3;j<=3;j++){const k=T.closed?(i+j+T.N)%T.N:clamp(i+j,0,T.N-1),v=(T.X[k]-x)**2+(T.Z[k]-z)**2;if(v<bb){bb=v;bi[o]=k}}i=bi[o];
    nn.i=i;nn.d=Math.sqrt(bb);nn.a=(x-T.X[i])*Math.cos(T.H[i])-(z-T.Z[i])*Math.sin(T.H[i]);hy[o]=height(x,z,nn)-(nn.d<16?3.2:lerp(2.6,0,smooth(22,34,nn.d)))}
  const nrm=(b,a)=>{const g=(bb,aa)=>{bb=clamp(bb,0,nx-1);aa=clamp(aa,0,nz-1);return bi[aa*nx+bb]<0?hy[a*nx+b]:hy[aa*nx+bb]};const v=new V3(g(b-1,a)-g(b+1,a),2*cs,g(b,a-1)-g(b,a+1));return v.normalize()};
  /** height of the drawn terrain grid, for things standing away from the road */
  const gridY=(x,z)=>{const u=(x-ox)/cs,v=(z-oz)/cs,b=Math.floor(u),a=Math.floor(v);if(a<0||b<0||a>nz-2||b>nx-2)return null;const o=a*nx+b;if(bi[o]<0||bi[o+1]<0||bi[o+nx]<0||bi[o+nx+1]<0)return null;const f=u-b,g=v-a;return f+g<1?hy[o]+(hy[o+1]-hy[o])*f+(hy[o+nx]-hy[o])*g:hy[o+nx+1]+(hy[o+nx]-hy[o+nx+1])*(1-f)+(hy[o+1]-hy[o+nx+1])*(1-g)};
  const TC=24;for(let a=0;a<nz-1;a+=TC)for(let b=0;b<nx-1;b+=TC){const pos=[],no=[],idx=[],w=Math.min(TC,nx-1-b),h=Math.min(TC,nz-1-a);
    for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const o=(a+j)*nx+b+i;pos.push(ox+(b+i)*cs,hy[o],oz+(a+j)*cs);const v=bi[o]<0?{x:0,y:1,z:0}:nrm(b+i,a+j);no.push(v.x,v.y,v.z);if(i<w&&j<h&&bi[o]>=0&&bi[o+1]>=0&&bi[o+nx]>=0&&bi[o+nx+1]>=0){const p=j*(w+1)+i;idx.push(p,p+w+1,p+1,p+1,p+w+1,p+w+2)}}
    if(!idx.length)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setIndex(idx);const m=new THREE.Mesh(g,ground);m.receiveShadow=true;root.add(m)}
  if(e.sea){const n=canvasTex(256,256,(g,w,h)=>{const d=g.createImageData(w,h),H=(x,y)=>{let s=0;for(let k=1;k<7;k++)s+=Math.sin((x*[1,2,3,-2,5,-4][k-1]+y*[2,-1,3,4,-3,5][k-1])/w*6.2832+k*1.9)/k**.7;return s};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=H(x-1,y)-H(x+1,y),b=H(x,y-1)-H(x,y+1),o=(y*w+x)*4;d.data[o]=128+a*190;d.data[o+1]=128+b*190;d.data[o+2]=235;d.data[o+3]=255}g.putImageData(d,0,0)},true);n.colorSpace=THREE.NoColorSpace;n.repeat.set(330,330);
    const w=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),use(new THREE.MeshStandardMaterial({color:0x0d6a86,roughness:.16,metalness:0,normalMap:n,normalScale:new THREE.Vector2(.32,.32),envMapIntensity:1.1})));w.rotation.x=-Math.PI/2;w.position.set((x0+x1)/2,SEA,(z0+z1)/2);root.add(w);root.userData.water=n}
  // ---------- ribbons along the road ----------
  const CH=60,chunks=[],cols=[];
  function ribbon(grp,i0,i1,lat,mat,y,attr){const pos=[],no=[],uv=[],rd=[],idx=[],W=lat.length,o={};
    for(let i=i0;i<=i1;i++){const j=T.closed?i%T.N:Math.min(i,T.N-1);for(let k=0;k<W;k++){T.point(j*T.ds+1e-4,lat[k],o);const yy=y?y(o,lat[k],j,k):o.y;pos.push(o.x,yy,o.z);uv.push((lat[k]+10)/7.3,i*T.ds/7.3);rd.push(lat[k],i*T.ds,T.K[j]);if(i>i0&&k){const a=(i-i0)*W+k;idx.push(a-W-1,a-W,a,a-W-1,a,a-1)}}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));if(attr)g.setAttribute('rd',new THREE.Float32BufferAttribute(rd,3));g.setIndex(idx);g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;grp.add(m);return m}
  const beam=[[0,.40],[.07,.46],[.07,.53],[0,.59],[0,.63],[.07,.69],[.07,.76],[0,.82]],wall=[[0,0],[-.34,.02],[-.26,.3],[-.1,.86],[.1,.86],[.16,0]];
  function strip(grp,i0,i1,side,base,prof,mat){const pos=[],idx=[],col=[],W=prof.length,o={};for(let i=i0;i<=i1;i++){const j=T.closed?i%T.N:Math.min(i,T.N-1),s=j*T.ds+1e-4;for(let k=0;k<W;k++){T.point(s,side*(base-prof[k][0]*(prof===wall?-1:1)),o);pos.push(o.x,o.y+prof[k][1],o.z);if(prof===wall){const r=(Math.floor(i/3)%2);col.push(...(k>1&&k<5&&r?[.62,.05,.05]:k>1&&k<5?[.78,.78,.8]:[.3,.3,.33]))}if(i>i0&&k){const a=(i-i0)*W+k;side>0?idx.push(a-W-1,a-W,a,a-W-1,a,a-1):idx.push(a-W-1,a,a-W,a-W-1,a-1,a)}}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));if(col.length)g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=!!q.shadows;m.receiveShadow=true;grp.add(m)}
  const leafM=use(new THREE.MeshStandardMaterial({map:use(leafTex()),alphaTest:.42,vertexColors:true,side:THREE.DoubleSide,roughness:.85,envMapIntensity:.5}));
  // ---------- prop kit ----------
  const kit={post:[merge([[box(.1,.86,.14),0x8b9094,at(0,.34,0)],[box(.07,.16,.05),0xfff3d0,at(0,.9,0)],[box(.075,.07,.055),0xff8a1f,at(0,.9,0)]]),plain]},pr=e.props,S3=n=>[0,1,2].map(n);
  if(pr.pine)S3(i=>kit['pine'+i]=[pine(0,i+3),vcol]);if(pr.pineS)S3(i=>kit['pineS'+i]=[pine(1,i+3),vcol]);if(pr.leaf)S3(i=>{const r=rng(i+40);kit['leaf'+i]=[leaf(),vcol];kit['leafC'+i]=[crown(r,[[0,5,0,1.75],[1.25+r()*.4,4,.5,1.25],[-1.2,4.2,-.6,1.2],[.2,3.9,-1.2,1.1]],30,.62,0x1d3512,[0x86a83a,0x77a03c,0x9aa83c][i]),leafM]});if(pr.palm)S3(i=>kit['palm'+i]=[palm(i+2),vcol]);
  if(pr.cactus)S3(i=>kit['cactus'+i]=[cactus(),vcol]);if(pr.rock)S3(i=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,v=new V3();for(let j=0;j<p.count;j++){v.fromBufferAttribute(p,j);v.multiplyScalar(.55+.95*noise(v.x*1.7+i*9.3+v.y*1.3,v.z*1.7+i*4.1));p.setXYZ(j,v.x*1.15,v.y*.85,v.z)}g.computeVertexNormals();kit['rock'+i]=[g,rockM]});
  if(pr.bush)S3(i=>kit['bush'+i]=[crown(rng(i+9),[[0,.3,0,.5],[.45,.22,.2,.36]],15,.26,e.sea?0x2c3a18:0x5e4c2a,e.sea?0x8a9a50:0xc2a768),leafM]);if(pr.tuft)S3(i=>kit['tuft'+i]=[tuft(e.sea?0x6e6238:0x3f5a22,e.sea?0xd2b873:0x9fb54a),vcol]);
  const lampHot=use(new THREE.MeshBasicMaterial({color:e.night?C(0xffd9a0).multiplyScalar(5):0xf5f2e8}));
  if(pr.lamp){kit.lamp=[merge([[cyl(.07,.12,7.6,6),0x4a5058,at(0,3.8,0)],[box(2.5,.09,.12),0x4a5058,at(-1.2,7.55,0,0,0,-.05)],[box(.8,.12,.3),0x3a3f46,at(-2.4,7.6,0)]]),plain];kit.lampH=[box(.7,.05,.24).translate(-2.4,7.51,0),lampHot]}
  const pool=use(new THREE.MeshBasicMaterial({map:use(canvasTex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,63);for(let i=0;i<=10;i++)r.addColorStop(i/10,`rgba(255,255,255,${(Math.cos(i/10*Math.PI)*.5+.5)**1.6})`);g.fillStyle=r;g.fillRect(0,0,128,128)})),color:C(0xffcf9a).multiplyScalar(e.flat?.26:.3),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));
  if(pr.lamp&&e.night)kit.pool=[new THREE.PlaneGeometry(19,20).rotateX(-Math.PI/2),pool];
  const chev=[1,-1].map(sg=>use(new THREE.MeshStandardMaterial({map:use(canvasTex(128,128,g=>{g.fillStyle='#f5b700';g.fillRect(0,0,128,128);g.translate(64,64);g.scale(sg,1);g.lineWidth=28;g.strokeStyle='#15181b';g.beginPath();g.moveTo(-32,-70);g.lineTo(28,0);g.lineTo(-32,70);g.stroke()})),roughness:.5,emissive:0xffffff,emissiveIntensity:e.night?.5:.08})));chev.forEach(m=>{m.emissiveMap=m.map});
  kit.chevR=[box(1.3,1.3,.06).translate(0,1.65,0),chev[0]];kit.chevL=[box(1.3,1.3,.06).translate(0,1.65,0),chev[1]];
  const winTex=e.flat&&[0,1,2].map(v=>use(canvasTex(128,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const r=rng(v+4);for(let y=0;y<16;y++)for(let x=0;x<8;x++)if(r()<.42){g.fillStyle=[['#ffd59a','#ffc06a','#fff1d6'],['#9fd4ff','#d6ecff','#6fb7ff'],['#ffd0f0','#ffb36b','#a5e7ff']][v][Math.floor(r()*3)];g.globalAlpha=.35+r()*.65;g.fillRect(x*16+3,y*16+4,10,8);g.globalAlpha=1}},true)));
  const bMat=winTex&&winTex.map(t=>use(new THREE.MeshStandardMaterial({color:0x1a2030,roughness:.35,metalness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:1.5})));
  const neonC=[0xff2d78,0x19d3ff,0xffb020,0x8a5bff,0x2dffb0],neonM=e.flat&&neonC.map(c=>use(new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(3.2)})));
  const boxC=e.flat&&[0xa5382c,0x2d5f8f,0x3c7a50,0xb98a2d,0x6c7178].map(c=>use(new THREE.MeshStandardMaterial({color:c,roughness:.7})));
  const ads=['APEX RUSH','PIPKIN MOTORS','NITRO HOUR','TIDELINE GT','RIDGE RADIO'].map((t,i)=>use(new THREE.MeshStandardMaterial({map:use(sign(t,['#d8321c','#f5b700','#15181b','#0f5a46','#fffdf2'][i],['#fffdf2','#15181b','#f5b700','#fffdf2','#15181b'][i])),roughness:.6,emissive:0xffffff,emissiveIntensity:e.night?.75:0})));ads.forEach(m=>m.emissiveMap=m.map);
  const glow=[],M4=new THREE.Matrix4(),dens=q.props;
  const segs=Math.ceil((T.N-(T.closed?0:1))/CH);
  for(let c=0;c<segs;c++){
    const grp=new THREE.Group(),far=new THREE.Group(),i0=c*CH,i1=Math.min(i0+CH,T.closed?T.N:T.N-1),inst={},o={};grp.add(far);root.add(grp);{const m=T.at((i0+CH/2)*T.ds);chunks.push([far,m.x,m.z])}
    const put=(k,x,y,z,ry,s=1,rx=0,rz=0)=>(inst[k]||(inst[k]=[])).push(at(x,y,z,rx,ry,rz,s).clone());
    ribbon(grp,i0,i1,[-10.02,-9.3,-5,0,5,9.3,10.02],roadM,null,1);
    for(const sd of[-1,1]){const L=[9.98,11,12.3,13.4,14.6,16,17.6,19.5,22,25,28.5,33].map(v=>v*sd);if(sd<0)L.reverse();
      ribbon(grp,i0,i1,L,ground,(p,a,j,k)=>{const d=Math.abs(a);if(d<11.5)return T.Y[j]-a*T.B[j]-(d<10?.02:.03);const n=T.near(p.x,p.z,1);if(!n)return p.y-4;if(n.d<d-4)return height(p.x,p.z,n)-3;return height(p.x,p.z,{i:j,d,a})-(d>30?1.6:0)});
      if(e.concrete)strip(grp,i0,i1,sd,9.95,wall,plain);else strip(grp,i0,i1,sd,9.86,beam,steel)}
    for(let i=i0;i<i1;i++){const s=i*T.ds;
      if(!e.concrete&&i%2===0)for(const sd of[-1,1]){T.point(s,sd*9.98,o);put('post',o.x,o.y,o.z,o.h)}
      const k=T.K[i%T.N];if(i%9===0&&Math.abs(k)>.0052){const out=-Math.sign(k);T.point(s,out*11.3,o);put(k>0?'chevR':'chevL',o.x,o.y-.1,o.z,o.h)}
      if(pr.lamp&&i%Math.round(17/pr.lamp)===0){const sd=(i/Math.round(17/pr.lamp))%2?1:-1;T.point(s,sd*11.2,o);const ry=o.h+(sd<0?Math.PI:0);put('lamp',o.x,o.y-.1,o.z,ry);put('lampH',o.x,o.y-.1,o.z,ry);if(e.night){T.point(s,sd*8.4,o);glow.push(o.x,o.y+7.4,o.z);T.point(s,sd*6,o);put('pool',o.x,o.y+.05,o.z,o.h,1,0,0)}}}
    // scattered nature
    for(const[k,n]of Object.entries(pr)){if(['lamp','building','box'].includes(k))continue;const near=k==='tuft'||k==='bush';
      for(let w=0;w<n*2*dens;w++){const s=(i0+R()*(i1-i0))*T.ds,sd=R()<.5?-1:1,a=sd*(near?11.6+R()*R()*26:14+R()**1.5*(k==='rock'?60:110));T.point(s,a,o);const m=T.near(o.x,o.z,3);if(!m||m.d<(near?11.4:13.5))continue;let y=height(o.x,o.z,m);if(m.d>33){y=gridY(o.x,o.z);if(y===null)continue}const y2=height(o.x+1.2,o.z,m),y3=height(o.x,o.z+1.2,m);const sl=Math.hypot(y2-y,y3-y)/1.2;if(sl>(k==='rock'?.55:k.startsWith('pine')?1.1:.75)||e.sea&&y<2)continue;
        const sc=near?.7+R()*.9:k==='rock'?.5+R()*R()*3.4:k==='palm'?.8+R()*.5:.75+R()*.75;const kk=Math.floor(R()*3),ry=R()*6.3,yy=y-(k==='rock'?(.3+sl*.7)*sc:.12);put(k+kk,o.x,yy,o.z,ry,sc);if(k==='leaf')put('leafC'+kk,o.x,yy,o.z,ry,sc)}}
    if(pr.building)for(const sd of[-1,1])for(let i=i0;i<i1;i+=10+Math.floor(R()*5)){const a=sd*(25+R()*9),w=13+R()*9,h=16+R()**2*72+(R()<.1?40:0),d=12+R()*10;T.point(i*T.ds,a+sd*w*.3,o);const m=T.near(o.x,o.z,3);if(!m||m.d<11.5+Math.hypot(w,d)/2)continue;
      if(R()<.22){const cc=boxC[Math.floor(R()*5)];for(let b=0;b<5;b++){const g=new THREE.Mesh(new THREE.BoxGeometry(6,2.5,2.4),boxC[Math.floor(R()*5)]);g.position.set(o.x+Math.cos(o.h)*0,o.y+1.25+2.5*(b%3),o.z+(b>2?2.6:0));g.rotation.y=o.h+1.57;grp.add(g)}continue}
      const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;for(let v=0;v<uv.count;v++){const f=Math.floor(v/4),W=f<2?d:w;f===2||f===3?uv.setXY(v,.01,.01):uv.setXY(v,uv.getX(v)*Math.round(W/3.2)/8,uv.getY(v)*Math.round(h/3.4)/16)}
      const b=new THREE.Mesh(g,bMat[Math.floor(R()*3)]);b.position.set(o.x,o.y+h/2-.2,o.z);b.rotation.y=o.h;grp.add(b);
      if(R()<.55){const nm=neonM[Math.floor(R()*5)],v=R()<.5,st=new THREE.Mesh(v?box(.35,h*.7,.35):box(.3,.45,d*.92),nm);st.position.set(-sd*(w/2+.1),v?0:h*(.05+R()*.35)-h*.15,v?d/2*(R()<.5?1:-1):0);b.add(st)}}
    if(c%3===1){const sd=R()<.5?-1:1,s=(i0+20)*T.ds;T.point(s,sd*15.5,o);const m=T.near(o.x,o.z,2);if(m&&m.d>14){const y=Math.max(height(o.x,o.z,m),o.y-1),b=new THREE.Mesh(box(9,2.6,.18),[steel,steel,steel,steel,ads[Math.floor(c/3)%5],ads[Math.floor(c/3+2)%5]]);b.position.set(o.x,y+3.6,o.z);b.rotation.y=o.h+sd*-.32;b.castShadow=!!q.shadows;grp.add(b);for(const dx of[-3.4,3.4]){const p=new THREE.Mesh(cyl(.085,.085,4.4),steel);p.position.set(dx,-3.4,0);b.add(p)}}}
    for(const[k,l]of Object.entries(inst)){const[g,m]=kit[k],im=new THREE.InstancedMesh(g,m,l.length);l.forEach((x,i)=>im.setMatrixAt(i,x));im.computeBoundingSphere();im.castShadow=!!q.shadows&&!/tuft|pool|lampH|post/.test(k);im.receiveShadow=!/pool|lampH/.test(k);if(k==='pool')im.renderOrder=1;(/post|lampH|pool|chev/.test(k)?grp:far).add(im)}
  }
  if(glow.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(glow,3));const p=new THREE.Points(g,use(new THREE.PointsMaterial({map:use(glowTex()),size:6.5,color:C(0xffc98c).multiplyScalar(.75),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false})));p.frustumCulled=false;root.add(p)}
  // ---------- gantries ----------
  function gantry(s,txt,bg,fg,check){const o=T.point(s,0),g=new THREE.Group();g.position.set(o.x,o.y,o.z);g.rotation.y=o.h;const t=use(canvasTex(1024,128,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);if(check)for(let x=0;x<w/32;x++)for(let y=0;y<4;y++){if(x>7&&x<24)continue;c.fillStyle=(x+y)%2?'#fffdf2':'#15181b';c.fillRect(x*32,y*32,32,32)}c.fillStyle=fg;c.font='900 italic 104px Display,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+6)})),
      m=use(new THREE.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e.night?.8:.05})),b=new THREE.Mesh(box(23,2.5,.5),[steel,steel,steel,steel,m,m]);b.position.y=6.9;g.add(b);for(const x of[-11.1,11.1])for(const z of[-.5,.5]){const p=new THREE.Mesh(box(.28,8.2,.28),steel);p.position.set(x,4.05,z);g.add(p)}g.traverse(x=>{x.castShadow=!!q.shadows});root.add(g);
    if(check){const ck=use(canvasTex(512,64,(c,w,h)=>{for(let x=0;x<32;x++)for(let y=0;y<4;y++){c.fillStyle=(x+y)%2?'#f4f2ea':'#17191b';c.fillRect(x*16,y*16,16,16)}})),l=ribbonLine(s,ck);root.add(l)}}
  function ribbonLine(s,map){const g=new THREE.PlaneGeometry(18.4,2.4).rotateX(-Math.PI/2),o=T.at(s),m=new THREE.Mesh(g,use(new THREE.MeshStandardMaterial({map,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2})));m.position.set(o.x,o.y+.02,o.z);m.rotation.set(Math.atan(o.g),o.h,-o.b,'YXZ');return m}
  if(T.closed)gantry(2,T.name||'APEX RUSH','#15181b','#f5b700',true);else{gantry(T.start+4,'START','#0f5a46','#fffdf2');gantry(T.start+T.total,'FINISH','#15181b','#fffdf2',true)}
  // ---------- light ----------
  const sun=new THREE.DirectionalLight(e.sun[0],e.sun[1]),hemi=new THREE.HemisphereLight(...e.hemi);root.add(sun,sun.target,hemi);
  if(q.shadows){sun.castShadow=true;sun.shadow.mapSize.set(q.shadows,q.shadows);const c=sun.shadow.camera;c.left=c.bottom=-58;c.right=c.top=58;c.near=10;c.far=420;sun.shadow.bias=-.0006;sun.shadow.normalBias=.12}
  const skyM=use(new THREE.MeshBasicMaterial({map:sky.rt.texture,side:THREE.BackSide,fog:false,depthWrite:false})),dome=new THREE.Mesh(new THREE.SphereGeometry(1000,48,32),skyM);
  skyM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 dr;').replace('#include <begin_vertex>','#include <begin_vertex>\ndr=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 dr;').replace('#include <map_fragment>','{vec3 d=normalize(dr);vec2 k=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);diffuseColor.rgb=textureGrad(map,k,vec2(0.),vec2(0.)).rgb;}')};
  dome.renderOrder=-10;dome.frustumCulled=false;root.add(dome);
  const dir=sky.sun.clone();if(dir.y<.22)dir.y=.26;dir.normalize();
  return{root,e,envMap:sky.env.texture,sun,hemi,height,dir,
    update(dt,cam,focus,t){for(const[g,x,z]of chunks)g.visible=(x-cam.position.x)**2+(z-cam.position.z)**2<q.far*q.far;dome.position.copy(cam.position);sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(dir,180);if(root.userData.water)root.userData.water.offset.set(t*.012,t*.007)},
    dispose(){root.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose()});for(const m of trash){m.map?.isCanvasTexture&&m.map.dispose();m.dispose()}sky.rt.dispose();sky.env.dispose();sun.shadow?.map?.dispose()}};
}
