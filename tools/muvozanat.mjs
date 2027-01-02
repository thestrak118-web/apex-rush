// race balance with players of different skill, all with a reaction delay: node tools/muvozanat.mjs [key=value ...] changes TUNE
import {TRACKS,makeTrack,clamp} from '../src/track.js'; import {makeCar,makeRace,FIELD,TUNE} from '../src/sim.js'; import fs from 'node:fs';
for(const a of process.argv.slice(2)){const[k,v]=a.split('=');if(/^r[012]$/.test(k))FIELD[k[1]].skill=+v;else TUNE[k]=+v}
const src=fs.readFileSync(new URL('../src/data.js',import.meta.url),'utf8'),CARS=eval(src.match(/export const CARS=(\[[\s\S]*?\]);/)[1]);
const up=(c,l)=>({top:c.top*(1+.02*l),acc:c.acc*(1+.055*l),grip:c.grip*(1+.04*l),nitro:c.nitro*(1+.13*l)});
// Steering is wanted as an amount and given as key taps (80 ms steps), like a person on a keyboard.
const tap=(p,want)=>{p.tk=(p.tk||0)+1;if(p.tk%10===1){p.er=clamp((p.er||0)+want,-1.2,1.2);p.key=Math.abs(p.er)>.5?Math.sign(p.er):0;p.er-=p.key}return p.key||0};
const want=(p,T,aim,kp)=>{const v=Math.max(p.v,12),need=T.k(p.s+v*.12)*v,pw=Math.min(1.25,.34+19/Math.max(v,10));return clamp(((1-TUNE.easy)*need+((aim-p.a)*kp-p.psi*v)*2.2/v)/pw,-1.3,1.3)};
const fast=(p,T,f,sec)=>{let m=200;for(let d=0;d<p.v*sec;d+=12)m=Math.min(m,Math.sqrt(p.spec.grip*f/(Math.abs(T.k(p.s+d))+1e-5)+50*d));return p.v>m};
const BOTS={ // what the player does, seen [delay] seconds late
  none:{delay:0,f:()=>({steer:0,gas:1})},noneNitro:{delay:0,f:()=>({steer:0,gas:1,nitro:1})},
  kid:{delay:.25,f:(p,T)=>({steer:p.a>3?-1:p.a<-3?1:0,gas:1,nitro:p.nitro>.9||p.boost})},
  casual:{delay:.18,f:(p,T)=>{const b=fast(p,T,1.45,.9);return{steer:tap(p,want(p,T,0,1)),gas:1,brake:b?1:0,nitro:!b&&(p.nitro>.8||p.boost&&p.nitro>.1)}}},
  good:{delay:.1,f:(p,T)=>{const b=fast(p,T,1.28,2),need=Math.abs(T.k(p.s+10))*p.v*p.v;return{steer:tap(p,want(p,T,clamp(T.k(p.s+45)*620,-5,5),1.3)),gas:1,brake:b?1:0,drift:need>p.spec.grip*1.02,nitro:!b&&need<p.spec.grip*.7&&(p.nitro>.4||p.boost&&p.nitro>.05)}}}};
const CASES=[[0,'apex',0,['none','noneNitro','kid','casual','good']],[1,'apex',1,['none','kid','casual','good']],[1,'bulwark',1,['casual','good']],[2,'tideline',1,['none','casual','good']],[2,'nyx',2,['casual','good']]];
for(const[tier,car,l,bots]of CASES){console.log(`${['Rookie','Pro','Legend'][tier]}, ${car} +${l}`);for(const b of bots){let row=[],sum=0,n=0;for(const d of TRACKS){const T=makeTrack(d);let pl=[],tm=0,rails=0;for(const seed of[3,11,29]){const c=CARS.find(c=>c.id===car),p=makeCar(up(c,l)),r=makeRace(T,p,[0,1,2,3,4].map(()=>makeCar({...FIELD[tier]})),{skill:FIELD[tier].skill,seed}),B=BOTS[b],q=[];
  for(let i=0;i<120*260&&!p.fin;i++){q.push(B.f(p,T));r.step(q.length>B.delay*120?q.shift():{steer:0,gas:1});for(const e of r.events)if(e.type==='rail')rails++;r.events.length=0}
  pl.push(p.rank);tm+=p.fin/3;sum+=p.rank;n++}row.push(`${d.id} ${pl.join('')} ${tm.toFixed(0)}s r${(rails/3).toFixed(0)}`)}console.log('  ',b.padEnd(9),'avg',(sum/n).toFixed(1),'|',row.join(' | '))}}
{const T=makeTrack(TRACKS[0]),p=makeCar({top:78,acc:15,grip:25,nitro:3.2}),r=makeRace(T,p,[]);r.t=0;p.v=70;let o=[];for(let q=0;q<480;q++){r.step({steer:1,gas:1});if(q%60===59)o.push((p.v*3.6).toFixed(0))}console.log('into the rail for 4 s, km/h each .5 s:',o.join(' '))}
