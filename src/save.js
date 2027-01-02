// The saved game. Every field is checked when it is read, because one wrong value used to stop the game at each visit.
import {TRACKS} from './track.js';import {CARS,PAINTS,UPG} from './data.js';
const KEY='apexRush2',SPARE=KEY+'-spare',VERSION=1,LEVELS=['low','medium','high'];
const def=()=>({v:VERSION,coins:0,car:'apex',own:['apex'],paint:{},up:{},stars:{},best:{},track:0,tier:0,sound:true,music:true,quality:'auto',auto:'',seen:false});
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},int=(v,a,b,d)=>Number.isFinite(v)?Math.min(b,Math.max(a,Math.floor(v))):d;
const car=id=>CARS.some(c=>c.id===id),event=k=>TRACKS.some(t=>[0,1,2].some(i=>k===t.id+i));
/** keeps the entries whose name and value make sense */
const pick=(o,name,value)=>Object.fromEntries(Object.entries(obj(o)).filter(([k])=>name(k)).map(([k,v])=>[k,value(v)]).filter(e=>e[1]!==undefined));
/** any value at all goes in, a playable game comes out: what is right stays, what is wrong becomes the starting value */
export function clean(raw){const r=obj(raw),d=def(),flag=k=>typeof r[k]==='boolean'?r[k]:d[k];
  const own=[...new Set(['apex',...(Array.isArray(r.own)?r.own:[]).filter(car)])];
  return{v:VERSION,coins:int(r.coins,0,99999999,0),own,car:own.includes(r.car)?r.car:'apex',
    paint:pick(r.paint,car,v=>Number.isInteger(v)&&PAINTS[v]?v:undefined),up:pick(r.up,car,v=>Object.fromEntries(UPG.map(([k])=>[k,int(obj(v)[k],0,3,0)]))),
    stars:pick(r.stars,event,v=>int(v,0,3,undefined)),best:pick(r.best,event,v=>Number.isFinite(v)&&v>1&&v<36e2?v:undefined),
    track:TRACKS[r.track]&&Number.isInteger(r.track)?r.track:0,tier:[0,1,2].includes(r.tier)?r.tier:0,sound:flag('sound'),music:flag('music'),seen:flag('seen'),
    quality:['auto',...LEVELS].includes(r.quality)?r.quality:'auto',auto:LEVELS.includes(r.auto)?r.auto:''}}
const read=()=>{try{return localStorage.getItem(KEY)}catch{return null}},parse=t=>{try{return JSON.parse(t)}catch{return null}};
export const save=(()=>{const t=read(),r=parse(t),s=clean(r);
  // Something had to be thrown away: keep the original text, so nothing a player earned is ever gone for good.
  if(t&&(!r||Object.keys(s).some(k=>k!=='v'&&r[k]!==undefined&&JSON.stringify(r[k])!==JSON.stringify(s[k]))))try{localStorage.setItem(SPARE,t)}catch{}
  return s})();
const EARNED=['coins','own','paint','up','stars','best'];let broken=false,tell=()=>{};
/** called once when the browser does not let us save */
export const onBroken=f=>{tell=f};
/** take over what another tab has earned or bought; after a failed write our own copy is the newer one */
export function pull(){if(broken)return;const r=parse(read());if(r){const s=clean(r);for(const k of EARNED)save[k]=s[k]}}
/** every change goes through here: newest state, then the change, then back to the browser. The change may return false to cancel. */
export function change(f){pull();if(f(save)===false)return false;try{localStorage.setItem(KEY,JSON.stringify(save));broken=false}catch{if(!broken){broken=true;tell()}}return true}
export const onOtherTab=f=>addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){pull();f()}});
export const stars=()=>Object.values(save.stars).reduce((a,b)=>a+b,0);
export const ups=id=>save.up[id]||(save.up[id]={engine:0,tyres:0,nitro:0});
