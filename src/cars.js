import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {CAR_FILES} from './files.js';
import {file,picture,soon} from './load.js';
export * from './data.js';
const loader=new GLTFLoader(),cache={},ready={},failed={},key=(id,lod)=>id+(lod?'-lo':'');
// Some servers unpack .gz files on the way, so look at the first bytes before unpacking.
const glb=url=>file(url,async b=>{const h=new Uint8Array(await b.slice(0,2).arrayBuffer());if(h[0]===0x1f&&h[1]===0x8b)b=await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).blob();return(await loader.parseAsync(await b.arrayBuffer(),'')).scene});
/** a failed download is forgotten, so the next call asks for the file again */
export function loadCar(id,lod){const k=key(id,lod);return cache[k]||(cache[k]=glb(CAR_FILES[id][lod?'lo':'hi']).then(s=>ready[k]=s,e=>{delete cache[k];failed[k]=performance.now();throw e}))}
/** this form did not arrive a moment ago: with a stand-in at hand nobody should wait for it again right away */
export const lately=(id,lod)=>performance.now()-(failed[key(id,lod)]??-1e9)<30e3;addEventListener('online',()=>{for(const k in failed)delete failed[k]});
/** which form of a car is here already: 2 = full, 1 = light, 0 = none; the wanted one counts first */
export const gotCar=(id,lod)=>ready[key(id,lod)]?lod?1:2:ready[key(id,!lod)]?lod?2:1:0;
/** the wanted form of a car, or the other one when that does not arrive */
export const anyCar=async(id,lod)=>lately(id,lod)&&gotCar(id,lod)||loadCar(id,lod).catch(e=>gotCar(id,lod)||loadCar(id,!lod).catch(()=>{throw e}));
const shTex={};const shadowTex=id=>shTex[id]||(shTex[id]=picture(CAR_FILES[id].sh).then(i=>{const t=new THREE.Texture(i);t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t},()=>{setTimeout(()=>delete shTex[id],30e3);return null}));
const S=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});P=o=>new THREE.MeshPhysicalMaterial({vertexColors:true,...o});let shared;
function materials(color){
  shared??={glass:new THREE.MeshPhysicalMaterial({color:0x0e1116,metalness:.35,roughness:.07,clearcoat:1,envMapIntensity:1.5,vertexColors:true}),plastic:P({color:0x111111,roughness:.66,specularIntensity:.25}),carbon:P({color:0x191a1c,roughness:.42,specularIntensity:.45}),tire:S({color:0x141414,roughness:.86}),
    rim:S({color:0xadaeae,roughness:.26,metalness:.85,envMapIntensity:1.6}),chrome:S({color:0xc5c5c5,roughness:.16,metalness:1,envMapIntensity:1.6}),brake:S({color:0x787878,roughness:.4,metalness:.8}),caliper:S({color:0xe67e22,roughness:.45}),accent:S({color:0xf1efe6,roughness:.3,metalness:.1}),
    lights_white:new THREE.MeshStandardMaterial({color:0xe8f4ff,emissive:0xcfe3ff,emissiveIntensity:1,roughness:.2})};
  return{...shared,body:new THREE.MeshPhysicalMaterial({color,metalness:.34,roughness:.27,clearcoat:.9,clearcoatRoughness:.07,envMapIntensity:1.15,vertexColors:true}),lights_red:new THREE.MeshStandardMaterial({color:0x8a0610,emissive:0xff0012,emissiveIntensity:.5,roughness:.2})};
}
const flameGeo=new THREE.ConeGeometry(.055,1,10,1,true).translate(0,.5,0).rotateX(Math.PI/2);
/** one drivable car; detail 2 = full model, 1 = light model */
export async function makeModel(id,color,detail,shadows){
  const meta=CAR_FILES[id].meta,[src,under]=await Promise.all([loadCar(id,detail<2),soon(shadowTex(id),3e3)]),g=new THREE.Group(),body=src.clone(true),mats=materials(color),wheels=[];
  body.traverse(o=>{if(/^wheel_/.test(o.name)){o.rotation.order='YXZ';o.userData.front=o.name[6]==='f';o.userData.r=o.userData.front?meta.wheelRadiusF:meta.wheelRadiusR;wheels.push(o)}
    if(o.isMesh){const n=o.name.replace(/_(fl|fr|rl|rr)(_\d+)?$/,'').replace(/_\d+$/,'');o.material=mats[n]||mats.plastic;o.castShadow=!!shadows}});
  const tilt=new THREE.Group();tilt.add(body);g.add(tilt);
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(...meta.shadow),new THREE.MeshBasicMaterial({map:under,transparent:true,blending:THREE.MultiplyBlending,premultipliedAlpha:true,toneMapped:false,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-6}));sh.rotation.x=-Math.PI/2;sh.position.y=.035;sh.renderOrder=2;if(under)g.add(sh);
  const fm=new THREE.MeshBasicMaterial({color:new THREE.Color(.35,1.5,4),blending:THREE.AdditiveBlending,transparent:true,opacity:.8,depthWrite:false,toneMapped:true}),flames=meta.exhausts.map(p=>{const f=new THREE.Mesh(flameGeo,fm);f.position.set(...p);f.visible=false;g.add(f);return f});
  g.rotation.order='YXZ';g.userData={id,meta,wheels,tilt,mats,flames,spin:0,sh};return g;
}
export function disposeModel(m){if(!m)return;m.userData.mats.body.dispose();m.userData.mats.lights_red.dispose();m.userData.sh.material.dispose();m.userData.flames[0]?.material.dispose();m.removeFromParent()}
/** place a model on the road from simulation values */
export function pose(m,T,prog,a,psi,slip,c,dt,o={}){
  const u=m.userData,f=T.point(T.start+prog,a,o);m.position.set(f.x,f.y+.01,f.z);m.rotation.set(Math.atan(f.g),f.h-psi-slip,-f.b);
  u.spin-=c.v*dt/.355;for(const w of u.wheels){w.rotation.x=u.spin%6.28318;w.rotation.y=w.userData.front?-c.st*.32+slip*.8:0}
  u.roll=(u.roll||0)+((c.st*-.02*Math.min(1,c.v/40)-slip*.05)-(u.roll||0))*Math.min(1,dt*8);u.dive=(u.dive||0)+((c.brake?-.022:c.boost?.016:c.thr?.007:0)*Math.min(1,c.v/12)-(u.dive||0))*Math.min(1,dt*6);
  u.tilt.rotation.z=-u.roll;u.tilt.rotation.x=u.dive;u.mats.lights_red.emissiveIntensity=c.brake?2.2:.55;
  for(const x of u.flames){x.visible=!!c.boost;if(c.boost)x.scale.set(1,1,.55+Math.random()*.55)}
  return f;
}
