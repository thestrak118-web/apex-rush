// every race ends: 30 to 48 s after the others are home, or after the longest time, also with a friend; and nothing changes for somebody who drives
import {TRACKS,makeTrack} from '../src/track.js';import {makeCar,makeRace,DT,FIELD,DUEL,graceOf,SLOW} from '../src/sim.js';
let bad=0;const ok=(n,c,x='')=>{if(!c){bad++;console.log('XATO',n,x)}};const IDLE={steer:0,gas:0,brake:0},GO={steer:0,gas:1,brake:0};
const mk=(T,duel='',seed=4)=>makeRace(T,makeCar({...DUEL[0]}),[0,1,2,3,4].map(()=>makeCar({...FIELD[0]})),{skill:FIELD[0].skill,seed,duel});
const run=(r,inp,end)=>{const E=[];while(r.t<end&&!E.some(e=>e.type==='dnf'||e.type==='finish')){r.step(typeof inp==='function'?inp(r):inp);E.push(...r.events.splice(0))}return E.at(-1)?.type};
for(const d of TRACKS){const T=makeTrack(d),GRACE=graceOf(T),cap=T.total/SLOW+GRACE;
  {const r=mk(T),e=run(r,IDLE,900),last=Math.max(...r.cars.slice(1).map(c=>c.fin));ok(d.id+' harakatsiz: tugaydi',e==='dnf'&&r.player.dnf&&!r.player.fin,e);ok(d.id+' harakatsiz: oxirgi raqibdan keyin vaqtida',Math.abs(r.t-last-GRACE)<.02,`${r.t} ${last}`);ok(d.id+' harakatsiz: oxirgi oʻrin',r.player.rank===6);
    r.player.v=40;const E=[];for(let i=0;i<120*8;i++){r.step(GO);E.push(...r.events.splice(0))}ok(d.id+' keyin mashina toʻxtaydi, marra berilmaydi',r.player.v<.1&&!r.player.fin&&!E.some(e=>e.type==='dnf'||e.type==='finish'),r.player.v);console.log(d.id,'harakatsiz oʻyinchida tugadi:',(last+GRACE).toFixed(1),'s')}
  {const r=mk(T),e=run(r,GO,900);ok(d.id+' gaz bosgan oʻyinchi marraga yetadi',e==='finish',e)}
  // stop in the middle with rivals stuck behind: the longest time ends it
  {const r=mk(T),e=run(r,q=>q.player.prog<T.total*.4?GO:{steer:0,gas:0,brake:1},900);ok(d.id+' yoʻlda toʻxtagan: tugaydi',e==='dnf'&&r.t<=cap+.02,`${e} ${r.t}`)}
  // with a friend: both idle, each on its own computer
  {const r=mk(T,'host'),e=run(r,IDLE,900);ok(d.id+' doʻst bilan, ikkalasi ham turibdi: tugaydi',e==='dnf'&&Math.abs(r.t-cap)<.02,`${e} ${r.t}`)}
  {const r=mk(T,'host');r.cars[1].fin=50;const e=run(r,IDLE,900),last=Math.max(...r.cars.slice(1).map(c=>c.fin));ok(d.id+' doʻst kelgan: vaqtida tugaydi',e==='dnf'&&Math.abs(r.t-last-GRACE)<.02,`${r.t} ${last}`)}
  {const r=mk(T,'host');r.cars[1].dnf=true;const e=run(r,IDLE,900);ok(d.id+' doʻst yetib kelmadi: bu tomonda ham tugaydi',e==='dnf'&&r.t<cap,r.t)}
}
console.log(bad?bad+' ta xato':'tugash: hammasi joyida');process.exit(bad?1:0);
