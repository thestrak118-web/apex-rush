// Racing a friend: a thin line to the race server, which only passes messages between two players in a room.
// Texts that start with "!" are for or from the server itself, everything else goes to the friend as JSON.
const VERSION=1,now=()=>performance.now();
/** the address is built in (build.mjs, APEX_SERVER) or given by our own server in a meta tag; without one the mode stays hidden */
const address=()=>{const m=document.querySelector('meta[name=race-server]')?.content;if(m)return new URL(m,location.href).href.replace(/^http/,'ws');return __SERVER__};
export const canNet=()=>!!address(),invite=code=>document.querySelector('meta[name=race-server]')?location.origin+location.pathname+'?room='+code:'';
export const net={host:false,code:'',peer:null,rtt:0,off:0,round:0,free:true,swap:240e3};
let ws=null,on={},pings=[],timer=0,watch=0,seat=null,queue=[],born=0,heard=0,alone=0,moving=false;
export const listen=h=>{on=h};
/** a car report that cannot go out now is worthless later, but everything else waits for the connection to come back */
export const send=m=>{if(net.peer===null)return;const s=JSON.stringify(m);if(ws?.readyState===1)ws.send(s);else if(!['s','p','q','rtt'].includes(m.k)&&queue.length<40)queue.push(s)};
export const hostNow=()=>now()+net.off;
function reset(){clearInterval(timer);clearInterval(watch);Object.assign(net,{host:false,code:'',peer:null,rtt:0,off:0,free:true});pings=[];queue=[];seat=null;moving=false}
function drop(w,bye){if(!w)return;w.onopen=w.onclose=w.onmessage=w.onerror=null;try{if(bye&&w.readyState===1)w.send('!bye');w.close()}catch{}}
export function leave(){const w=ws;ws=null;reset();drop(w,true)}
const quit=why=>{leave();on.fail(why)};
function friendLeft(){net.peer=null;net.free=true;clearInterval(timer);alone=now();if(!net.host)leave();on.left()}
/** opens a socket and says hello with one command; ok(w) gets it once the server has answered that command */
function dial(hello,ok,no){let w,done=false;const end=why=>{if(done)return;done=true;clearTimeout(slow);drop(w);no(why)},slow=setTimeout(()=>end('offline'),9000);
  try{w=new WebSocket(address())}catch{return end('offline')}w.onopen=()=>w.send(hello);w.onclose=()=>end('offline');
  w.onmessage=e=>{const[c,x,y]=String(e.data).slice(1).split(' ');if(c==='no')return end(x);if(!['room','joined','again'].includes(c))return;done=true;clearTimeout(slow);w.onmessage=e=>{if(seat)hear(String(e.data),w)};ok(w,x,y)}}
function take(w){ws=w;born=now();w.onclose=()=>{if(ws!==w)return;ws=null;back(now()+11e3,250)}}
/** the connection broke: come back to the same seat within the time the server keeps it */
function back(until,pause){const s=seat;if(!s||moving)return;moving=true;dial(`!back ${net.code} ${s.side} ${s.key}`,w=>{moving=false;if(seat!==s)return drop(w);take(w);for(const q of queue.splice(0))w.send(q)},why=>{moving=false;if(seat!==s)return;if(why==='gone'||now()+pause>until)return quit('lost');setTimeout(()=>seat===s&&!ws&&back(until,pause*1.6),pause)})}
/** some hosts cut every connection after five minutes, so move to a fresh one in good time; the old one listens on for a moment */
function renew(){const s=seat,old=ws;moving=true;dial(`!back ${net.code} ${s.side} ${s.key}`,w=>{moving=false;if(seat!==s)return drop(w);take(w);if(old){old.onclose=null;setTimeout(()=>drop(old),3000)}},()=>{moving=false;if(!ws&&seat===s)back(now()+11e3,250)})}
function check(){const t=now();if(!seat)return;if(net.peer!==null){if(t-heard>(net.free?150e3:25e3))return friendLeft()}else if(t-alone>20*60e3)return quit('idle');if(ws&&!moving&&t-born>net.swap)renew()}
const hi=me=>{net.peer={};heard=now();send({k:'hi',v:VERSION,...me})};
/** code '' opens a new room, otherwise joins that one; me = {car,paint} as numbers */
export function connect(code,me){
  leave();const mine={side:code?'g':'h',key:'',me};net.host=!code;seat=mine;
  dial(code?'!join '+code:'!new',(w,c,key)=>{if(seat!==mine)return drop(w,true);mine.key=key;net.code=c;alone=heard=now();take(w);watch=setInterval(check,1000);if(net.host)on.room();else hi(me)},why=>{if(seat===mine)quit(why)})}
function hear(s,w){
  if(s[0]==='!'){if(w!==ws)return;if(s==='!peer')hi(seat.me);else if(s==='!left'&&(net.peer!==null||!net.host))friendLeft();return}
  let m;try{m=JSON.parse(s)}catch{return}if(!m||typeof m!=='object'||net.peer===null)return;heard=now();
  if(m.k==='hi'){if(m.v!==VERSION)return quit('version');net.peer={car:m.car|0,paint:m.paint|0};if(!net.host){clearInterval(timer);const p=()=>send({k:'p',a:now()});p();timer=setInterval(p,1000);for(let i=1;i<5;i++)setTimeout(p,i*150)}on.peer()}
  else if(m.k==='p')send({k:'q',a:m.a,b:now()});
  // The quickest answer tells the most about how the two clocks differ.
  else if(m.k==='q'){const t=now(),r=t-m.a;if(!(r>=0&&r<9000&&Number.isFinite(m.b)))return;pings.push([r,m.b-(m.a+t)/2]);if(pings.length>12)pings.shift();const b=[...pings].sort((x,y)=>x[0]-y[0])[0];net.rtt=b[0];net.off=b[1];send({k:'rtt',v:Math.round(b[0])});on.ping()}
  else if(m.k==='rtt'){net.rtt=Math.min(9999,Math.max(0,+m.v||0));on.ping()}
  else on.msg(m)}
