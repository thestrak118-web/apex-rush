// Rooms for two friends over WebSocket (RFC 6455, short text messages). Used by server.mjs (own computer) and api/ws.js (Vercel).
// Texts that start with "!" are commands, everything else goes to the friend untouched.
// On Vercel the two friends can land on different copies of this program and every connection is cut after some minutes, so
//  - a room is only two entries in a store (memory, or Redis when REDIS_URL is set) that say where each player is connected now;
//  - a player who drops has GRACE ms to come back with the secret key of the seat.
import crypto from 'node:crypto';import {redis} from './redis.mjs';
const ABC='BCDFGHJKMNPQRTVWXZ346789',MAX_TEXT=2000,LIFE=1800,env=process.env,GRACE=+(env.GRACE||12000),[LAG,JIT]=(env.LAG||'0,0').split(',').map(Number);
const MAX_ROOMS=400,MAX_IP=40,ME=crypto.randomBytes(6).toString('hex');
function memory(){const m=new Map(),live=k=>{const e=m.get(k);if(e&&e.until<Date.now()){m.delete(k);return}return e};
  return{shared:false,async claim(k,v){if(live(k)||m.size>MAX_ROOMS*2)return false;m.set(k,{v,until:Date.now()+LIFE*1e3});return true},async get(k){return live(k)?.v??null},async put(k,v){m.set(k,{v,until:Date.now()+LIFE*1e3})},async del(...k){k.forEach(x=>m.delete(x))},async post(){},rooms:()=>[...m.keys()].filter(k=>k.endsWith(':h')&&live(k)).length}}
function remote(url,got){const q=redis(url);redis(url,{hello:[['SUBSCRIBE','apex:i:'+ME]],push:got});const K=k=>'apex:'+k;
  return{shared:true,async claim(k,v){return await q('SET',K(k),v,'EX',LIFE,'NX')==='OK'},get:k=>q('GET',K(k)),put:(k,v)=>q('SET',K(k),v,'EX',LIFE),del:(...k)=>q('DEL',...k.map(K)),post:(to,s)=>q('PUBLISH','apex:i:'+to,s),rooms:()=>-1}}
// With a memory store on Vercel every copy knows only its own rooms, so "not here" does not mean "nowhere": the page then asks other copies.
export function attach(server,{proxy=false}={}){
  const conns=new Map(),perIp=new Map();let store=null,num=0;
  // the first connection opens the store, so an idle copy holds nothing open
  const S=()=>store||=(env.REDIS_URL||env.KV_URL)?remote(env.REDIS_URL||env.KV_URL,s=>{const[id,kind,...r]=s.split('\n');hand(id,kind,r.join('\n'))}):memory();
  /** something for connection "copy.number": m = message, a = friend moved to another connection, j = friend joined, x = friend left */
  const post=(at,kind,text='')=>{if(!at)return;const[copy,id]=at.split('.');if(copy===ME)hand(id,kind,text);else S().post(copy,id+'\n'+kind+'\n'+text).catch(()=>{})};
  function hand(id,kind,text){const c=conns.get(id);if(!c)return;if(kind==='m')c.text(text);else if(kind==='a')c.pal=text;else if(kind==='j'){c.pal=text;c.text('!peer')}else if(kind==='x'){c.pal='';c.text('!left');if(c.seat?.side==='g')c.seat=null}}
  const none=()=>'!no none'+(S().shared||!env.VERCEL?' sure':'');
  const sit=(c,code,side,key)=>{c.seat={code,side,key};c.at=ME+'.'+c.id;return key+'|'+c.at},part=v=>{const i=v?v.indexOf('|'):-1;return i<0?[null,'']:[v.slice(0,i),v.slice(i+1)]};
  async function command(c,s){const[k,x='',y='']=s.slice(1).split(' '),code=x.toUpperCase(),st=S();
    if(k==='bye')return leave(c);if(c.seat||c.busy)return;c.busy=true;
    try{
      if(k==='find'){if(/^[A-Z0-9]{5}$/.test(code)&&await st.get(code+':h'))return c.text('!here');c.text(none());if(++c.miss>4)c.end()}
      // a host who waits alone may ask for the old code again, so that the link already sent stays good
      else if(k==='new'){const key=crypto.randomBytes(9).toString('hex');for(let i=0;i<7;i++){let n=i===0&&/^[A-Z0-9]{5}$/.test(code)?code:'';if(!n)for(let j=0;j<5;j++)n+=ABC[crypto.randomInt(ABC.length)];const v=sit(c,n,'h',key);if(await st.claim(n+':h',v))return c.text(`!room ${n} ${key}`);c.seat=null}c.text('!no busy')}
      else if(k==='join'&&/^[A-Z0-9]{5}$/.test(code)){const h=await st.get(code+':h');if(!h){c.text(none());if(++c.miss>4)c.end();return}
        const key=crypto.randomBytes(9).toString('hex'),v=sit(c,code,'g',key);if(!await st.claim(code+':g',v)){c.seat=null;return c.text('!no full')}c.pal=part(h)[1];c.text(`!joined ${code} ${key}`);post(c.pal,'j',c.at)}
      else if(k==='back'){const[,code,side,key]=/^!back ([A-Z0-9]{5}) ([hg]) ([0-9a-f]{18})$/.exec(s)||[],old=code&&part(await st.get(code+':'+side));if(!old||old[0]!==key){c.text('!no gone');if(++c.miss>4)c.end();return}
        // Write the new place first, then read the friend's: if both move at once, at least one of them finds the other.
        await st.put(code+':'+side,sit(c,code,side,key));c.pal=part(await st.get(code+':'+(side==='h'?'g':'h')))[1];c.text('!again '+(c.pal?1:0));post(c.pal,'a',c.at)}
      else if(k==='join')c.text(none());
    }catch(e){console.error('rooms:',e.message);c.seat=null;c.text('!no busy')}finally{c.busy=false}}
  /** free the seat, unless the player already sits on a newer connection */
  async function leave(c){const t=c.seat;if(!t)return;c.seat=null;const st=S(),k=t.code+':'+t.side;try{if(part(await st.get(k))[1]!==c.at)return;const pal=part(await st.get(t.code+':'+(t.side==='h'?'g':'h')))[1];await st.del(k,...(t.side==='h'?[t.code+':g']:[]));post(pal,'x')}catch{}}
  function gone(c,now){if(!conns.delete(c.id))return;const n=perIp.get(c.ip)-1;n>0?perIp.set(c.ip,n):perIp.delete(c.ip);if(c.seat)now?leave(c):setTimeout(()=>leave(c),GRACE)}
  server.on('upgrade',(q,sock,head)=>{
    const key=q.headers['sec-websocket-key'],ip=(proxy&&String(q.headers['x-forwarded-for']||'').split(',').pop().trim())||sock.remoteAddress||'?';
    const no=s=>{sock.end(`HTTP/1.1 ${s}\r\nConnection: close\r\n\r\n`)};sock.on('error',()=>sock.destroy());
    if(!/\/ws$/.test(q.url.split('?')[0])||!key||(q.headers.upgrade||'').toLowerCase()!=='websocket')return no('400 Bad Request');if((perIp.get(ip)||0)>=MAX_IP)return no('429 Too Many Requests');
    sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(key+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');sock.setNoDelay?.(true);sock.setTimeout?.(0);
    const c={id:String(++num),ip,seat:null,pal:'',at:'',busy:false,miss:0,seen:Date.now(),left:120,over:0,was:Date.now(),
      frame(op,b){if(sock.destroyed||sock.writableEnded)return;const n=b.length;sock.write(Buffer.concat([n<126?Buffer.from([0x80|op,n]):Buffer.from([0x80|op,126,n>>8,n&255]),b]))},
      text(s){if(sock.writableLength<65536)c.frame(1,Buffer.from(s))},end(now=true){c.frame(8,Buffer.from([3,232]));sock.end();setTimeout(()=>sock.destroy(),2000).unref();gone(c,now)}};
    conns.set(c.id,c);perIp.set(ip,(perIp.get(ip)||0)+1);sock.on('close',()=>gone(c,false));sock.on('end',()=>{sock.end();gone(c,false)});
    let buf=Buffer.alloc(0),due=0;
    // About 60 messages a second pass. What is more is dropped: after a break in the line everything that waited comes in one go, the reports are stale by then and important messages are sent again. Only who never stops is cut off.
    const take=s=>{const t=Date.now(),d=t-c.was;c.left=Math.min(120,c.left+d*.06);c.over=Math.max(0,c.over-d*.01);c.was=t;if(c.left<1){if(++c.over>600)c.end(false);return}c.left--;
      if(s[0]==='!')return command(c,s);if(!c.seat||!c.pal)return;if(!LAG)return post(c.pal,'m',s);due=Math.max(due,t+LAG+Math.random()*JIT);setTimeout(()=>post(c.pal,'m',s),due-t)};
    const read=d=>{buf=buf.length?Buffer.concat([buf,d]):d;c.seen=Date.now();
      while(buf.length>=2&&conns.has(c.id)){const op=buf[0]&15,fin=buf[0]&128;let n=buf[1]&127,i=2;if(!(buf[1]&128)||!fin||n===127||![1,8,9,10].includes(op))return c.end();if(n===126){if(buf.length<4)return;n=buf.readUInt16BE(2);i=4}if(n>MAX_TEXT)return c.end();if(buf.length<i+4+n)return;
        const k=buf.subarray(i,i+4),b=Buffer.from(buf.subarray(i+4,i+4+n));for(let j=0;j<n;j++)b[j]^=k[j&3];buf=buf.subarray(i+4+n);
        if(op===8)return c.end(n>1&&b.readUInt16BE(0)===1001); // 1001: the page was closed
        if(op===9)c.frame(10,b);else if(op===1)take(b.toString())}};
    sock.on('data',read);if(head?.length)read(head)});
  setInterval(()=>{const t=Date.now();for(const c of conns.values()){if(t-c.seen>50e3)c.end(false);else{c.frame(9,Buffer.alloc(0));if(c.seat&&t-(c.kept||c.seen)>300e3){c.kept=t;S().put(c.seat.code+':'+c.seat.side,c.seat.key+'|'+c.at).catch(()=>{})}c.kept||=t}}},15e3).unref();
  return{info:()=>({ok:true,shared:S().shared,players:conns.size,rooms:S().rooms()}),cut(){for(const c of conns.values())c.end(false)}};
}
