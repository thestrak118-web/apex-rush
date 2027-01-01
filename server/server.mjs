// Apex Rush race server. Gives out the game and passes messages between two friends in a room. Needs only Node, no packages.
//   node server/server.mjs            only this computer, http://127.0.0.1:8123
//   HOST=0.0.0.0 node server/server.mjs   everybody on the same Wi-Fi can open it
// PORT, ROOT (folder with the game), PROXY=1 (behind nginx: take the visitor's address from X-Forwarded-For), REDIS_URL (only for several copies), LAG=ms,jitter and GRACE=ms (tests only)
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';import {fileURLToPath} from 'node:url';import {attach} from './rooms.mjs';
const PORT=+(process.env.PORT??8123),HOST=process.env.HOST||'127.0.0.1',ROOT=process.env.ROOT||path.join(path.dirname(fileURLToPath(import.meta.url)),'../public');
// ---------- files: read once, so a request can only ever name a file from this list ----------
const MIME={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png',webp:'image/webp',woff2:'font/woff2'},files=new Map();
(function walk(d,p){for(const f of fs.readdirSync(d,{withFileTypes:true})){if(f.isDirectory()){walk(path.join(d,f.name),p+f.name+'/');continue}if(!f.isFile())continue;let b=fs.readFileSync(path.join(d,f.name));const x=f.name.split('.').pop();if(x==='html')b=Buffer.from(b.toString().replace('<head>','<head><meta name="race-server" content="ws">'));files.set(p+f.name,{b,z:/^(html|js|css)$/.test(x)?zlib.gzipSync(b):null,type:MIME[x]||'application/octet-stream',keep:p.startsWith('a/')})}})(ROOT,'');
const server=http.createServer((q,r)=>{
  const u=q.url.split('?')[0].replace(/^\/+/,'')||'index.html',f=files.get(u);r.setHeader('X-Content-Type-Options','nosniff');
  if(u==='health'){r.end(JSON.stringify(rooms.info()));return}
  if(!f||q.method!=='GET'&&q.method!=='HEAD'){r.writeHead(f?405:404,{'Content-Type':'text/plain'});r.end(f?'Method not allowed':'Not found');return}
  const z=f.z&&/\bgzip\b/.test(q.headers['accept-encoding']||''),b=z?f.z:f.b,h={'Content-Type':f.type,'Content-Length':b.length,'Cache-Control':f.keep?'public, max-age=31536000, immutable':'no-cache',Vary:'Accept-Encoding'};if(z)h['Content-Encoding']='gzip';r.writeHead(200,h);r.end(q.method==='HEAD'?undefined:b)});
const rooms=attach(server,{proxy:!!process.env.PROXY});if(process.env.CUT)setInterval(()=>rooms.cut(),+process.env.CUT);
server.listen(PORT,HOST,()=>console.log(`Apex Rush: http://${HOST}:${server.address().port}`));
