// headless checks: track geometry, rail behaviour, race balance
import {TRACKS,makeTrack,clamp} from '../src/track.js'; import {makeCar,makeRace,DT} from '../src/sim.js';
const base={top:78,acc:15,grip:25,nitro:3.4},riv=k=>({top:76+k,acc:14.5,grip:25,nitro:3});
for(const d of TRACKS){const T=makeTrack(d);let R=1e9,self=1e9;for(let i=0;i<T.N;i++)R=Math.min(R,1/Math.abs(T.K[i]));
  for(let i=0;i<T.N;i+=6)for(let j=i+80;j<T.N;j+=6){if(T.closed&&T.N-(j-i)<80)continue;self=Math.min(self,Math.hypot(T.X[i]-T.X[j],T.Z[i]-T.Z[j]))}
  let sl=Math.max(...T.G.map(Math.abs));
  const res=[];for(const bot of['good','lazy','nobrake'])for(const sk of[.86,.94,1.02]){const p=makeCar(base),r=makeRace(T,p,[0,1,2,3,4].map(i=>makeCar(riv(i))),{skill:sk});let rails=0,mn=1e9;
    for(let q=0;q<DT**-1*240&&!p.fin;q++){const k=T.k(p.s+25),need=Math.abs(T.k(p.s+45))*p.v*p.v,aim=bot==='good'?clamp(k*700,-5,5):0;
      const st=clamp((aim-p.a)*.28-p.psi*3.2+T.k(p.s+4)*60,-1,1);r.step({steer:bot==='lazy'?(p.a>4?-1:p.a<-4?1:0):Math.abs(st)>.22?Math.sign(st):0,gas:1,brake:bot==='nobrake'?0:need>base.grip*1.15?1:0,drift:bot==='good'&&need>base.grip*.95,nitro:p.nitro>.5||p.boost&&p.nitro>.05});
      for(const e of r.events)if(e.type==='rail')rails++;r.events.length=0;if(r.t>6)mn=Math.min(mn,p.v)}
    res.push(`${bot}@${sk}: P${p.rank} ${p.fin.toFixed(1)}s rails${rails} min${(mn*3.6).toFixed(0)}`)}
  console.log(d.id,'len',T.len.toFixed(0),'minR',R.toFixed(0),'selfDist',self.toFixed(0),'maxSlope',sl.toFixed(3));console.log('   '+res.join('\n   '))}
// hold full steer into the rail at top speed
{const T=makeTrack(TRACKS[0]),p=makeCar(base),r=makeRace(T,p,[]);r.t=0;p.v=70;let o=[];for(let q=0;q<480;q++){r.step({steer:1,gas:1});if(q%60===59)o.push((p.v*3.6).toFixed(0))}console.log('steer into rail for 4 s, km/h each .5 s:',o.join(' '))}
