// Race simulation in track coordinates: s = distance along the road, a = lateral offset (right +), psi = heading against the road.
import {RAIL,clamp,lerp,rng} from './track.js';
export const DT=1/120;
/** both friends get the same car strength, whatever they picked in the garage */
export const DUEL=[{top:78,acc:15,grip:25,nitro:3.2},{top:84,acc:19.8,grip:25.2,nitro:3.4},{top:95,acc:21.8,grip:30,nitro:4.8}];
const LEN=4.6,WID=2.02,STOP={steer:0,gas:0,brake:1},REFILL=.5;
/** after the finish the cars line up in two rows: the winner stops PARK metres behind the line, everybody else ROW metres further back */
export const PARK=300,ROW=12;
/** nobody drives alone for ever: some time after all the others are home the race ends, 30 s on a short road and up to 48 s on a long one. The same when it takes longer than at SLOW metres a second. */
export const graceOf=T=>Math.round(T.total/130),SLOW=20;
/** the five rivals for Rookie, Pro, Legend */
export const FIELD=[{top:76.5,acc:14.6,grip:24.6,nitro:3,skill:.84},{top:84,acc:17,grip:26.6,nitro:3.2,skill:.905},{top:93,acc:20,grip:29,nitro:3.6,skill:.915}];
/** feel of the guard rail and of the chasing field, tuned with tools/muvozanat.mjs */
export const TUNE={hit:.1,scrape:5,drag:.19,wait:.05,chase:.085,self:3.1,easy:.6,
  // Why braking pays: a car that enters a bend more than `slack` too fast loses grip (fade) and runs wide, and a hard blow into the rail costs real speed, up to `most` of it.
  // Only speed above `floor` m/s is taken that way, so a beginner who bounces along the rail still gets on. slide: extra grip with the drift button.
  fade:2,slack:.15,hard:1.5,soft:6,most:.5,floor:42,slide:1.36};
/** The clock of a race against a friend, in seconds since the start both agreed on. It always counts from that moment (go, in performance.now() time), so a page that stood still is back at the right time at once.
 * A computer that slept stops this clock. A clock can stand still but never run ahead, so the friend's later time is the right one, as far as the wall clock has room for it.
 * lead: how far the friend's reports have been ahead of this clock at most; the quickest report tells the most. Up to 0.1 s it means nothing. */
export const clockOf=(go,now,wall)=>({go,base:go,lead:.1,wall:wall-(now-go),at(n){return(n-this.go)/1000},
  hear(t,n,w,rtt){const lead=Math.min(t,(w-this.wall)/1000+.5)-(n-this.base)/1000;if(lead>this.lead){this.lead=lead;this.go=this.base-lead*1000-Math.min(rtt,400)/2}}});
/** spec: top (m/s), acc (m/s2), grip (m/s2 lateral), nitro (seconds of boost) */
export function makeCar(spec,o={}){return{spec,s:0,prog:0,a:0,v:0,psi:0,st:0,slip:0,nitro:1,boost:false,drift:false,driftT:0,touch:0,hit:0,bump:0,air:0,draft:false,brake:false,thr:0,fin:0,rank:1,...o}}
/** racing line: cut towards the inside of the coming bend */
const line=(T,s)=>clamp((T.k(s+30)+T.k(s+65))*.5*620,-5.2,5.2);
/** fastest speed that still lets the car slow down for what is ahead */
function safe(T,s,grip,brk){let v=200;for(let d=0;d<230;d+=14){const k=Math.abs(T.k(s+d))+1e-5;v=Math.min(v,Math.sqrt(grip/k+2*brk*d))}return v}
export function makeRace(T,player,rivals,{skill=1,seed=1,easy=TUNE.easy,duel=''}={}){
  const R=rng(seed),cars=[player,...rivals],n=cars.length;
  // duel: '' alone, 'host' or 'guest' against a friend (cars[1]). The friends start side by side behind the four rivals, which the host drives.
  cars.forEach((c,i)=>{const g=duel?(i<2?4:i-2):c===player?n-1:i-1;c.prog=-7-g*8.5;c.a=duel&&i<2?((i===0)===(duel==='host')?-3.3:3.3):g%2?3.3:-3.3;c.remote=!!duel&&(i===1||i>1&&duel==='guest');c.s=T.start+c.prog;c.lane=(R()-.5)*3.4;c.ph=R()*9;c.pace=skill*(1.0+(.018*(n-2-(i-1))-.03));c.fin=0});
  const race={T,cars,player,duel,t:-3.2,ends:0,events:[],near:0};
  race.order=[...cars].sort((x,y)=>y.prog-x.prog);race.order.forEach((c,i)=>c.rank=i+1);
  const emit=(type,c,x)=>{if(c===player)race.events.push({type,x})};
  function rail(c,dt){
    const side=Math.sign(c.a);
    if(Math.abs(c.a)<RAIL){c.touch=Math.max(0,c.touch-dt*4);return}
    // Glance off: lose only the speed that points into the rail, then slide along it.
    const into=Math.max(0,c.v*Math.sin(c.psi*side));c.a=side*RAIL;
    if(c.touch<=0&&into>1.2){const loss=Math.min(into*.8+c.v*TUNE.hit,c.v*.25);c.v-=loss+clamp((into-TUNE.soft)*TUNE.hard,0,Math.max(0,Math.min(c.v*TUNE.most,c.v-TUNE.floor)-loss));c.hit=Math.min(1,into/16);emit('rail',c,c.hit)}
    else if(c.v>12)c.v-=dt*(TUNE.scrape+c.v*TUNE.drag);
    c.touch=.3;c.psi=side*Math.min(c.psi*side,0)-side*Math.min(.05,into*.004);c.v=Math.max(c.v,6*(c.thr>0));
  }
  function drive(c,i,dt){ // player physics
    const S=c.spec,f=T.at(c.s),dr=i.drift&&Math.abs(c.st)>.25&&c.v>17;
    c.thr=i.gas;c.brake=i.brake>0;c.st+=clamp(i.steer-c.st,-dt*(i.steer?5.5:8),dt*(i.steer?5.5:8));
    // An empty nitro with the key still down waits for a new press or a proper refill; otherwise every drop would light it for a moment and the car would flutter.
    if(!i.nitro||c.nitro>REFILL)c.dry=false;else if(c.nitro<=.01)c.dry=true;
    c.boost=!!(i.nitro&&!c.dry&&c.nitro>.01&&c.v>4&&!i.brake);
    if(dr){if(!c.drift){c.driftSide=Math.sign(c.st);c.driftP=0}c.driftT+=dt;
      // points only for a real drift: into a bend, as fast as the bend is tight, and not along the rail. Weaving down a straight or crawling gives none.
      if(c.st*f.k>0&&c.touch<=0)c.driftP+=dt*Math.min(1.5,Math.abs(f.k)*c.v*c.v/S.grip)}else if(c.drift){if(c.driftT>.8){c.nitro=Math.min(1,c.nitro+.06);emit('driftEnd',c,c.driftP)}c.driftT=0}
    c.drift=dr;
    c.nitro=clamp(c.nitro+dt*(c.boost?-1/S.nitro:dr?.13:c.draft?.06:.022),0,1);
    const top=S.top*(c.boost?1.2:1)*(c.draft?1.045:1);
    let acc=i.brake?-36:i.gas?S.acc*(1-(c.v/top)**1.7)+(c.boost?13*(1-(c.v/top)**4):0):-4-c.v*.05;
    if(c.v>top)acc=Math.min(acc,-9);
    acc-=f.g*6;if(dr)acc-=3.6;c.v=Math.max(0,c.v+acc*dt);
    // Turning: the road is followed partly by itself (easy), the rest is the player's; grip limits the sum.
    const need=f.k*c.v,most=S.grip*(dr?TUNE.slide:1)*(i.brake?.9:1)/Math.max(c.v,9),cap=most*Math.max(.5,1-Math.max(0,Math.abs(need)/most-1-TUNE.slack)*TUNE.fade);
    let yaw=need*easy+c.st*Math.min(1.25,.34+19/Math.max(c.v,10))*(dr?1.25:1);
    yaw=clamp(yaw,-cap,cap);const slide=Math.max(0,Math.abs(need)-cap);
    // With the wheel let go the car straightens itself, but in a bend it still runs wide: the player has to steer.
    let dpsi=yaw-need;if(Math.abs(c.st)<.12)dpsi-=c.psi*TUNE.self;
    c.psi=clamp(c.psi+dpsi*dt,-.5,.5);
    c.slide=slide;c.slip=lerp(c.slip,dr?c.st*.52:c.st*.05*Math.min(1,c.v/30)+clamp(slide*2,0,.1)*Math.sign(f.k),1-Math.exp(-dt*(dr?5:7)));
    c.a+=c.v*Math.sin(c.psi)*dt;c.prog+=c.v*Math.cos(c.psi)/(1-clamp(c.a*f.k,-.4,.4))*dt;
  }
  function pilot(c,dt){ // rivals
    const S=c.spec,f=T.at(c.s),gap=(duel?Math.max(player.prog,cars[1].prog):player.prog)-c.prog,band=clamp(gap/420,-TUNE.wait,TUNE.chase);
    let want=Math.min(S.top*c.pace*(1+band),safe(T,c.s,S.grip*1.12*c.pace*(1+band*.6),24));
    let aim=line(T,c.s)+c.lane+Math.sin(race.t*.35+c.ph)*.7;
    for(const o of cars)if(o!==c){const d=o.prog-c.prog;if(d>0&&d<9+c.v*.35&&Math.abs(o.a-c.a)<2.7&&o.v<c.v+2){aim=o.a+(o.a>0?-3.3:3.3);if(d<LEN+2.2)want=Math.min(want,o.v-.5)}}
    c.boost=c.nitro>.3&&gap>25&&Math.abs(f.k)<.002||c.boost&&c.nitro>.02&&gap>5;c.nitro=clamp(c.nitro+dt*(c.boost?-1/S.nitro:.04),0,1);if(c.boost)want*=1.08;
    const dv=want-c.v;c.brake=dv<-3;c.v+=clamp(dv*3,-27,S.acc*(1-(c.v/(S.top*1.25))**2)+(c.boost?6:0))*dt;c.v=Math.max(0,c.v);
    aim=clamp(aim,-7.6,7.6);const lat=clamp((aim-c.a)*.9,-1,1)*Math.min(5.5,c.v*.16);c.lat=lerp(c.lat||0,lat,1-Math.exp(-dt*3));
    c.a+=c.lat*dt;c.psi=c.v>3?Math.atan2(c.lat,c.v):0;c.st=clamp(f.k*90+c.psi*3,-1,1);c.slip=lerp(c.slip,clamp(f.k*c.v*c.v/S.grip,-1,1)*.06,dt*4);
    c.prog+=c.v*Math.cos(c.psi)/(1-clamp(c.a*f.k,-.4,.4))*dt;
  }
  /** after the finish: slow down and line up in the order of arrival, so that all cars stand together in the result view */
  const id=c=>{const i=cars.indexOf(c);return duel==='guest'&&i<2?1-i:i};
  function park(c,dt){
    let place=0;for(const o of cars)if(o!==c&&o.fin&&(o.fin<c.fin||o.fin===c.fin&&id(o)<id(c)))place++;
    if(!c.home){c.home=true;c.lat=c.v*Math.sin(c.psi)}
    const f=T.at(c.s),left=T.total+PARK-place*ROW-c.prog,cap=Math.sqrt(Math.max(0,left)*26),v=c.v;
    // a car with a better place that drives beside this one, on the way to its row: let it go ahead first
    const goal=place%2?3.4:-3.4,wait=left>12&&v>12&&cars.some(o=>o!==c&&o.fin&&(o.fin<c.fin||o.fin===c.fin&&id(o)<id(c))&&Math.abs(o.prog-c.prog)<LEN+3&&(o.a-c.a)*(goal-c.a)>0&&Math.abs(goal-c.a)>1);
    c.v=v>cap?Math.max(cap,v-34*dt):v>42?v-8*dt:Math.min(cap,v+9*dt,Math.max(v,42));if(wait)c.v=Math.max(10,Math.min(c.v,v-14*dt));if(left<.05&&c.v<1)c.v=0;
    c.thr=c.v>v?.5:0;c.brake=c.v<v-10*dt;c.boost=c.drift=false;c.driftT=0;
    const lat=clamp((goal-c.a)*.9,-1,1)*Math.min(4.5,c.v*.3);c.lat=clamp(lerp(c.lat,lat,1-Math.exp(-dt*3)),-c.v*.35,c.v*.35);
    c.a+=c.lat*dt;if(c.v>.5)c.psi=Math.atan2(c.lat,c.v);c.st=clamp(f.k*90+c.psi*3,-1,1);c.slip=lerp(c.slip,0,1-Math.exp(-dt*5));
    c.prog+=Math.min(c.v*Math.cos(c.psi)/(1-clamp(c.a*f.k,-.4,.4))*dt,Math.max(0,left)||c.v*dt);
  }
  /** a car driven on the other computer: run it on from its last report and close the error softly */
  function follow(c,dt){const m=c.net;if(!m)return;
    const late=race.t-m.t,age=clamp(late,0,1),near=Math.min(age,.25);if(late>1)m.v=Math.max(0,m.v-22*dt);
    c.v=lerp(c.v,Math.max(0,m.v+m.acc*near),1-Math.exp(-dt*14));c.psi=lerp(c.psi,m.psi,1-Math.exp(-dt*12));c.slip=lerp(c.slip,m.slip,1-Math.exp(-dt*12));c.st=lerp(c.st,m.st,1-Math.exp(-dt*12));
    const e=1-Math.exp(-dt*7),off=m.prog+m.v*age+m.acc*near*near*.5-c.prog,ta=clamp(m.a+m.v*Math.sin(m.psi)*near,-RAIL,RAIL);
    c.prog+=Math.abs(off)>30?off:c.v*dt+off*e;c.a=clamp(c.a+c.v*Math.sin(c.psi)*dt+(ta-c.a)*e,-RAIL,RAIL);c.lat=c.v*Math.sin(c.psi);
  }
  /** take in a report about a remote car: [prog,a,v,psi,slip,st,flags,fin] made at race time t */
  race.report=(c,t,r)=>{if(!c||!c.remote||!Array.isArray(r)||r.length<8||![t,...r].every(Number.isFinite))return;const o=c.net;if(o&&t<=o.t)return;
    const v=clamp(r[2],0,140);c.net={t:Math.min(t,race.t+.5),prog:clamp(r[0],-80,T.total+900),a:clamp(r[1],-RAIL,RAIL),v,psi:clamp(r[3],-.5,.5),slip:clamp(r[4],-1,1),st:clamp(r[5],-1,1),acc:o?clamp((v-o.v)/Math.max(t-o.t,.02),-36,22):0};
    c.brake=!!(r[6]&1);c.boost=!!(r[6]&2);c.drift=!!(r[6]&4);c.thr=r[6]&8?1:0;if(r[7]>0&&!c.fin)c.fin=r[7]};
  race.pack=c=>[+c.prog.toFixed(2),+c.a.toFixed(2),+c.v.toFixed(2),+c.psi.toFixed(3),+c.slip.toFixed(3),+c.st.toFixed(2),(c.brake?1:0)|(c.boost?2:0)|(c.drift?4:0)|(c.thr?8:0),+c.fin.toFixed(3)];
  /** the friend is gone: everything that was driven over there is driven here from now on */
  race.adopt=()=>{for(const c of cars)c.remote=false};
  /** no word from this car for over a second: where it stands here is only a guess, so nobody bumps into it or overtakes it */
  const stray=c=>c.remote&&c.net&&race.t-c.net.t>1;
  function contact(){
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=cars[i],q=cars[j];const ds=q.prog-p.prog,da=q.a-p.a;
      if(Math.abs(ds)>=LEN||Math.abs(da)>=WID||stray(p)||stray(q))continue;
      if(LEN-Math.abs(ds)<(WID-Math.abs(da))*1.4){ // nose to tail
        const [b,f]=ds>0?[p,q]:[q,p],dv=b.v-f.v,o=LEN-Math.abs(ds);if(!b.remote)b.prog-=o*.7;if(!f.remote)f.prog+=o*.3;
        if(dv>0){if(!b.remote)b.v-=dv*.72;if(!f.remote)f.v+=dv*.34;const h=clamp(dv/22,0,1);if(h>.06)for(const c of[b,f]){c.bump=h;emit('bump',c,h)}}
      }else{const o=(WID-Math.abs(da))/2+.01,sg=Math.sign(da)||1;if(!p.remote)p.a-=sg*o;if(!q.remote)q.a+=sg*o;
        for(const[c,d]of[[p,-sg],[q,sg]]){if(c.remote)continue;c.psi+=d*.012;if(c.lat!==undefined)c.lat=d*2.6;if(c===player&&!c.bump){c.bump=.25;emit('bump',c,.25)}}
        p.v*=.9995;q.v*=.9995}
      for(const c of[p,q])c.a=clamp(c.a,-RAIL,RAIL)}
  }
  race.step=(input,dt=DT)=>{
    race.t+=dt;if(race.t<0)return;
    for(const c of cars){
      if(c.remote)follow(c,dt);else if(c.fin)park(c,dt);else if(c===player||c.dnf)drive(c,c.dnf?STOP:input,dt);else pilot(c,dt);
      if(!c.remote)rail(c,dt);c.hit=Math.max(0,c.hit-dt*2.6);c.bump=Math.max(0,c.bump-dt*3);
    }
    contact();
    player.draft=false;if(!player.fin)for(const o of cars)if(o!==player&&!stray(o)){const d=o.prog-player.prog;if(d>5&&d<26&&Math.abs(o.a-player.a)<1.7&&player.v>30)player.draft=true;
      const was=o.gap;o.gap=d;if(was>0&&d<=0&&Math.abs(o.a-player.a)<2.9&&player.v>o.v+2&&player.v>35){race.near++;player.nitro=Math.min(1,player.nitro+.07);emit('pass',player,1)}}
    for(const c of cars){c.s=T.wrap(T.start+c.prog);if(!c.fin&&!c.remote&&c.prog>=T.total){c.fin=race.t;if(c===player)race.events.push({type:'finish'})}}
    const order=[...cars].sort((x,y)=>(x.fin||1e9)-(y.fin||1e9)||y.prog-x.prog);order.forEach((c,i)=>c.rank=i+1);race.order=order;
    if(!player.fin&&!player.dnf){if(!race.ends&&(cars.every(c=>c===player||c.fin||c.dnf)||race.t>T.total/SLOW))race.ends=race.t+graceOf(T);if(race.ends&&race.t>=race.ends){player.dnf=true;race.events.push({type:'dnf'})}}
  };
  /** is the car too fast for what comes in the next second and a half, even when it brakes now? With a good line and the drift button half as much again as the grip limit still works. */
  race.hot=()=>{const p=player;if(p.fin||p.dnf||p.v<20)return false;for(let d=0;d<p.v*1.5;d+=10)if(p.v>Math.sqrt(p.spec.grip*1.5/(Math.abs(T.k(p.s+d))+1e-5)+2*26*d))return true;return false};
  race.lap=()=>T.closed?clamp(Math.floor(player.prog/T.len)+1,1,T.def.laps):0;
  return race;
}
