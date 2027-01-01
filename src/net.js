// Racing a friend: a thin line to the race server, which only passes messages between two players in a room.
// Texts that start with "!" are for or from the server itself, everything else goes to the friend as JSON.
const VERSION=1,now=()=>performance.now();
/** the address is built in (build.mjs, APEX_SERVER) or given by our own server in a meta tag; without one the mode stays hidden */
const address=()=>{const m=document.querySelector('meta[name=race-server]')?.content;if(m)return new URL(m,location.href).href.replace(/^http/,'ws');return __SERVER__};
export const canNet=()=>!!address(),invite=code=>document.querySelector('meta[name=race-server]')?location.origin+location.pathname+'?room='+code:'';
export const net={host:false,code:'',peer:null,rtt:0,off:0,round:0,free:true};
let ws=null,on={},pings=[],timer=0;
export const listen=h=>{on=h};
export const send=m=>{if(ws?.readyState===1&&net.peer!==null)ws.send(JSON.stringify(m))};
export const hostNow=()=>now()+net.off;
function reset(){clearInterval(timer);Object.assign(net,{host:false,code:'',peer:null,rtt:0,off:0,free:true});pings=[]}
export function leave(){const w=ws;ws=null;reset();if(w){w.onclose=w.onmessage=w.onerror=null;w.close()}}
/** code '' opens a new room, otherwise joins that one; me = {car,paint} as numbers */
export function connect(code,me){
  leave();net.host=!code;let w;try{w=new WebSocket(address())}catch{return on.fail('offline')}ws=w;
  const slow=setTimeout(()=>{if(ws===w&&w.readyState!==1){leave();on.fail('offline')}},9000);
  w.onopen=()=>{clearTimeout(slow);w.send(code?'!join '+code:'!new')};
  w.onclose=()=>{clearTimeout(slow);if(ws!==w)return;const had=net.peer!==null||net.code;ws=null;reset();on.fail(had?'lost':'offline')};
  const hi=()=>{net.peer={};send({k:'hi',v:VERSION,...me})};
  w.onmessage=e=>{const s=String(e.data);
    if(s[0]==='!'){const[c,x]=s.slice(1).split(' ');if(c==='room'){net.code=x;on.room()}else if(c==='joined'){net.code=x;hi()}else if(c==='peer')hi();else if(c==='left'){net.peer=null;net.free=true;clearInterval(timer);if(!net.host){leave()}on.left()}else if(c==='no'){leave();on.fail(x)}return}
    let m;try{m=JSON.parse(s)}catch{return}if(!m||typeof m!=='object')return;
    if(m.k==='hi'){if(m.v!==VERSION){leave();return on.fail('version')}net.peer={car:m.car|0,paint:m.paint|0};if(!net.host){clearInterval(timer);const p=()=>send({k:'p',a:now()});p();timer=setInterval(p,1000);for(let i=1;i<5;i++)setTimeout(p,i*150)}on.peer()}
    else if(m.k==='p')send({k:'q',a:m.a,b:now()});
    // The quickest answer tells the most about how the two clocks differ.
    else if(m.k==='q'){const t=now(),r=t-m.a;if(!(r>=0&&r<9000&&Number.isFinite(m.b)))return;pings.push([r,m.b-(m.a+t)/2]);if(pings.length>12)pings.shift();const b=[...pings].sort((x,y)=>x[0]-y[0])[0];net.rtt=b[0];net.off=b[1];send({k:'rtt',v:Math.round(b[0])});on.ping()}
    else if(m.k==='rtt'){net.rtt=Math.min(9999,Math.max(0,+m.v||0));on.ping()}
    else on.msg(m)};
}
