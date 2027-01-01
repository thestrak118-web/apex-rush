// Particles, skid marks, weather and the final picture (bloom, speed blur, vignette).
import * as THREE from 'three';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
export function makeParticles(n=420){
  const g=new THREE.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*4),siz=new Float32Array(n),L=[];let cur=0;
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('col',new THREE.BufferAttribute(col,4));g.setAttribute('siz',new THREE.BufferAttribute(siz,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:700}},vertexShader:'attribute vec4 col;attribute float siz;varying vec4 c;varying float k;uniform float h;void main(){c=col;k=siz;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(abs(siz)*h/-p.z,h*.5);gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=k>.18?smoothstep(1.,.1,r):smoothstep(1.,.5,r);if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb,a*c.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const p=new THREE.Points(g,m);p.frustumCulled=false;p.renderOrder=5;for(let i=0;i<n;i++)L.push({t:0});
  p.userData={mat:m,
   smoke(x,y,z,vx,vz,light,s=1,a=.16){const q=L[cur];cur=(cur+1)%n;Object.assign(q,{t:1,life:.9+Math.random()*.6,x,y,z,vx:vx+(Math.random()-.5)*1.6,vy:.7+Math.random()*.8,vz:vz+(Math.random()-.5)*1.6,s:.5*s,g:2.9*s,a,c:light,f:0})},
   spark(x,y,z,vx,vy,vz){const q=L[cur];cur=(cur+1)%n;Object.assign(q,{t:1,life:.35+Math.random()*.4,x,y,z,vx,vy,vz,s:.07,g:-.06,a:1,c:-1,f:14})},
   step(dt){for(let i=0;i<n;i++){const q=L[i];if(q.t<=0){siz[i]=0;col[i*4+3]=0;continue}q.t-=dt/q.life;q.vy-=q.f*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const e=Math.max(q.t,0);pos[i*3]=q.x;pos[i*3+1]=q.y;pos[i*3+2]=q.z;siz[i]=Math.max(.02,q.s+q.g*(1-e));if(q.c<0){col[i*4]=6;col[i*4+1]=2.6*e+.6;col[i*4+2]=.7*e}else col[i*4]=col[i*4+1]=col[i*4+2]=q.c;col[i*4+3]=q.a*(q.c<0?1:e)}
     g.attributes.position.needsUpdate=g.attributes.col.needsUpdate=g.attributes.siz.needsUpdate=true}};return p;
}
export function makeSkids(n=360){
  const pos=new Float32Array(n*12),al=new Float32Array(n*4),idx=[];for(let i=0;i<n;i++){const a=i*4;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('al',new THREE.BufferAttribute(al,1));g.setIndex(idx);
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,vertexShader:'attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}'});
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;let cur=0;const last=[null,null];
  o.userData.add=(w,l,r,k)=>{const q=last[w];last[w]=k>0?[l,r,k]:null;if(!q||k<=0)return;const i=cur;cur=(cur+1)%n;pos.set([q[0].x,q[0].y,q[0].z,q[1].x,q[1].y,q[1].z,l.x,l.y,l.z,r.x,r.y,r.z],i*12);al.set([q[2],q[2],k,k],i*4);g.attributes.position.needsUpdate=g.attributes.al.needsUpdate=true};
  o.userData.clear=()=>{al.fill(0);g.attributes.al.needsUpdate=true;last[0]=last[1]=null};return o;
}
/** rain or snow in a box that travels with the camera */
export function makeWeather(kind,n){
  const g=new THREE.BufferGeometry(),p=[],r=[],rain=kind==='rain';for(let i=0;i<n;i++){const x=Math.random()*40,y=Math.random()*22,z=Math.random()*40;if(rain){p.push(x,y,z,x,y,z);r.push(0,1)}else{p.push(x,y,z);r.push(Math.random())}}
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('e',new THREE.Float32BufferAttribute(r,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},cam:{value:new THREE.Vector3()},vel:{value:new THREE.Vector3()},h:{value:700}},vertexShader:`attribute float e;uniform float t,h;uniform vec3 cam,vel;varying float a;void main(){vec3 fall=vec3(${rain?'1.5,-24.,.5':'.8*sin(t*.7+e*30.),-2.6,.6*cos(t*.5+e*20.)'});vec3 q=position+fall*${rain?'t':'vec3(1.,t,1.)'};vec3 o=cam-vec3(20.,9.,20.);q=mod(q-o,vec3(40.,22.,40.))+o;${rain?'q+=e*(fall-vel)*.022;':''}vec4 v=viewMatrix*vec4(q,1.);a=clamp(1.-length(v.xyz)/22.,0.,1.)*smoothstep(.6,2.5,-v.z);${rain?'':'gl_PointSize=clamp(h*.055/-v.z,1.,9.);'}gl_Position=projectionMatrix*v;}`,
   fragmentShader:`varying float a;void main(){${rain?'gl_FragColor=vec4(.62,.72,.82,a*.34);':'float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,1.,1.,a*smoothstep(1.,.3,r)*.95);'}}`});
  const o=rain?new THREE.LineSegments(g,m):new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=6;return o;
}
export function makePost(renderer){
  const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}),bloom=new UnrealBloomPass(new THREE.Vector2(4,4),.5,.5,1),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{f:{value:rt.texture},blur:{value:0},vig:{value:.24},hit:{value:0},warp:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D f;uniform float blur,vig,hit,warp;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec2 v=u-vec2(.5,.56);float e=smoothstep(.13,.58,length(v*vec2(1.25,1.)));vec3 s=vec3(0.);float j=h(gl_FragCoord.xy);if(blur*e<.0006)s=texture2D(f,u).rgb;else{for(int i=0;i<10;i++)s+=texture2D(f,u-v*e*blur*(float(i)+j)/10.).rgb;s*=.1;}
   float d=length((u-.5)*vec2(1.1,1.));s*=1.-vig*smoothstep(.35,.85,d);s=mix(s,vec3(.9,.12,.06),hit*smoothstep(.34,.8,d)*.5);s+=vec3(.02,.09,.16)*warp*smoothstep(.4,.9,d);gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;
  return{u:m.uniforms,bloom,msaa(n){if(rt.samples!==n){rt.samples=n;rt.dispose()}},size(w,h){rt.setSize(w,h);bloom.setSize(w>>1,h>>1)},render(scene,camera,useBloom){renderer.setRenderTarget(rt);renderer.render(scene,camera);if(useBloom)bloom.render(renderer,null,rt,0,false);renderer.setRenderTarget(null);renderer.render(q,cam)}};
}
