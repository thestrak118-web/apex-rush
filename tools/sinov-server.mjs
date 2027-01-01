// race server: rooms, wrong codes, rubbish and oversized messages, disconnects
import {spawn} from 'node:child_process';import net from 'node:net';import {once} from 'node:events';
const PORT=8192,s=spawn('node',[new URL('../server/server.mjs',import.meta.url).pathname],{env:{...process.env,PORT,HOST:'127.0.0.1'},stdio:['ignore','pipe','inherit']});await once(s.stdout,'data');let bad=0;
const ok=(n,v)=>{if(!v)bad++;console.log(v?'ok  ':'XATO',n)},zz=ms=>new Promise(r=>setTimeout(r,ms)),B=`http://127.0.0.1:${PORT}`;
const con=async()=>{const w=new WebSocket(`ws://127.0.0.1:${PORT}/ws`),L=[];w.onmessage=e=>L.push(e.data);w.onclose=()=>w.shut=true;w.onerror=()=>{};await new Promise((r,j)=>{w.onopen=r;setTimeout(j,2000)});return Object.assign(w,{L,async next(){for(let i=0;i<100&&!L.length;i++)await zz(10);return L.shift()}})};
const raw=(b,path='/ws')=>new Promise(r=>{const c=net.connect(PORT,'127.0.0.1',()=>{c.write(`GET ${path} HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n\r\n`);setTimeout(()=>c.write(b),60)});let d='',shut=false;c.on('data',x=>d+=x.toString('latin1'));c.on('close',()=>shut=true);c.on('error',()=>{});setTimeout(()=>{r([d,shut]);c.destroy()},500)});
try{
  let r=await fetch(B+'/');ok('sahifa ochiladi, server belgisi bor',r.status===200&&(await r.text()).includes('name="race-server"'));
  for(const p of['/../server/server.mjs','/..%2fserver%2fserver.mjs','/%2e%2e/build.mjs','/a/','/server.mjs','/constructor'])ok('tashqi fayl berilmaydi '+p,(await fetch(B+p)).status===404);
  const h=await con();h.send('!new');const code=(await h.next()).split(' ')[1];ok('xona ochildi',/^[A-Z0-9]{5}$/.test(code));
  const x=await con();x.send('!join ZZZZZ');ok('notoʻgʻri kod',await x.next()==='!no none');
  const g=await con();g.send('!join '+code.toLowerCase());ok('mehmon kirdi',await g.next()==='!joined '+code&&await h.next()==='!peer');
  x.send('!join '+code);ok('uchinchi odam kira olmaydi',await x.next()==='!no full');
  h.send('{"k":"a"}');ok('xabar mehmonga yetadi',await g.next()==='{"k":"a"}');g.send('{"k":"b"}');ok('xabar egasiga yetadi',await h.next()==='{"k":"b"}');x.send('{"k":"c"}');await zz(80);ok('begona odam xabari oʻtmaydi',!g.L.length&&!h.L.length);
  for(let i=0;i<4;i++)x.send('!join QQQQQ');await zz(200);ok('kod terib topishga urinish uziladi',x.shut);
  g.close();ok('mehmon ketsa xabar keladi',await h.next()==='!left');const g2=await con();g2.send('!join '+code);ok('xonaga qayta kirish mumkin',(await g2.next())==='!joined '+code);await h.next();
  h.close();ok('ega ketsa xabar keladi',await g2.next()==='!left');const g3=await con();g3.send('!join '+code);ok('ega ketgach xona yopiladi',await g3.next()==='!no none');
  const big=await con();big.send('!new');await big.next();big.send('x'.repeat(5000));await zz(150);ok('katta xabar uziladi',big.shut);
  const fl=await con();fl.send('!new');await fl.next();for(let i=0;i<400;i++)fl.send('y');await zz(300);ok('toʻxtovsiz xabar uziladi',fl.shut);
  ok('niqobsiz kadr uziladi',(await raw(Buffer.from([0x81,1,65])))[1]);ok('axlat baytlar uziladi',(await raw(Buffer.from(Array.from({length:300},(_, i)=>(i*73+11)&255))))[1]);ok('boshqa manzil rad etiladi',(await raw(Buffer.alloc(1),'/admin'))[0].includes('400'));
  const many=[];for(let i=0;i<14;i++)many.push(con().catch(()=>null));const got=(await Promise.all(many)).filter(Boolean);ok('bitta manzildan ulanish cheklangan ('+got.length+')',got.length<=12);got.forEach(w=>w.close());for(const w of[g2,g3])w.close();await zz(200);
  const st=await(await fetch(B+'/health')).json();ok('hammasi yopilgach boʻsh: '+JSON.stringify(st),st.rooms===0&&st.players===0);
}catch(e){bad++;console.log('XATO',e)}finally{s.kill()}console.log(bad?bad+' ta xato':'server: hammasi joyida');process.exit(bad?1:0);
