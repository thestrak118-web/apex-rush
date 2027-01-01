import * as THREE from 'three';
import {TRACKS,makeTrack,clamp,lerp,rng} from './track.js';
import {makeCar,makeRace,DT,FIELD,DUEL} from './sim.js';
import {net,connect,leave,send,listen,canNet,invite,hostNow} from './net.js';
import {buildWorld,canvasTex} from './world.js';
import {CARS,PAINTS,UPG,upCost,specOf,makeModel,disposeModel,pose,loadCar} from './cars.js';
import {makeParticles,makeSkids,makeWeather,makePost} from './fx.js';
import {unlock,setSound,hush,suspend,engine,sfx} from './audio.js';
import {save,store,stars,ups} from './save.js';
import {TEX} from './files.js';
const $=id=>document.getElementById(id),coarse=matchMedia('(pointer:coarse)').matches,V3=THREE.Vector3,fmt=t=>Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0'),num=n=>n.toLocaleString('en-US'),ord=n=>n+(['','st','nd','rd'][n]||'th');
const TIERS=['Rookie','Pro','Legend'],LEVELS={low:{shadows:0,props:.4,post:coarse?0:1,bloom:0,pr:coarse?1.5:1,msaa:2,far:480,bump:0,detail:1,rival:1,fall:900},medium:{shadows:1024,props:.7,post:1,bloom:0,pr:1.25,msaa:2,far:640,bump:0,detail:2,rival:1,fall:1800},high:{shadows:2048,props:1,post:1,bloom:1,pr:1.6,msaa:4,far:900,bump:1,detail:2,rival:2,fall:3200}};
const first=()=>save.quality==='auto'?(save.auto||(coarse?'low':'high')):save.quality;let level=first(),q=LEVELS[level],scale=1;
const renderer=new THREE.WebGLRenderer({canvas:$('view'),antialias:false,powerPreference:'high-performance'});renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(50,1,.15,2200),post=makePost(renderer),smoke=makeParticles(),skids=makeSkids();scene.add(smoke,skids);
const glow=new THREE.Mesh(new THREE.PlaneGeometry(6.4,7.6).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'#ffffff70');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)}),color:0x2a7bff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-8}));glow.renderOrder=3;scene.add(glow);const beam=new THREE.SpotLight(0xfff0d0,0,95,.44,.65,1.15);scene.add(beam,beam.target);
const tracks=TRACKS.map(d=>{const T=makeTrack(d);T.name=d.name;return T});
let tex,T,world,weather,hero,models=[],race,state='load',t=0,acc=0,last=0,shake=0,fov=50,camA=0,camMode=0,spin=0,drag=null,endT=0,hero0='',lastMsg='',slow=0,flash=0,camV=new V3(),camP=new V3(),pay=null,building=false;
const keys={},touch={};
// ---------- loading ----------
const bar=(v,txt)=>{$('bar').style.width=v*100+'%';if(txt)$('loadT').textContent=txt};
const nap=()=>new Promise(r=>{requestAnimationFrame(()=>setTimeout(r,0));setTimeout(r,250)}); // the second timer is for a hidden tab, which draws no frames
async function boot(){
  const L=new THREE.TextureLoader(),get=(u,srgb)=>L.loadAsync(u).then(x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(srgb)x.colorSpace=THREE.SRGBColorSpace;return x});
  await Promise.all([document.fonts.load('900 italic 40px Display'),document.fonts.load('600 20px Text'),document.fonts.load('900 italic 40px Logo')]);bar(.15);
  const[road,roadN,soil,rock]=await Promise.all([get(TEX.road,1),get(TEX.roadN),get(TEX.soil,1),get(TEX.rock,1)]);tex={road,roadN,soil,rock};bar(.45);
  await loadCar(save.car,q.detail<2);bar(.7);setSound({sound:save.sound,music:save.music});resize();
  await openTrack(save.track);bar(1);show('home');$('load').classList.add('off');const code=new URLSearchParams(location.search).get('room');if(code&&canNet())join(code);requestAnimationFrame(x=>{last=x;frame(x)});
  setTimeout(()=>CARS.reduce((p,c)=>p.then(()=>loadCar(c.id,q.detail<2)).then(nap),Promise.resolve()),900);
}
async function openTrack(i,force){
  if(T===tracks[i]&&!force)return;building=true;const boot=!T;if(!boot){$('load').classList.add('thin');$('load').classList.remove('off');bar(.3,TRACKS[i].name);await nap()}
  clearRace();if(world){scene.remove(world.root);world.dispose()}T=tracks[i];renderer.shadowMap.enabled=!!q.shadows;tex.bump=q.bump;world=buildWorld(renderer,T,tex,{shadows:q.shadows,props:q.props,far:q.far});scene.add(world.root);
  const e=world.e;scene.environment=world.envMap;scene.environmentIntensity=e.envI;scene.fog=new THREE.FogExp2(e.fog[0],e.fog[1]);renderer.toneMappingExposure=e.exp;post.bloom.strength=e.night?.6:.2;post.bloom.radius=.6;post.bloom.threshold=e.night?1:2.4;
  if(weather){scene.remove(weather);weather.geometry.dispose();weather.material.dispose();weather=null}if(e.fall){weather=makeWeather(e.fall,e.fall==='rain'?q.fall:q.fall*1.3|0);scene.add(weather)}
  beam.intensity=e.night?60*e.night:0;beam.visible=!!e.night;skids.userData.clear();bar(.8);await setHero();park();camOrbit(-.71,6.9,1.16,.72,38,.14);warm();building=false;if(!boot){$('load').classList.add('off')}
}
/** draw everything once while the loading sign is up, so no shader or buffer is prepared in the middle of a race */
function warm(){const back=[];scene.traverse(o=>{if(o.isMesh||o.isPoints||o.isLine){back.push([o,o.frustumCulled,o.visible]);o.frustumCulled=false;o.visible=true}});scene.updateMatrixWorld();world.update(0,camera,hero.position,t);const w=renderer.shadowMap.enabled?[1]:[0];for(const _ of w)q.post?post.render(scene,camera,q.bloom):renderer.render(scene,camera);for(const[o,f,v]of back){o.frustumCulled=f;o.visible=v}renderer.getContext().finish()}
async function setHero(id=save.car){const k=id+(save.paint[id]??CARS.findIndex(c=>c.id===id))+q.detail+!!q.shadows;if(k===hero0&&hero)return;const m=await makeModel(id,PAINTS[save.paint[id]??CARS.findIndex(c=>c.id===id)][1],q.detail,q.shadows);disposeModel(hero);hero=m;hero0=k;scene.add(hero)}
const still={v:0,st:-.35,brake:false,boost:false,thr:0};
function park(){if(!hero)return;pose(hero,T,28,2.6,0,0,still,0);hero.visible=true}
function clearRace(){models.forEach(disposeModel);models=[];race=null;$('tags').textContent=''}
// ---------- race ----------
const NAMES=['Mara','Oskar','Juno','Teo','Ilse','Ravi','Kit','Noor','Bruno','Wren'],paintOf=id=>save.paint[id]??CARS.findIndex(c=>c.id===id);
/** everything that has to be fresh when the lights go on */
function grid(){$('tags').innerHTML=race.cars.slice(1).map(()=>'<span hidden></span>').join('');skids.userData.clear();acc=0;camA=race.player.a;fov=50;endT=0;lastMsg='';spin=0;touch.left=touch.right=touch.brake=touch.drift=touch.nitro=false;for(const k in keys)keys[k]=false;drawMap();document.body.classList.toggle('net',!!race.duel);document.body.classList.toggle('guest',race.duel==='guest')}
async function startRace(){
  if(race?.duel)return;
  unlock();const car=CARS.find(c=>c.id===save.car),tier=save.tier;await openTrack(save.track);await setHero();clearRace();building=true;
  const R=rng(Date.now()),pick=CARS.map(c=>c.id).sort(()=>R()-.5),mine=paintOf(car.id),colors=PAINTS.filter((p,i)=>i!==mine).map(p=>p[1]).sort(()=>R()-.5),names=[...NAMES].sort(()=>R()-.5);
  const base=FIELD[tier],rivals=[0,1,2,3,4].map(i=>makeCar({...base},{name:names[i],id:pick[i%pick.length]}));
  models=await Promise.all(rivals.map((c,i)=>makeModel(c.id,colors[i],q.rival,q.shadows)));models.forEach(m=>{scene.add(m);m.position.copy(hero.position)});warm();
  const p=makeCar(specOf(car,ups(car.id)),{name:'You',id:car.id});race=makeRace(T,p,rivals,{skill:base.skill,seed:Date.now()&65535});race.tier=tier;race.driftPay=0;
  grid();building=false;last=performance.now();show('race');
}
// ---------- race against a friend ----------
// Each computer drives its own car; the host also drives the four rivals. Reports go out 20 times a second and carry the race time.
let pick={track:0,tier:0},note='',wait=null,sent=0,listT=0;
const me=()=>({car:CARS.findIndex(c=>c.id===save.car),paint:paintOf(save.car)}),num3=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
function join(code){code=String(code).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);if(code.length<5){note='The code has 5 letters and digits';show('lobby');return}note='Looking for the race…';connect(code,me());show('lobby')}
function hostStart(){
  if(!net.host||!net.peer||!net.free||building)return;const R=rng(Date.now()),mix=n=>[...Array(n).keys()].sort(()=>R()-.5),cars=mix(CARS.length),used=[me().paint,net.peer.paint],paints=mix(PAINTS.length).filter(i=>!used.includes(i)),names=mix(NAMES.length);
  const m={k:'start',r:++net.round,...pick,seed:Date.now()&65535,bots:[0,1,2,3].map(i=>[cars[i],paints[i],names[i]])};send(m);startDuel(m)}
async function startDuel(m){
  while(building)await nap();if(!net.peer)return;
  building=true;net.round=m.r;net.free=false;suspend(false);$('settings').hidden=true;$('load').classList.add('thin');$('load').classList.remove('off');bar(.2,TRACKS[m.track].name);
  const mine={go:null,ready:0};wait=mine;
  try{
    await openTrack(m.track);building=true;$('load').classList.remove('off');await setHero();clearRace();const base=FIELD[m.tier],fc=CARS[net.peer?.car]||CARS[0],fp=PAINTS[net.peer?.paint]||PAINTS[1];
    const fr=makeCar({...DUEL[m.tier]},{name:'Friend',id:fc.id}),bots=m.bots.map(b=>makeCar({...base},{name:NAMES[b[2]],id:CARS[b[0]].id})),p=makeCar({...DUEL[m.tier]},{name:'You',id:save.car});
    models=await Promise.all([makeModel(fr.id,fp[1],q.rival,q.shadows),...m.bots.map((b,i)=>makeModel(bots[i].id,PAINTS[b[1]][1],q.rival,q.shadows))]);models.forEach(x=>{scene.add(x);x.position.copy(hero.position)});warm();
    race=makeRace(T,p,[fr,...bots],{skill:base.skill,seed:m.seed,duel:net.host?'host':'guest'});Object.assign(race,{tier:m.tier,track:m.track,driftPay:0,round:m.r});grid();bar(.9,'Waiting for your friend');
    if(net.host){mine.ready++;ready()}else send({k:'ready',r:m.r});
    const t0=performance.now();while(mine.go===null&&net.peer&&performance.now()-t0<45e3)await nap();
    if(mine.go===null)throw new Error(net.peer?'Your friend could not open the race':'Your friend left');
    last=performance.now();race.t=(last-mine.go)/1000;building=false;$('load').classList.add('off');show('race');
  }catch(e){note=e.message;building=false;race=null;clearRace();$('load').classList.add('off');net.free=true;park();show('lobby')}
  if(wait===mine)wait=null;
}
/** both have loaded: agree on one moment for the start, in the host's time */
function ready(){if(wait&&wait.ready>1){const at=performance.now()+3500+net.rtt/2;send({k:'go',r:net.round,at});wait.go=at}}
function beat(){const n=performance.now();if(n-sent<48||!net.peer)return;sent=n;send({k:'s',r:race.round,t:+race.t.toFixed(3),c:(race.duel==='host'?[race.player,...race.cars.slice(2)]:[race.player]).map(race.pack)})}
function friendGone(txt){if(race?.duel&&!race.alone){race.alone=true;race.adopt();if(state==='race'||state==='paused')toast(txt)}}
listen({
  room(){note='';if(state==='lobby')lobby()},ping(){if(state==='lobby')$('lPing').textContent=pingText()},
  peer(){note='';if(net.host)send({k:'pick',...pick});sfx.buy();if(state==='lobby')lobby()},
  left(){friendGone('Your friend left');note='Your friend left';if(state==='lobby')lobby();if(state==='result')duelResult()},
  fail(x){friendGone('Connection lost');note={none:'No race with this code. Check it with your friend',full:'This race already has two players',busy:'The race server is full. Try again in a few minutes',version:'You and your friend have different versions. Both reload the page',lost:'The connection was lost. Create the race again',idle:'Nobody joined for 20 minutes, so the race was closed'}[x]||'Could not reach the race server. Check your connection and try again';if(state==='lobby')lobby();if(state==='result')duelResult()},
  msg(m){
    if(m.k==='s'){if(!race?.duel||race.alone||m.r!==race.round||!Array.isArray(m.c))return;race.report(race.cars[1],m.t,m.c[0]);if(race.duel==='guest')for(let i=1;i<5;i++)if(m.c[i])race.report(race.cars[i+1],m.t,m.c[i])}
    else if(m.k==='fin'&&m.r===net.round){net.free=true;const f=race?.duel&&race.round===m.r&&race.cars[1];if(f&&!f.fin&&m.t>0&&m.t<9999)f.fin=+m.t;if(state==='result')duelResult()}
    else if(m.k==='gone'&&m.r===net.round){net.free=true;friendGone('Your friend went back to the lobby');if(state==='lobby')lobby();if(state==='result')duelResult()}
    else if(m.k==='ready'&&net.host&&m.r===net.round&&wait){wait.ready++;ready()}
    else if(net.host)return;
    else if(m.k==='pick'&&num3(m.track,TRACKS.length)&&num3(m.tier,3)){pick={track:m.track,tier:m.tier};if(state==='lobby')lobby()}
    else if(m.k==='go'&&m.r===net.round&&wait&&Number.isFinite(m.at)){const at=performance.now()+(m.at-hostNow());wait.go=clamp(at,performance.now()-4000,performance.now()+9000)}
    else if(m.k==='start'&&num3(m.track,TRACKS.length)&&num3(m.tier,3)&&Number.isInteger(m.r)&&Number.isInteger(m.seed)&&Array.isArray(m.bots)&&m.bots.length===4&&m.bots.every(b=>Array.isArray(b)&&num3(b[0],CARS.length)&&num3(b[1],PAINTS.length)&&num3(b[2],NAMES.length))){pick={track:m.track,tier:m.tier};startDuel(m)}
  }});
function goLobby(){if(race?.duel&&!race.alone)send({k:'gone',r:race.round});clearRace();park();show('lobby')}
function goodbye(){leave();note='';clearRace();park();show('home')}
// A hidden tab draws no frames, but the friend still needs our car and, from the host, the rivals.
setInterval(()=>{if(!document.hidden||building||!race?.duel||race.alone)return;const n=performance.now(),raw=(n-last)/1000;last=n;drive(raw);if(endT&&state!=='result'){endT+=raw;if(endT>1.9)results()}},200);
function onEvent(e){const p=race.player;if(race.duel&&e.type==='finish'){endT=.01;send({k:'fin',t:p.fin,r:race.round});say('Finish');sfx.win();return}
  if(e.type==='rail'){sfx.rail(e.x);shake=Math.max(shake,.25+e.x*.8);flash=Math.max(flash,e.x*.8);sparks(18)}
  else if(e.type==='bump'){sfx.bump(e.x);shake=Math.max(shake,.15+e.x*.5)}
  else if(e.type==='pass'){sfx.pass();race.driftPay+=25;toast('Overtake +25')}
  else if(e.type==='driftEnd'){const v=Math.min(200,Math.round(e.x*40/5)*5);race.driftPay+=v;sfx.drift();toast('Drift +'+v)}
  else if(e.type==='finish')finish(p)}
const prize=rank=>Math.round([1000,700,500,300,200,120][rank-1]*(1+race.tier*.8)*(1+(race.track??save.track)*.12)/10)*10;
function finish(p){
  const d=T.def,rank=p.rank,st=Math.max(0,4-rank),k=d.id+race.tier,old=save.stars[k]||0,best=save.best[k],time=p.fin;
  const place=prize(rank),fresh=Math.max(0,st-old)*200*(1+race.tier);
  pay={rank,st,time,record:!best||time<best,rows:[[ord(rank)+' place',place],...(race.driftPay?[['Drifts and overtakes',race.driftPay]]:[]),...(fresh?[['New stars',fresh]]:[])]};pay.total=pay.rows.reduce((a,b)=>a+b[1],0);
  save.coins+=pay.total;save.stars[k]=Math.max(old,st);if(pay.record)save.best[k]=time;store();endT=.01;rank===1?sfx.win():sfx.drift();say(rank===1?'Victory':ord(rank));
}
const input=()=>{const g=navigator.getGamepads?.()[0],ax=g&&Math.abs(g.axes[0])>.18?g.axes[0]:0,b=i=>g?.buttons[i]?.pressed;
  const brake=keys.KeyS||keys.ArrowDown||touch.brake||b(6)||b(1);return{steer:clamp((keys.KeyD||keys.ArrowRight||touch.right?1:0)-(keys.KeyA||keys.ArrowLeft||touch.left?1:0)+ax,-1,1),gas:!brake&&(keys.KeyW||keys.ArrowUp||document.body.classList.contains('hasTouch')||b(7)||b(0))?1:0,brake:brake?1:0,drift:keys.Space||touch.drift||b(2)||b(5),nitro:keys.ShiftLeft||keys.ShiftRight||touch.nitro||b(3)||b(4)}};
function sparks(n){const p=race.player,sd=Math.sign(p.a)||1,o=T.point(T.start+p.prog+.6,sd*9.7),fx=-Math.sin(o.h),fz=-Math.cos(o.h),rx=Math.cos(o.h),rz=-Math.sin(o.h);for(let i=0;i<n;i++){const v=p.v*(.45+Math.random()*.45),l=-sd*Math.random()*4;smoke.userData.spark(o.x+(Math.random()-.5)*2*fx,o.y+.35+Math.random()*.4,o.z+(Math.random()-.5)*2*fz,fx*v+rx*l,1+Math.random()*4,fz*v+rz*l)}}
const wl=new V3(),wr=new V3();
function wheelFx(dt){const p=race.player,k=p.drift||p.brake&&p.v>14||p.thr&&p.v<9&&race.t>0;
  hero.updateMatrixWorld();for(const[i,sx]of[[0,-.8],[1,.8]]){wl.set(sx-.14,.05,1.36).applyMatrix4(hero.matrixWorld);wr.set(sx+.14,.05,1.36).applyMatrix4(hero.matrixWorld);skids.userData.add(i,wl.clone(),wr.clone(),k&&!world.e.snow?.55:k?.25:0);
    if(k&&(p.drift||p.v<9)){const h=hero.rotation.y,s=world.e.snow?.95:world.e.night?.22:.72;smoke.userData.smoke(wl.x,wl.y+.15,wl.z,-Math.sin(h)*p.v*.25,-Math.cos(h)*p.v*.25,s,p.drift?1.15:.7)}}
  if(p.touch>.25&&p.v>8)sparks(Math.random()<dt*70?2:0)}
// ---------- cameras ----------
const o1={},o2={},tmp=new V3();
function offset(f){const a=innerWidth>innerHeight?f:0;if(a)camera.setViewOffset(innerWidth,innerHeight,-innerWidth*a,0,innerWidth,innerHeight);else camera.clearViewOffset()}
/** the result view sways between our car and the others: it looks back at those who came later, or ahead when most cars were faster */
const shot={a:.18,sway:.05,d:9.2,h:2.4,look:.75,f:40,off:.05};
function camResult(){const n=race.cars.length,r=pay.rank,m=r%2?-1:1,a=m*(shot.a+Math.sin(spin)*shot.sway);camOrbit(r>n/2?a:Math.PI-a,shot.d,shot.h,innerWidth>innerHeight?shot.look:-1.8,shot.f,shot.off)}
function camOrbit(ang,dist,h,look,f,off){const c=hero.position,a=hero.rotation.y+ang;camera.position.set(c.x+Math.sin(a)*dist,c.y+h,c.z+Math.cos(a)*dist);camera.lookAt(c.x,c.y+look,c.z);camera.fov=innerWidth>innerHeight?f:f*1.55;offset(off);camera.updateProjectionMatrix()}
function camRace(dt,prog,a,c){
  camA=lerp(camA,a,1-Math.exp(-dt*9));const want=51+c.v*.085+(c.boost?7:0);fov=lerp(fov,want,1-Math.exp(-dt*4));camera.clearViewOffset();const s=T.start+prog;
  if(camMode===2){T.point(s+.35,a,o1);camera.position.set(o1.x,o1.y+1.12,o1.z);T.point(s+16,a*.96+c.psi*9,o2);camera.up.set(Math.sin(o1.b)*Math.cos(o1.h),1,0).normalize();camera.lookAt(o2.x,o2.y+.55,o2.z);hero.visible=false}
  else{const d=(camMode?8.4:6.15)+c.v*.011+(c.boost?.7:0);T.point(s-d,camA*.95,o1);T.point(s+14,camA*.9,o2);camera.position.set(o1.x,Math.max(o1.y,hero.position.y-o1.g*d)+(camMode?2.9:2.12),o1.z);camera.up.set(0,1,0);camera.lookAt(o2.x,lerp(o2.y,hero.position.y+o1.g*14,.4)-.15,o2.z);camera.rotateZ(-c.st*.012*Math.min(1,c.v/40));hero.visible=true}
  shake=Math.max(0,shake-dt*2.2);const k=shake*shake*.35+c.v*c.v*9e-7+(c.boost?.006:0);camera.position.x+=(Math.random()-.5)*k;camera.position.y+=(Math.random()-.5)*k;camera.fov=fov*(innerWidth<innerHeight?1.35:1);camera.updateProjectionMatrix()}
// ---------- HUD ----------
const gg=$('gauge').getContext('2d'),mg=$('map').getContext('2d');let mapBg,mapF,hudT=0;const set=(id,v)=>{const e=$(id);if(e._v!==v){e._v=v;e.textContent=v}};
function drawMap(){let a=1e9,b=-1e9,c=1e9,d=-1e9;const n=T.closed?T.N:Math.ceil((T.start+T.total)/T.ds)+3;for(let i=0;i<n;i++){a=Math.min(a,T.X[i]);b=Math.max(b,T.X[i]);c=Math.min(c,T.Z[i]);d=Math.max(d,T.Z[i])}const k=252/Math.max(b-a,d-c);mapF=(x,z)=>[150+(x-(a+b)/2)*k,150+(z-(c+d)/2)*k];
  mapBg=document.createElement('canvas');mapBg.width=mapBg.height=300;const g=mapBg.getContext('2d');g.lineJoin=g.lineCap='round';for(const[w,s]of[[17,'#0c1013b0'],[7,'#fffdf2']]){g.beginPath();for(let i=0;i<n;i+=3)g.lineTo(...mapF(T.X[i],T.Z[i]));if(T.closed)g.closePath();g.lineWidth=w;g.strokeStyle=s;g.stroke()}const f=T.at(T.closed?0:T.start+T.total);g.fillStyle='#d8321c';const[x,y]=mapF(f.x,f.z);g.fillRect(x-7,y-7,14,14)}
function say(m){if(m===lastMsg)return;lastMsg=m;const e=$('msg');e.textContent=m;e.classList.remove('pop');if(m){void e.offsetWidth;e.classList.add('pop')}}
let toastT;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1100)}
function hud(dt,gear){
  const p=race.player,rt=race.t;set('posN',p.rank);set('posT','/ '+race.cars.length);set('kmh',Math.round(p.v*3.6));set('gear',gear);
  $('nos').firstChild.style.transform=`scaleX(${p.nitro.toFixed(3)})`;$('nos').classList.toggle('on',p.boost);
  if(rt<0){const n=Math.ceil(-rt);if(n<=3&&lastMsg!==''+n){say(''+n);sfx.count()}}else if(rt<1){if(lastMsg!=='Go'){say('Go');sfx.go()}}else if(!p.fin&&rt>1){const lap=race.lap();if(T.closed&&lap===T.def.laps&&lap>1&&p.prog-T.len*(lap-1)<p.v*2)say('Final lap');else say('')}
  hudT-=dt;if(hudT>0)return;hudT=.033;
  $('lap').innerHTML=`<b>${fmt(Math.max(0,p.fin||rt))}</b>${T.closed?`Lap ${race.lap()} of ${T.def.laps}`:`${((T.total-clamp(p.prog,0,T.total))/1000).toFixed(1)} km to go`}`;
  const g=gg,top=p.spec.top*1.24,A0=2.36,A=4.56;g.clearRect(0,0,440,440);g.save();g.translate(220,220);g.lineCap='butt';g.lineWidth=15;g.strokeStyle='#fffdf22e';g.beginPath();g.arc(0,0,196,A0,A0+A);g.stroke();g.strokeStyle='#d8321c99';g.beginPath();g.arc(0,0,196,A0+A*.86,A0+A);g.stroke();g.strokeStyle=p.boost?'#39c8ff':'#f5b700';g.beginPath();g.arc(0,0,196,A0,A0+A*Math.min(1,p.v/top));g.stroke();
  g.strokeStyle='#fffdf2';for(let v=0;v<=top*3.6;v+=20){const a=A0+A*v/(top*3.6),m=v%40===0,c=Math.cos(a),s=Math.sin(a);g.lineWidth=m?4:2;g.beginPath();g.moveTo(c*184,s*184);g.lineTo(c*(m?166:173),s*(m?166:173));g.stroke()}g.restore();
  mg.clearRect(0,0,300,300);mg.drawImage(mapBg,0,0);for(const c of[...race.cars].reverse()){const f=T.at(T.start+c.prog,o2),[x,y]=mapF(f.x,f.z);mg.beginPath();mg.arc(x,y,c===p?12:8,0,7);mg.fillStyle=c===p?'#f5b700':race.duel&&c===race.cars[1]?'#39c8ff':'#d8321c';mg.fill();mg.lineWidth=3;mg.strokeStyle='#15181b';mg.stroke()}
}
function tags(){const list=[...$('tags').children],put=[];race.cars.slice(1).forEach((c,i)=>{const e=list[i],d=c.prog-race.player.prog;const pal=race.duel&&i===0;let on=state==='race'&&d>4&&d<(pal?420:110)&&!race.player.fin;if(on){tmp.copy(models[i].position);tmp.y+=1.75;tmp.project(camera);on=tmp.z<1;if(on){const X=(tmp.x+1)*innerWidth/2,Y=(1-tmp.y)*innerHeight/2;on=!put.some(p=>Math.abs(p[0]-X)<innerWidth*.04&&Math.abs(p[1]-Y)<innerHeight*.045);if(on)put.push([X,Y])}if(on){const s=`translate(${((tmp.x+1)*innerWidth/2).toFixed(1)}px,${((1-tmp.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`;e.style.transform=s;const v=pal?'Friend '+ord(c.rank):ord(c.rank);if(e._v!==v){e.textContent=e._v=v;e.classList.toggle('pal',pal)}}}e.hidden=!on})}
// ---------- main loop ----------
function frame(now){
  requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(building)return;const dt=Math.min(.1,Math.max(0,raw));t+=dt;
  const open=race?.duel&&!race.alone;if(state==='paused'&&!open)return;let focus=hero.position; // a race against a friend runs on behind the menu
  if(world.e.night)beam.intensity=(state==='result'?10:60)*world.e.night; // the result camera looks straight into the headlights
  if(race&&(state==='race'||state==='result'||state==='paused')){
    const out=state==='result';drive(open?raw:dt);
    const al=acc/DT,p=race.player,I=(c,a,b)=>c[a]===undefined?c[b]:lerp(c[a],c[b],al);
    race.cars.forEach((c,i)=>{const m=i?models[i-1]:hero;pose(m,T,I(c,'p0','prog'),I(c,'a0','a'),I(c,'h0','psi'),I(c,'l0','slip'),c,dt);if(i){const d=c.prog-p.prog;m.visible=(d>(out?-420:-60)&&d<420||T.closed&&Math.abs(d)>T.len-60)&&(!out||m.position.distanceToSquared(camera.position)>9)}});
    if(!out)camRace(dt,I(p,'p0','prog'),I(p,'a0','a'),p);else{spin+=dt*.35;camResult();hero.visible=true}
    const gear=engine(p,p.spec.top,dt);if(!out){hud(dt,gear);wheelFx(dt)}tags();if(out&&race.duel&&(listT-=dt)<0){listT=.5;duelResult()}
    glow.material.opacity=lerp(glow.material.opacity,p.boost?.85+Math.random()*.25:0,.25);glow.visible=glow.material.opacity>.01;if(glow.visible){tmp.set(0,.05,3.5).applyMatrix4(hero.matrixWorld);glow.position.copy(tmp);glow.rotation.copy(hero.rotation)}
    if(endT&&!out){endT+=dt;if(endT>1.9)results()}
    flash=Math.max(0,flash-dt*2);const bl=!out?clamp((p.v-24)*.0011,0,.06)+(p.boost?.028:0):0;post.u.blur.value=lerp(post.u.blur.value,bl,.15);post.u.hit.value=flash;post.u.warp.value=lerp(post.u.warp.value,p.boost?1:0,.12);if(state==='race')watch(raw);
  }else{glow.visible=false;post.u.blur.value=post.u.hit.value=post.u.warp.value=0;if(state==='garage'){if(!drag)spin+=dt*.22;camOrbit(-.72+spin,7.5,1.35,.5,38,.17)}else camOrbit(-.71+Math.sin(t*.16)*.16,6.9,1.16+Math.sin(t*.11)*.14,.72,38,.14)}
  if(beam.intensity){hero.updateMatrixWorld();tmp.set(0,.75,-1.6).applyMatrix4(hero.matrixWorld);beam.position.copy(tmp);tmp.set(0,-.4,-26).applyMatrix4(hero.matrixWorld);beam.target.position.copy(tmp)}
  if(world.e.fall==='rain'&&Math.random()<dt*.07&&state==='race'){world.hemi.intensity=6;sfx.thunder()}world.hemi.intensity=lerp(world.hemi.intensity,world.e.hemi[2],Math.min(1,dt*7));
  smoke.userData.step(dt);world.update(dt,camera,focus,t);camV.copy(camera.position).sub(camP).divideScalar(Math.max(dt,.004));camP.copy(camera.position);if(weather){const u=weather.material.uniforms;u.t.value=t;u.cam.value.copy(camera.position);if(camV.length()<140)u.vel.value.lerp(camV,.2)}
  if(q.post)post.render(scene,camera,q.bloom);else renderer.render(scene,camera);
}
/** run the simulation on by the time that has passed; a race against a friend never skips time, so both clocks stay together */
function drive(raw){const open=race.duel&&!race.alone,inp=state==='race'?input():{steer:0,gas:0,brake:0},cap=open?1500:14;acc+=open?Math.min(raw,12):Math.min(raw,.1);let n=0;
  while(acc>=DT&&n++<cap){for(const c of race.cars){c.p0=c.prog;c.a0=c.a;c.h0=c.psi;c.l0=c.slip}race.step(inp);acc-=DT;if(race.events.length){for(const e of race.events)onEvent(e);race.events.length=0}}if(n>=cap)acc=0;if(open)beat()}
// Keep it smooth: when frames are late, first lower the resolution, then the detail.
let wN=0,wS=0;function watch(raw){if(save.quality!=='auto'||document.hidden||raw>.25)return;wN++;wS+=raw;if(wS<1.5)return;const ms=wS/wN*1000;wN=wS=0;if(ms>21.5)slow++;else slow=0;if(slow){if(ms<27&&scale>.8){scale-=.1;resize()}else if(level!=='low'){save.auto=level=level==='high'?'medium':'low';store();q=LEVELS[level];scale=1;renderer.shadowMap.enabled=!!q.shadows;world.sun.castShadow=!!q.shadows;resize()}else if(scale>.62){scale-=.12;resize()}slow=0}}
function resize(){const w=innerWidth,h=innerHeight,pr=Math.min(q.pr,devicePixelRatio||1)*scale;renderer.setPixelRatio(pr);renderer.setSize(w,h,false);renderer.shadowMap.type=level==='high'?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;post.msaa(q.msaa);post.size(Math.round(w*pr),Math.round(h*pr));camera.aspect=w/h;camera.updateProjectionMatrix();smoke.userData.mat.uniforms.h.value=h*pr;if(weather)weather.material.uniforms.h.value=h*pr}
addEventListener('resize',resize);
// ---------- screens ----------
const SCR=['home','garage','pause','result','settings','lobby'];
function show(s){state=s;for(const k of SCR)$(k).hidden=k!==({paused:'pause'}[s]||s);$('hud').hidden=s!=='race'&&s!=='paused';$('touch').hidden=s!=='race'||!document.body.classList.contains('hasTouch');if(s!=='race')hush();if(s==='home')home();if(s==='garage')garage();if(s==='lobby')lobby();if(s==='paused'){const o=race?.duel&&!race.alone;$('pTitle').textContent=o?'Race menu':'Paused';$('pNote').textContent=o?'The race goes on while this is open.':''}if(s!=='race')$('tags').querySelectorAll('span').forEach(e=>e.hidden=true);
  const f={home:'raceBtn',result:'nextBtn'}[s];if(f&&!coarse)$(f).focus({preventScroll:true})}
const star=n=>'★'.repeat(n)+'☆'.repeat(3-n),route=T=>{const p=[];let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<T.N;i+=8){a=Math.min(a,T.X[i]);b=Math.max(b,T.X[i]);c=Math.min(c,T.Z[i]);d=Math.max(d,T.Z[i])}const k=88/Math.max(b-a,d-c);for(let i=0;i<T.N;i+=8)p.push((50+(T.X[i]-(a+b)/2)*k).toFixed(1)+' '+(50+(T.Z[i]-(c+d)/2)*k).toFixed(1));return`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${p.join('L')}${T.closed?'Z':''}"/></svg>`},routes=tracks.map(route);
const open=i=>stars()>=TRACKS[i].stars,tierOpen=(i,k)=>k===0||(save.stars[TRACKS[i].id+(k-1)]||0)>0;
function home(){
  const i=save.track,d=TRACKS[i],T=tracks[i];if(!tierOpen(i,save.tier))save.tier=0;$('starN').textContent=stars()+' / 54';$('coinN').textContent=num(save.coins);$('tName').textContent=d.name;
  const lock=!open(i);$('tInfo').textContent=lock?`Collect ${d.stars} stars to open this road`:d.laps?`${d.laps} laps, ${(T.total/1000).toFixed(1)} km`:`Sprint, ${(T.total/1000).toFixed(1)} km`;
  $('tiers').innerHTML=TIERS.map((n,k)=>`<button data-tier="${k}" aria-pressed="${k===save.tier}" ${lock||!tierOpen(i,k)?'disabled':''}>${n}<small>${star(save.stars[d.id+k]||0)}</small></button>`).join('');
  const b=save.best[d.id+save.tier];$('tBest').textContent=lock?'':b?'Best time '+fmt(b):'No time set yet';$('raceBtn').disabled=lock;
  $('routes').innerHTML=TRACKS.map((d,k)=>{const o=open(k),s=[0,1,2].reduce((a,x)=>a+(save.stars[d.id+x]||0),0);return`<button data-track="${k}" aria-pressed="${k===i}" class="${o?'':'lock'}"><b>${d.name}</b><small>${o?`★ ${s} / 9`:`★ ${d.stars} to open`}</small>${routes[k]}</button>`}).join('');
}
let view=save.car;
function garage(){
  const c=CARS.find(x=>x.id===view),own=save.own.includes(c.id),u=ups(c.id),s=specOf(c,own?u:{});$('coinG').textContent=num(save.coins);$('cName').textContent=c.name;$('cNote').textContent=c.note;
  const B=(n,v,b,lo,hi)=>`<dt>${n}</dt><dd><i style="width:${(100*(v-lo)/(hi-lo)).toFixed(0)}%"></i><i style="left:${(100*(b-lo)/(hi-lo)).toFixed(0)}%;width:${Math.max(0,100*(v-b)/(hi-lo)).toFixed(0)}%"></i></dd>`;
  $('cStats').innerHTML=B('Top speed',s.top,c.top,60,101)+B('Acceleration',s.acc,c.acc,8,25)+B('Grip',s.grip,c.grip,17,33)+B('Nitro',s.nitro,c.nitro,1,6.2);
  $('cUp').innerHTML=own?UPG.map(([k,n])=>{const l=u[k],p=upCost(c,l);return`<button data-up="${k}" ${l>2?'disabled':''}>${n} ${'●'.repeat(0)}${l} / 3<small>${l>2?'Full':num(p)}</small></button>`}).join(''):'';
  $('cBuy').innerHTML=own?(save.car===c.id?'<button class="go" data-a="race"><b>Race</b></button>':'<button class="go" data-a="use"><b>Drive this</b></button>'):`<button class="go" data-a="buy" ${save.coins<c.price?'disabled':''}><b>Buy for ${num(c.price)}</b></button>${save.coins<c.price?`<span>${num(c.price-save.coins)} more coins needed</span>`:''}`;
  const pi=save.paint[c.id]??CARS.indexOf(c);$('paints').innerHTML=PAINTS.map((p,i)=>`<button data-paint="${i}" aria-label="${p[0]}" aria-pressed="${i===pi}" style="background:#${p[1].toString(16).padStart(6,'0')}"></button>`).join('');
  $('carList').innerHTML=CARS.map(x=>`<button data-car="${x.id}" aria-pressed="${x.id===view}" class="${save.own.includes(x.id)?'':'lock'}"><b>${x.name}</b><small>${save.own.includes(x.id)?(save.car===x.id?'Your car':'Owned'):num(x.price)+' coins'}</small></button>`).join('');
}
const pingText=()=>net.rtt?`Connection ${Math.round(net.rtt)} ms`:'';
function lobby(){
  document.body.classList.remove('net','guest');const on=!!net.code,pal=!!net.peer;$('lNote').textContent=note||(pal?(net.host?'Your friend is here. Pick a road and start.':'You are in. Your friend picks the road and starts.'):on?'Send the link or the code to your friend, then wait here.':'You and a friend, each on your own computer, with four rivals on the road.');
  $('lOff').hidden=on;$('lRoom').hidden=!on||pal;$('lCodeBig').textContent=net.code;$('lCopy').textContent=invite(net.code)?'Copy link':'Copy code';$('lPick').hidden=!pal;$('lPing').textContent=pal?pingText():'';
  $('lGo').hidden=!(pal&&net.host);$('lGo').disabled=!net.free;if(pal&&!net.free&&net.host)$('lNote').textContent='Your friend is still racing. You can start when they finish.';
  if(pal){const off=net.host?'':'disabled';$('lTracks').innerHTML=TRACKS.map((d,k)=>`<button data-ltrack="${k}" aria-pressed="${k===pick.track}" ${off}><b>${d.name}</b><small>${d.laps?d.laps+' laps':'Sprint'}</small>${routes[k]}</button>`).join('');$('lTiers').innerHTML='<span>Rivals</span>'+TIERS.map((n,k)=>`<button data-ltier="${k}" aria-pressed="${k===pick.tier}" ${off}>${n}</button>`).join('')}
}
function rows(){return race.order.map((c,i)=>{const gap=c.fin?c.fin:race.player.fin+(race.player.prog-c.prog)/60;return`<li class="${c===race.player?'me':race.duel&&c===race.cars[1]?'pal':''}"><span>${i+1}</span><span>${c.name}, ${CARS.find(x=>x.id===c.id).name}</span><span>${race.duel&&!c.fin?'':fmt(Math.max(gap,0))}</span></li>`}).join('')}
/** called again while others are still coming in */
function duelResult(){if(!race?.duel||!race.player.fin)return;const p=race.player,f=race.cars[1],d=f.fin-p.fin;$('rPos').textContent=p.rank===1?'Victory':ord(p.rank)+' place';$('rList').innerHTML=rows();
  $('rDuel').textContent=f.fin?Math.abs(d)<.005?'A dead heat with your friend':d>0?`You beat your friend by ${d.toFixed(2)} s`:`Your friend was ${(-d).toFixed(2)} s faster`:race.alone?'Your friend left the race':'Your friend is still racing';
  $('againBtn').hidden=race.duel!=='host';$('againBtn').disabled=!net.peer||!net.free;$('rWait').textContent=!net.peer?'Your friend is no longer connected.':race.duel==='guest'?'Your friend starts the next race.':''}
function results(){if(race.duel){const p=race.player,place=prize(p.rank);pay={rank:p.rank,st:0,time:p.fin,rows:[[ord(p.rank)+' place',place],...(race.driftPay?[['Drifts and overtakes',race.driftPay]]:[])]};pay.total=pay.rows.reduce((a,b)=>a+b[1],0);save.coins+=pay.total;store()}
  spin=0;show('result');$('rPos').textContent=pay.rank===1?'Victory':ord(pay.rank)+' place';$('rTime').textContent=fmt(pay.time)+(pay.record?', your best time':'');$('rStars').innerHTML='★'.repeat(pay.st)+`<span class="off">${'★'.repeat(3-pay.st)}</span>`;
  $('rPay').innerHTML=pay.rows.map(r=>`<tr><td>${r[0]}</td><td>${num(r[1])}</td></tr>`).join('')+`<tr><td>Coins</td><td>+${num(pay.total)}</td></tr>`;
  $('rList').innerHTML=rows();if(race.duel)return duelResult();
  const n=nextEvent();$('nextBtn').firstChild.textContent=n?'Next race':'Race again';document.querySelector('#result [data-a=retry]').hidden=!n}
function nextEvent(){const i=save.track;if(pay&&pay.st>0){if(i+1<TRACKS.length&&open(i+1)&&!(save.stars[TRACKS[i+1].id+save.tier]))return[i+1,tierOpen(i+1,save.tier)?save.tier:0];for(let k=0;k<3;k++)for(let j=0;j<TRACKS.length;j++)if(open(j)&&tierOpen(j,k)&&!save.stars[TRACKS[j].id+k])return[j,k]}return null}
function settings(){const seg=(n,k,o)=>`<span>${n}</span><span class="seg">${o.map(([v,t])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${String(save[k])===String(v)}">${t}</button>`).join('')}</span>`;$('sets').innerHTML=seg('Sound','sound',[[true,'On'],[false,'Off']])+seg('Music','music',[[true,'On'],[false,'Off']])+seg('Graphics','quality',[['auto','Auto'],['low','Low'],['medium','Medium'],['high','High']]);$('settings').hidden=false}
async function viewCar(id){view=id;garage();await setHero(id);park()}
const ACT={friend:()=>{note='';show('lobby')},host:()=>{note='Opening a race…';pick={track:save.track,tier:0};connect('',me());lobby()},start:hostStart,again:hostStart,lobby:goLobby,leave:goodbye,
  copy:async()=>{const s=invite(net.code)||net.code;let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch{const i=document.createElement('textarea');i.value=s;document.body.append(i);i.select();try{ok=document.execCommand('copy')}catch{}i.remove()}note=ok?'Copied. Send it to your friend, then wait here.':'Could not copy. Read the code to your friend.';lobby()},
  race:startRace,retry:startRace,garage:async()=>{const from=race;clearRace();view=save.car;spin=0;park();show('garage')},home:async()=>{clearRace();await setHero();park();show('home')},quit:async()=>{if(race?.duel)return goodbye();clearRace();park();show('home')},
  pause:()=>{if(state==='race'&&!endT){show('paused');if(!race.duel||race.alone)suspend(true)}},resume:()=>{suspend(false);if(!race.duel||race.alone)last=performance.now();show('race')},settings,closeset:()=>{$('settings').hidden=true},
  next:()=>{const n=nextEvent();if(n){save.track=n[0];save.tier=n[1];store()}startRace()},use:()=>{save.car=view;store();sfx.buy();garage()},buy:()=>{const c=CARS.find(x=>x.id===view);if(save.coins<c.price)return sfx.no();save.coins-=c.price;save.own.push(c.id);save.car=c.id;store();sfx.buy();garage()}};
document.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b||b.disabled||building)return;unlock();const d=b.dataset;sfx.click();
  if(d.a){if(state==='paused'&&d.a!=='settings'&&d.a!=='closeset')suspend(false);ACT[d.a]()}
  else if(d.track){save.track=+d.track;home();store();await openTrack(save.track)}else if(d.ltrack||d.ltier){if(net.host){if(d.ltrack)pick.track=+d.ltrack;else pick.tier=+d.ltier;send({k:'pick',...pick});lobby()}}else if(d.tier){save.tier=+d.tier;store();home()}else if(d.car)viewCar(d.car);
  else if(d.paint){save.paint[view]=+d.paint;store();viewCar(view)}else if(d.up){const c=CARS.find(x=>x.id===view),u=ups(c.id),p=upCost(c,u[d.up]);if(save.coins<p){sfx.no();b.animate([{translate:'-4px'},{translate:'4px'},{translate:0}],120)}else{save.coins-=p;u[d.up]++;store();sfx.buy();garage()}}
  else if(d.set){save[d.set]=d.set==='quality'?d.v:d.v==='true';store();setSound({sound:save.sound,music:save.music});if(d.set==='quality'){save.auto='';level=first();q=LEVELS[level];scale=1;resize();if(!race)await openTrack(save.track,true);else{renderer.shadowMap.enabled=!!q.shadows;world.sun.castShadow=!!q.shadows}}settings()}});
$('lForm').addEventListener('submit',e=>{e.preventDefault();if(!building)join($('lCode').value)});$('friendBtn').hidden=!canNet();
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.code==='Escape')e.target.blur();return}if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)&&state==='race')e.preventDefault();keys[e.code]=true;if(e.repeat||building)return;
  if(e.code==='KeyP'||e.code==='Escape'){if(!$('settings').hidden)ACT.closeset();else if(state==='race')ACT.pause();else if(state==='paused')ACT.resume();else if(state==='garage')ACT.home();else if(state==='lobby')goodbye()}else if(e.code==='KeyR'&&(state==='race'||state==='result'))startRace();else if(e.code==='KeyC'&&state==='race')camMode=(camMode+1)%3;else if(e.code==='KeyM'){save.sound=!save.sound;store();setSound({sound:save.sound})}});
addEventListener('keyup',e=>keys[e.code]=false);const release=()=>{for(const k in keys)keys[k]=false;for(const k in touch)touch[k]=false;document.querySelectorAll('#touch .on').forEach(b=>b.classList.remove('on'));if(state==='race'&&(!race?.duel||race.alone))ACT.pause()};addEventListener('blur',release);document.addEventListener('visibilitychange',()=>document.hidden&&release());
const touchOn=()=>document.body.classList.add('hasTouch');if(coarse)touchOn();addEventListener('touchstart',()=>{if(!document.body.classList.contains('hasTouch')){touchOn();if(state==='race')$('touch').hidden=false}},{passive:true});
for(const b of document.querySelectorAll('#touch [data-k]')){const f=v=>ev=>{ev.preventDefault();touch[b.dataset.k]=v;b.classList.toggle('on',v)};b.addEventListener('pointerdown',ev=>{f(true)(ev);try{b.setPointerCapture(ev.pointerId)}catch{}});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,f(false))}
$('garage').addEventListener('pointerdown',e=>{if(e.target===$('garage'))drag=e.clientX});addEventListener('pointermove',e=>{if(drag!==null){spin-=(e.clientX-drag)*.008;drag=e.clientX}});addEventListener('pointerup',()=>drag=null);addEventListener('contextmenu',e=>e.preventDefault());
/*TEST*/
boot().catch(e=>{console.error(e);$('loadT').textContent='The game could not start: '+e.message});
