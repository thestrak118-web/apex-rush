// Racing a friend: a thin line to the race server, which only passes messages between two players in a room.
// Texts that start with "!" are for or from the server itself, everything else goes to the friend as JSON.
const VERSION=2,now=()=>performance.now();
/** the address is built in (build.mjs, APEX_SERVER) or given by our own server in a meta tag; without one the mode stays hidden */
const address=()=>{const m=document.querySelector('meta[name=race-server]')?.content;if(m)return new URL(m,location.href).href.replace(/^http/,'ws');return __SERVER__};
export const canNet=()=>!!address(),invite=code=>{const m=document.querySelector('meta[name=race-server]');return m?(m.dataset.page||location.origin+location.pathname)+'?room='+code:''};
export const net={host:false,code:'',peer:null,rtt:0,off:0,round:0,free:true,swap:240e3};
let ws=null,on={},pings=[],timer=0,watch=0,seat=null,out=[],sent=0,stream=0,from=0,got=0,old=new Set(),born=0,heard=0,alone=0,moving=false;
export const listen=h=>{on=h};
const FAST=['s','p','q','rtt','ok','out'],put=m=>{if(ws?.readyState===1)ws.send(JSON.stringify(m))};
/** A car report that is lost is worthless later. Everything else is numbered and sent again until the friend confirms it, because a connection can break with a message on the way. */
export const send=m=>{if(net.peer===null)return;if(FAST.includes(m.k))return put(m);if(out.length>60)return;m={...m,i:stream,n:++sent};out.push(m);put(m)};
/** true when this message is the next one in line; repeats and messages from an earlier friend are dropped */
function inLine(m){if(m.i!==from){if(m.n!==1||old.has(m.i))return false;old.add(from=m.i);got=0}const next=m.n===got+1;if(next)got++;put({k:'ok',i:from,n:got});return next}
export const hostNow=()=>now()+net.off;
/** ms since the friend was last heard */
export const quiet=()=>now()-heard;
function reset(){clearInterval(timer);clearInterval(watch);Object.assign(net,{host:false,code:'',peer:null,rtt:0,off:0,free:true});pings=[];out=[];from=0;old.clear();seat=null;moving=false}
function drop(w,bye){if(!w)return;w.onopen=w.onclose=w.onmessage=w.onerror=null;try{if(bye&&w.readyState===1)w.send('!bye');w.close()}catch{}}
export function leave(){const w=ws;ws=null;reset();drop(w,true)}
const quit=why=>{leave();on.fail(why)};
function friendLeft(){net.peer=null;net.free=true;clearInterval(timer);alone=now();if(!net.host)leave();on.left()}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/** opens a socket; fails with ['no','offline'] */
const open=(ms=9000)=>new Promise((ok,no)=>{let w;const bad=()=>{clearTimeout(slow);drop(w);no(['no','offline'])},slow=setTimeout(bad,ms);try{w=new WebSocket(address())}catch{return bad()}w.onopen=()=>{clearTimeout(slow);ok(w)};w.onclose=bad});
/** sends one command and gives back the answer as words; from a yes on, the socket belongs to the room */
const ask=(w,cmd)=>new Promise(ok=>{const end=a=>{clearTimeout(slow);ok(a)},slow=setTimeout(()=>end(['no','offline']),9000);w.onclose=()=>end(['no','offline']);
  w.onmessage=e=>{const a=String(e.data).slice(1).split(' ');if(['room','joined','again'].includes(a[0]))w.onmessage=e=>{if(seat)hear(String(e.data),w)};else w.onmessage=null;end(a)};w.send(cmd)});
/** The race server may run as several copies that do not know each other's rooms, and nobody can choose the copy. So knock on several doors at once, in waves, until one has the room.
 * The next wave does not wait for doors that stay silent: after a break in the line a fresh knock gets through sooner than an old one. */
const find=(code,ms,wanted,slow)=>new Promise((ok,no)=>{
  const until=now()+ms;let done=false,busy=0,dead=true;const end=(f,x)=>{if(!done){done=true;f(x)}};
  const knock=async()=>{busy++;try{const w=await open(slow),a=done?['no','late']:await ask(w,'!find '+code);if(a[0]==='here'&&!done)return end(ok,w);drop(w);if(a[1]!=='offline')dead=false;if(a[2]==='sure')end(no,'none')}catch{}finally{busy--}};
  (async()=>{for(let n=2;;n=Math.min(n+2,6)){for(let i=0;i<n&&busy<12;i++)knock();const t=now();while(!done&&busy&&now()-t<1500)await sleep(50);if(done)return;if(now()>until||!wanted())return end(no,dead?'offline':'none');await sleep(250)}})()});
let mate=false;
/** the friend may have come or gone while we changed the connection */
function back2(w){take(w);if(mate&&net.peer===null)hi(seat.me);else if(!mate&&net.peer!==null)friendLeft()}
function take(w){ws=w;born=now();w.onclose=()=>{if(ws!==w)return;ws=null;back()};out.forEach(put)}
/** sit down again on the same seat over a new connection */
async function resit(s,ms){const w=await find(net.code,ms,()=>seat===s,5000);if(seat!==s){drop(w);throw'gone'}const a=await ask(w,`!back ${net.code} ${s.side} ${s.key}`);if(a[0]!=='again'||seat!==s){drop(w);throw a[1]==='offline'?'offline':'gone'}mate=a[1]==='1';return w}
/** the connection broke: come back within the time the server keeps the seat */
async function back(){
  const s=seat,until=now()+11e3;if(!s||moving)return;moving=true;
  while(seat===s&&!ws){try{const w=await resit(s,Math.max(0,until-now()-1500));moving=false;return back2(w)}catch(why){if(seat!==s)return;if(why==='gone'||now()>until-600)break;await sleep(300)}}
  if(seat!==s)return;
  if(net.host&&net.peer===null)try{const w=await open(),a=await ask(w,'!new '+net.code);if(seat===s&&a[0]==='room'){s.key=a[2];net.code=a[1];moving=false;take(w);return on.room()}drop(w,true)}catch{}
  if(seat===s){moving=false;quit('lost')}
}
/** some hosts cut every connection after five minutes, so move to a fresh one in good time; the old one listens on for a moment */
async function renew(){const s=seat,last=ws;moving=true;try{const w=await resit(s,8000);moving=false;back2(w);if(last){last.onclose=null;setTimeout(()=>drop(last),3000)}}catch{if(seat!==s)return;moving=false;if(!ws)back()}}
function check(){const t=now();if(!seat)return;if(net.peer!==null)out.forEach(put);if(net.peer!==null){if(t-heard>(net.free?150e3:25e3))return friendLeft()}else if(t-alone>20*60e3)return quit('idle');if(!ws||moving)return;
  // Silence in the middle of a race: the line may be dead without anybody being told. A new one works as soon as the network is back, the old one only seconds later.
  if(t-born>net.swap*(net.host?1:.8)||!net.free&&net.peer!==null&&t-Math.max(heard,born)>2500)renew()}
const hi=me=>{net.peer={};heard=now();out=[];sent=0;stream=1+Math.floor(Math.random()*1e9);send({k:'hi',v:VERSION,...me})};
/** code '' opens a new room, otherwise joins that one; me = {car,paint} as numbers */
export async function connect(code,me){
  leave();const mine={side:code?'g':'h',key:'',me};net.host=!code;seat=mine;
  try{const w=code?await find(code,14e3,()=>seat===mine):await open();if(seat!==mine)return drop(w);
    const a=await ask(w,code?'!join '+code:'!new');if(seat!==mine)return drop(w,true);if(a[0]==='no'){drop(w);return quit(a[1])}
    mine.key=a[2];net.code=a[1];alone=heard=now();take(w);watch=setInterval(check,700);if(net.host)on.room();else hi(me)
  }catch(e){if(seat===mine)quit(Array.isArray(e)?e[1]:String(e))}}
function hear(s,w){
  if(s[0]==='!'){if(w!==ws)return;if(s==='!peer')hi(seat.me);else if(s==='!left'&&(net.peer!==null||!net.host))friendLeft();return}
  let m;try{m=JSON.parse(s)}catch{return}if(!m||typeof m!=='object')return;
  // we gave this friend up, but the page over there has only slept and drives on: tell it
  if(net.peer===null){if(net.host&&m.k==='p')put({k:'out'});return}if(m.k==='out'){if(!net.host)friendLeft();return}heard=now();
  if(m.k==='ok'){if(m.i===stream)out=out.filter(x=>x.n>m.n);return}if(!FAST.includes(m.k)&&!inLine(m))return;
  if(m.k==='hi'){if(m.v!==VERSION)return quit('version');net.peer={car:m.car|0,paint:m.paint|0};if(!net.host){clearInterval(timer);const p=()=>send({k:'p',a:now()});p();timer=setInterval(p,1000);for(let i=1;i<5;i++)setTimeout(p,i*150)}on.peer()}
  else if(m.k==='p')send({k:'q',a:m.a,b:now()});
  // The quickest answer tells the most about how the two clocks differ.
  else if(m.k==='q'){const t=now(),r=t-m.a,o=m.b-(m.a+t)/2;if(!(r>=0&&r<9000&&Number.isFinite(m.b)))return;
    if(pings.length&&Math.abs(o-net.off)>(r+net.rtt)/2+50)pings=[]; // more than the delay can explain: one of the computers slept, so the old answers are wrong
    pings.push([r,o]);if(pings.length>12)pings.shift();const b=[...pings].sort((x,y)=>x[0]-y[0])[0];net.rtt=b[0];net.off=b[1];send({k:'rtt',v:Math.round(b[0])});on.ping()}
  else if(m.k==='rtt'){net.rtt=Math.min(9999,Math.max(0,+m.v||0));on.ping()}
  else on.msg(m)}
