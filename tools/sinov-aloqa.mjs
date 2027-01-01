// two computers in one process: each runs its own race, reports travel with a delay. Checks that both see the same race.
import {TRACKS,makeTrack,clamp} from '../src/track.js'; import {makeCar,makeRace,DT,FIELD,DUEL} from '../src/sim.js';
const drv=(p,T,f)=>{const v=Math.max(p.v,12),aim=clamp(T.k(p.s+45)*620,-5,5),need=T.k(p.s+v*.12)*v,st=(.4*need+((aim-p.a)*1.2-p.psi*v)*2.2/v)/Math.min(1.25,.34+19/v);let m=200;for(let d=0;d<p.v*2;d+=12)m=Math.min(m,Math.sqrt(p.spec.grip*f/(Math.abs(T.k(p.s+d))+1e-5)+50*d));return{steer:clamp(st,-1,1),gas:1,brake:p.v>m?1:0,nitro:p.nitro>.5||p.boost&&p.nitro>.05}};
for(const[lag,jit]of[[20,10],[90,40],[200,90]])for(const ti of[0,3]){const T=makeTrack(TRACKS[ti]),tier=0,mk=()=>makeCar({...DUEL[tier]}),seed=77;
  const R=['host','guest'].map(d=>makeRace(T,mk(),[mk(),...[0,1,2,3].map(()=>makeCar({...FIELD[tier]}))],{skill:FIELD[tier].skill,seed,duel:d})),wire=[[],[]],hist=[[],[]];let e=[],ea=[],jump=0,now=0,last=[0,0],prev=0,due=[0,0];
  for(let q=0;q<120*200&&!(R[0].player.fin&&R[1].player.fin&&q>0&&now>(R[0].player.fin+R[1].player.fin)*500+3000+3200);q++){now=q*DT*1000;
    for(const s of[0,1]){const r=R[s];while(wire[s].length&&wire[s][0][0]<=now){const m=wire[s].shift()[1];r.report(r.cars[1],m.t,m.c[0]);for(let i=1;i<m.c.length;i++)r.report(r.cars[i+1],m.t,m.c[i])}
      r.step(drv(r.player,T,s?1.12:1.2));r.events.length=0;hist[s].push(r.player.prog,r.player.a);
      if(q%6===0){due[1-s]=Math.max(due[1-s],now+lag+Math.random()*jit);wire[1-s].push([due[1-s],{t:r.t,c:(s?[r.player]:[r.player,...r.cars.slice(2)]).map(r.pack)}])}}
    if(R[0].t>1&&!R[1].player.fin){const f=R[0].cars[1],g=R[1].player;e.push(Math.abs(f.prog-g.prog));ea.push(Math.abs(f.a-g.a));jump=Math.max(jump,Math.abs(f.prog-prev-g.v*DT));prev=f.prog}else prev=R[0].cars[1].prog}
  const P=(x,p)=>x.sort((a,b)=>a-b)[Math.floor(x.length*p)].toFixed(2),o=R.map((r,s)=>r.order.map(c=>{const i=r.cars.indexOf(c);return i<2?(i===s?'H':'G'):i-1}).join(''));
  console.log(`${T.id} delay ${lag}+${jit} ms: error along p50 ${P(e,.5)} p95 ${P(e,.95)} max ${P(e,.9999)} m, across p95 ${P(ea,.95)} m, biggest jump ${jump.toFixed(2)} m | host sees ${o[0]} guest sees ${o[1]} | times ${R.map(r=>r.player.fin.toFixed(2)+'/'+r.cars[1].fin.toFixed(2)).join('  ')}`)}
