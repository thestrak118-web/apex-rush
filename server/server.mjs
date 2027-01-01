// Apex Rush race server. Gives out the game and passes messages between two friends in a room. Needs only Node, no packages.
//   node server/server.mjs            only this computer, http://127.0.0.1:8123
//   HOST=0.0.0.0 node server/server.mjs   everybody on the same Wi-Fi can open it
// PORT, ROOT (folder with the game), PROXY=1 (behind nginx: take the visitor's address from X-Forwarded-For), LAG=ms,jitter (tests only)
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import zlib from 'node:zlib';import {fileURLToPath} from 'node:url';
const PORT=+(process.env.PORT??8123),HOST=process.env.HOST||'127.0.0.1',ROOT=process.env.ROOT||path.join(path.dirname(fileURLToPath(import.meta.url)),'../public'),[LAG,JIT]=(process.env.LAG||'0,0').split(',').map(Number);
const MAX_ROOMS=400,MAX_IP=12,MAX_TEXT=2000,WAIT=20*60e3,ABC='BCDFGHJKMNPQRTVWXZ346789';
// ---------- files: read once, so a request can only ever name a file from this list ----------
const MIME={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png',webp:'image/webp',woff2:'font/woff2'},files=new Map();
(function walk(d,p){for(const f of fs.readdirSync(d,{withFileTypes:true})){if(f.isDirectory()){walk(path.join(d,f.name),p+f.name+'/');continue}if(!f.isFile())continue;let b=fs.readFileSync(path.join(d,f.name));const x=f.name.split('.').pop();if(x==='html')b=Buffer.from(b.toString().replace('<head>','<head><meta name="race-server" content="ws">'));files.set(p+f.name,{b,z:/^(html|js|css)$/.test(x)?zlib.gzipSync(b):null,type:MIME[x]||'application/octet-stream',keep:p.startsWith('a/')})}})(ROOT,'');
const server=http.createServer((q,r)=>{
  const u=q.url.split('?')[0].replace(/^\/+/,'')||'index.html',f=files.get(u);r.setHeader('X-Content-Type-Options','nosniff');
  if(u==='health'){r.end(JSON.stringify({rooms:rooms.size,players:all.size}));return}
  if(!f||q.method!=='GET'&&q.method!=='HEAD'){r.writeHead(f?405:404,{'Content-Type':'text/plain'});r.end(f?'Method not allowed':'Not found');return}
  const z=f.z&&/\bgzip\b/.test(q.headers['accept-encoding']||''),b=z?f.z:f.b,h={'Content-Type':f.type,'Content-Length':b.length,'Cache-Control':f.keep?'public, max-age=31536000, immutable':'no-cache',Vary:'Accept-Encoding'};if(z)h['Content-Encoding']='gzip';r.writeHead(200,h);r.end(q.method==='HEAD'?undefined:b)});
// ---------- rooms ----------
const rooms=new Map(),all=new Set(),perIp=new Map();
const code=()=>{for(;;){let c='';for(let i=0;i<5;i++)c+=ABC[crypto.randomInt(ABC.length)];if(!rooms.has(c))return c}};
const other=c=>c.room&&(c.room.host===c?c.room.guest:c.room.host);
function command(c,s){const[k,x='']=s.slice(1).split(' ');if(c.room)return;
  if(k==='new'){if(rooms.size>=MAX_ROOMS)return c.text('!no busy');const r={code:code(),host:c,guest:null,since:Date.now()};rooms.set(r.code,r);c.room=r;c.text('!room '+r.code)}
  else if(k==='join'){const r=rooms.get(x.toUpperCase());if(!r||r.guest){c.text(r?'!no full':'!no none');if(++c.miss>4)c.end();return}r.guest=c;c.room=r;c.text('!joined '+r.code);r.host.text('!peer')}}
function gone(c){if(!all.delete(c))return;const n=perIp.get(c.ip)-1;n>0?perIp.set(c.ip,n):perIp.delete(c.ip);const r=c.room,o=other(c);c.room=null;if(!r)return;if(r.host===c){rooms.delete(r.code);if(o)o.room=null}else{r.guest=null;r.since=Date.now()}o?.text('!left')}
// ---------- WebSocket (RFC 6455, short text messages only) ----------
server.on('upgrade',(q,sock,head)=>{
  const key=q.headers['sec-websocket-key'],ip=(process.env.PROXY&&String(q.headers['x-forwarded-for']||'').split(',').pop().trim())||sock.remoteAddress;
  const no=s=>{sock.end(`HTTP/1.1 ${s}\r\nConnection: close\r\n\r\n`)};sock.on('error',()=>sock.destroy());
  if(!/\/ws$/.test(q.url.split('?')[0])||!key||(q.headers.upgrade||'').toLowerCase()!=='websocket')return no('400 Bad Request');if((perIp.get(ip)||0)>=MAX_IP)return no('429 Too Many Requests');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(key+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');sock.setNoDelay(true);sock.setTimeout(0);
  const c={ip,room:null,miss:0,seen:Date.now(),room_:0,left:120,at:Date.now(),frame(op,b){if(sock.destroyed)return;const n=b.length,h=n<126?Buffer.from([0x80|op,n]):Buffer.from([0x80|op,126,n>>8,n&255]);sock.write(Buffer.concat([h,b]))},text(s){if(sock.writableLength<65536)c.frame(1,Buffer.from(s))},end(){c.frame(8,Buffer.from([3,232]));sock.end();setTimeout(()=>sock.destroy(),2000).unref();gone(c)}};
  all.add(c);perIp.set(ip,(perIp.get(ip)||0)+1);sock.on('close',()=>gone(c));sock.on('end',()=>{sock.end();gone(c)});
  let buf=Buffer.alloc(0),due=0;
  const take=s=>{const t=Date.now();c.left=Math.min(120,c.left+(t-c.at)*.06);c.at=t;if(--c.left<0)return c.end(); // about 60 messages a second
    if(s[0]==='!')return command(c,s);const o=other(c);if(!o)return;if(!LAG)return o.text(s);due=Math.max(due,t+LAG+Math.random()*JIT);setTimeout(()=>o.text(s),due-t)};
  const read=d=>{buf=buf.length?Buffer.concat([buf,d]):d;c.seen=Date.now();
    while(buf.length>=2&&all.has(c)){const op=buf[0]&15,fin=buf[0]&128;let n=buf[1]&127,i=2;if(!(buf[1]&128)||!fin||n===127||![1,8,9,10].includes(op))return c.end();if(n===126){if(buf.length<4)return;n=buf.readUInt16BE(2);i=4}if(n>MAX_TEXT)return c.end();if(buf.length<i+4+n)return;
      const k=buf.subarray(i,i+4),b=Buffer.from(buf.subarray(i+4,i+4+n));for(let j=0;j<n;j++)b[j]^=k[j&3];buf=buf.subarray(i+4+n);if(op===8)return c.end();if(op===9)c.frame(10,b);else if(op===1)take(b.toString())}};
  sock.on('data',read);if(head.length)read(head)});
setInterval(()=>{const t=Date.now();for(const c of all){if(t-c.seen>50e3||c.room&&!c.room.guest&&t-c.room.since>WAIT)c.end();else c.frame(9,Buffer.alloc(0))}},15e3).unref();
server.listen(PORT,HOST,()=>console.log(`Apex Rush: http://${HOST}:${server.address().port}`));
