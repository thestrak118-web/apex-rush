import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {CAR_FILES} from './files.js';
export const CARS=[
 {id:'apex',name:'Apex 01',note:'Balanced mid-engine coupe',price:0,top:78,acc:15,grip:25,nitro:3.2},
 {id:'pipkin',name:'Pipkin',note:'Small, light, sticks in every corner',price:2500,top:75,acc:16.5,grip:28.6,nitro:3},
 {id:'bulwark',name:'Bulwark',note:'Huge punch, needs a firm hand',price:6000,top:82,acc:19,grip:24,nitro:3},
 {id:'tideline',name:'Tideline GT',note:'Built for long fast bends',price:14000,top:87,acc:17,grip:26.5,nitro:3.8},
 {id:'nyx',name:'Nyx 9',note:'The fastest thing on the mountain',price:30000,top:94,acc:20.5,grip:29,nitro:4.3}];
export const PAINTS=[['Azure',0x0766d8],['Signal red',0xd01a12],['Chevron yellow',0xf2a900],['Pearl',0xe9e6dd],['Graphite',0x23272e],['Pine',0x0d5a3c],['Violet',0x5a1fc0],['Copper',0xb2501c]];
export const UPG=[['engine','Engine'],['tyres','Tyres'],['nitro','Nitro']];
export const upCost=(car,l)=>Math.round((500+car.price*.07)*(l+1)/50)*50;
export const specOf=(car,u={})=>({top:car.top*(1+.02*(u.engine||0)),acc:car.acc*(1+.055*(u.engine||0)),grip:car.grip*(1+.04*(u.tyres||0)),nitro:car.nitro*(1+.13*(u.nitro||0))});
const loader=new GLTFLoader(),cache={};
// Some servers unpack .gz files on the way, so look at the first bytes before unpacking.
async function glb(url){const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);let b=await r.arrayBuffer();const h=new Uint8Array(b,0,2);if(h[0]===0x1f&&h[1]===0x8b)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return(await loader.parseAsync(b,'')).scene}
export function loadCar(id,lod){const k=id+(lod?'-lo':'');return cache[k]||(cache[k]=glb(CAR_FILES[id][lod?'lo':'hi']))}
const shTex={};const shadowTex=id=>shTex[id]||(shTex[id]=Object.assign(new THREE.TextureLoader().load(CAR_FILES[id].sh),{colorSpace:THREE.SRGBColorSpace}));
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
  const meta=CAR_FILES[id].meta,src=await loadCar(id,detail<2),g=new THREE.Group(),body=src.clone(true),mats=materials(color),wheels=[];
  body.traverse(o=>{if(/^wheel_/.test(o.name)){o.rotation.order='YXZ';o.userData.front=o.name[6]==='f';o.userData.r=o.userData.front?meta.wheelRadiusF:meta.wheelRadiusR;wheels.push(o)}
    if(o.isMesh){const n=o.name.replace(/_(fl|fr|rl|rr)(_\d+)?$/,'').replace(/_\d+$/,'');o.material=mats[n]||mats.plastic;o.castShadow=!!shadows}});
  const tilt=new THREE.Group();tilt.add(body);g.add(tilt);
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(...meta.shadow),new THREE.MeshBasicMaterial({map:shadowTex(id),transparent:true,blending:THREE.MultiplyBlending,premultipliedAlpha:true,toneMapped:false,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-6}));sh.rotation.x=-Math.PI/2;sh.position.y=.035;sh.renderOrder=2;g.add(sh);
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
