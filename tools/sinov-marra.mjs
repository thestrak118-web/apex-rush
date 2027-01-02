// after the finish: all cars must come to rest in two rows, in the order of arrival, on the road, and both friends must see the same picture
import {TRACKS,makeTrack,clamp} from '../src/track.js'; import {makeCar,makeRace,DT,FIELD,DUEL,PARK,ROW} from '../src/sim.js';
let bad=0;const ok=(n,c,x='')=>{if(!c){bad++;console.log('XATO',n,x)}};
const drv=(p,T,f)=>{const v=Math.max(p.v,12),aim=clamp(T.k(p.s+45)*620,-5,5),need=T.k(p.s+v*.12)*v,st=(.4*need+((aim-p.a)*1.2-p.psi*v)*2.2/v)/Math.min(1.25,.34+19/v);let m=200;for(let d=0;d<p.v*2;d+=12)m=Math.min(m,Math.sqrt(p.spec.grip*f/(Math.abs(T.k(p.s+d))+1e-5)+50*d));return{steer:clamp(st,-1,1),gas:1,brake:p.v>m?1:0,nitro:p.nitro>.4&&p.v>40||p.boost&&p.nitro>.05}};
function look(n,r,T){const o=r.order,L=o.map(c=>c.prog-T.total);
  ok(n+' hamma keldi',o.every(c=>c.fin>0));ok(n+' toʻxtadi',o.every(c=>c.v<.05),o.map(c=>c.v.toFixed(1)).join());
  o.forEach((c,i)=>{ok(n+` ${i+1}-oʻrin joyida`,Math.abs(L[i]-(PARK-i*ROW))<2&&Math.abs(c.a-(i%2?3.4:-3.4))<.8,`${L[i].toFixed(1)} ${c.a.toFixed(1)}`)});
  if(!T.closed)ok(n+' yoʻl yetarli',T.len-T.start-o[0].prog>150);return o}
const clash=(r,S)=>{for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const a=r.cars[i],b=r.cars[j];if(a.fin&&b.fin&&Math.abs(a.prog-b.prog)<4&&Math.abs(a.a-b.a)<1.5)S.n++}};
for(const d of TRACKS){const T=makeTrack(d);
  for(const[f,tier,seed]of[[.5,0,5],[1.25,0,5],[.8,0,8],[1.25,2,5]]){const S={n:0},p=makeCar({...DUEL[tier]}),r=makeRace(T,p,[0,1,2,3,4].map(()=>makeCar({...FIELD[tier]})),{skill:FIELD[tier].skill,seed});let end=0;
    for(let q=0;q<120*260&&(!end||r.t<end+14);q++){r.step(drv(p,T,f));r.events.length=0;clash(r,S);if(!end&&r.cars.every(c=>c.fin))end=r.t}
    const o=look(`${d.id} f${f} ${tier}`,r,T);console.log(d.id,'P'+p.rank,'yoʻlda ustma-ust (qadam):',S.n,'| oxirgi',Math.round(T.len-T.start-o[0].prog),'m yoʻl bor')}
  // two computers with 120 ms delay
  {const mk=()=>makeCar({...DUEL[0]}),R=['host','guest'].map(x=>makeRace(T,mk(),[mk(),...[0,1,2,3].map(()=>makeCar({...FIELD[0]}))],{skill:FIELD[0].skill,seed:9,duel:x})),wire=[[],[]];let end=0;
    for(let q=0;q<120*260&&(!end||R[0].t<end+14);q++){const now=q*DT;for(const s of[0,1]){const r=R[s];while(wire[s].length&&wire[s][0][0]<=now){const m=wire[s].shift()[1];r.report(r.cars[1],m.t,m.c[0]);for(let i=1;i<m.c.length;i++)r.report(r.cars[i+1],m.t,m.c[i])}
        r.step(drv(r.player,T,s?1.195:1.2));r.events.length=0;if(q%6===0)wire[1-s].push([now+.12,{t:r.t,c:(s?[r.player]:[r.player,...r.cars.slice(2)]).map(r.pack)}])}
      if(!end&&R.every(r=>r.cars.every(c=>c.fin)))end=R[0].t}
    const o=R.map((r,s)=>look(`${d.id} ${s?'mehmon':'ega'}`,r,T).map(c=>{const i=r.cars.indexOf(c);return i<2?(i===s?'H':'G'):i-1}).join(''));ok(d.id+' ikkalasida bir xil tartib',o[0]===o[1],o.join(' '));
    R[0].cars.forEach((c,i)=>{const g=R[1].cars[i<2?1-i:i];ok(d.id+' ikkalasida bir xil joy',Math.hypot(c.prog-g.prog,c.a-g.a)<1.5,`${i} ${(c.prog-g.prog).toFixed(1)}`)})}
}
console.log(bad?bad+' ta xato':'marra: hammasi joyida');process.exit(bad?1:0);
