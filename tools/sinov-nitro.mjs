// nitro must burn in whole pushes: with the key held down on an empty tank it used to light for 10 ms some twenty times a second
import {TRACKS,makeTrack,clamp} from '../src/track.js';import {makeCar,makeRace,FIELD} from '../src/sim.js';import {CARS,specOf} from '../src/data.js';
let bad=0;const ok=(n,c,x='')=>{if(!c){bad++;console.log('XATO',n,x)}};
const steer=(p,T)=>{const v=Math.max(p.v,12),aim=clamp(T.k(p.s+45)*620,-5,5),need=T.k(p.s+v*.12)*v;return clamp((.4*need+((aim-p.a)*1.2-p.psi*v)*2.2/v)/Math.min(1.25,.34+19/v),-1,1)};
const mk=(T,u)=>makeRace(T,makeCar(specOf(CARS[u?4:0],u?{engine:3,tyres:3,nitro:3}:{})),[0,1,2,3,4].map(()=>makeCar({...FIELD[0]})),{skill:.9,seed:3});
for(const d of TRACKS)for(const u of[0,1]){const T=makeTrack(d),r=mk(T,u),p=r.player,runs=[];let n=0;
  while(!p.fin&&r.t<200){r.step({steer:steer(p,T),gas:1,brake:0,nitro:1});r.events.length=0;if(p.boost)n++;else if(n){runs.push(n/120);n=0}}
  ok(`${d.id} bosib turilgan: har yonish kamida 1 s`,runs.length>1&&Math.min(...runs)>1,runs.map(x=>x.toFixed(2)).join());ok(`${d.id} bosib turilgan: yonishlar siyrak`,runs.length<r.t/8,runs.length);if(!u)console.log(d.id,'bosib turilganda yonishlar (s):',runs.map(x=>x.toFixed(1)).join(' '))}
// a new press always answers, however little there is, and a full tank burns as long as before
{const T=makeTrack(TRACKS[0]),r=mk(T),p=r.player,go=(s,nitro)=>{let b=0;for(let i=0;i<s*120;i++){r.step({steer:steer(p,T),gas:1,brake:0,nitro});r.events.length=0;if(p.boost)b++}return b/120};go(6,0);p.nitro=1;let full=0;while(go(1/120,1))full+=1/120;ok('toʻla nitro avvalgidek yonadi',full>p.spec.nitro-.05&&full<p.spec.nitro+.6,full);ok('tugagach jim',go(3,1)===0);go(.1,0);p.nitro=.05;ok('oz nitroda ham yangi bosish javob beradi',go(.1,1)>.05);p.nitro=.5;go(.2,0);ok('yarim nitro bosilganda darrov yonadi',go(.1,1)>.09)}
console.log(bad?bad+' ta xato':'nitro: hammasi joyida');process.exit(bad?1:0);
