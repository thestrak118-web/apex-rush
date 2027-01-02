// race server: rooms, wrong codes, rubbish and oversized messages, disconnects, coming back; then two copies (one is api/ws.js) sharing a Redis
import {spawn} from 'node:child_process';import net from 'node:net';import {once} from 'node:events';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const PORT=8192,s=spawn('node',[new URL('../server/server.mjs',import.meta.url).pathname],{env:{...process.env,PORT,GRACE:400,HOST:'127.0.0.1'},stdio:['ignore','pipe','inherit']});await once(s.stdout,'data');let bad=0;
const ok=(n,v)=>{if(!v)bad++;console.log(v?'ok  ':'XATO',n)},zz=ms=>new Promise(r=>setTimeout(r,ms)),B=`http://127.0.0.1:${PORT}`;
const con=async(port=PORT,at='/ws')=>{const w=new WebSocket(`ws://127.0.0.1:${port}${at}`),L=[];w.onmessage=e=>L.push(e.data);w.onclose=()=>w.shut=true;w.onerror=()=>{};await new Promise((r,j)=>{w.onopen=r;setTimeout(j,2000)});return Object.assign(w,{L,async next(){for(let i=0;i<100&&!L.length;i++)await zz(10);return L.shift()}})};
const raw=(b,path='/ws')=>new Promise(r=>{const c=net.connect(PORT,'127.0.0.1',()=>{c.write(`GET ${path} HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n\r\n`);setTimeout(()=>c.write(b),60)});let d='',shut=false;c.on('data',x=>d+=x.toString('latin1'));c.on('close',()=>shut=true);c.on('error',()=>{});setTimeout(()=>{r([d,shut]);c.destroy()},500)});
try{
  let r=await fetch(B+'/');ok('sahifa ochiladi, server belgisi bor',r.status===200&&(await r.text()).includes('name="race-server"'));
  for(const p of['/../server/server.mjs','/..%2fserver%2fserver.mjs','/%2e%2e/build.mjs','/a/','/server.mjs','/constructor'])ok('tashqi fayl berilmaydi '+p,(await fetch(B+p)).status===404);
  const h=await con();h.send('!new');const code=(await h.next()).split(' ')[1];ok('xona ochildi',/^[A-Z0-9]{5}$/.test(code));
  const x=await con();x.send('!join ZZZZZ');ok('notoʻgʻri kod',await x.next()==='!no none sure');
  const g=await con();g.send('!join '+code.toLowerCase());ok('mehmon kirdi',(await g.next()).startsWith('!joined '+code+' ')&&await h.next()==='!peer');
  x.send('!join '+code);ok('uchinchi odam kira olmaydi',await x.next()==='!no full');
  h.send('{"k":"a"}');ok('xabar mehmonga yetadi',await g.next()==='{"k":"a"}');g.send('{"k":"b"}');ok('xabar egasiga yetadi',await h.next()==='{"k":"b"}');x.send('{"k":"c"}');await zz(80);ok('begona odam xabari oʻtmaydi',!g.L.length&&!h.L.length);
  for(let i=0;i<4;i++){x.send('!join QQQQQ');await zz(40)}await zz(100);ok('kod terib topishga urinish uziladi',x.shut);
  g.send('!bye');ok('mehmon ketsa xabar keladi',await h.next()==='!left');const g2=await con();g2.send('!join '+code);const gk=(await g2.next()).split(' ');ok('xonaga qayta kirish mumkin',gk[0]==='!joined'&&gk[2]?.length===18);await h.next();
  g2.close();const g4=await con();g4.send(`!back ${code} g ${'0'.repeat(18)}`);ok('begona kalit bilan oʻrin olib boʻlmaydi',await g4.next()==='!no gone');g4.send(`!back ${code} g ${gk[2]}`);ok('uzilgan mehmon oʻz oʻrniga qaytadi',await g4.next()==='!again 1');await zz(600);h.send('{"k":"d"}');ok('qaytgandan keyin xabar yetadi, ega hech narsa sezmadi',await g4.next()==='{"k":"d"}'&&!h.L.length);
  h.send('!bye');ok('ega ketsa xabar keladi',await g4.next()==='!left');const g3=await con();g3.send('!join '+code);ok('ega ketgach xona yopiladi',await g3.next()==='!no none sure');
  const big=await con();big.send('!new');await big.next();big.send('x'.repeat(5000));await zz(150);ok('katta xabar uziladi',big.shut);
  const fl=await con();fl.send('!new');const fc=(await fl.next()).split(' ')[1],fg=await con();fg.send('!join '+fc);await fg.next();await fl.next();
  for(let i=0;i<500;i++)fl.send('{"k":"s","i":'+i+'}');await zz(200);const b1n=fg.L.length;fg.L.length=0;ok('uzilishdan keyingi 500 xabar: hech kim haydalmaydi, ortiqchasi tashlanadi ('+b1n+' tasi oʻtdi)',!fl.shut&&b1n>=100&&b1n<160);
  fl.send('{"k":"s","i":"yangi"}');ok('undan keyingi xabar darrov oʻtadi',await fg.next()==='{"k":"s","i":"yangi"}');
  for(let i=0;i<1500;i++)fl.send('y');await zz(300);ok('toʻxtovsiz xabar uziladi',fl.shut);fg.close();
  ok('niqobsiz kadr uziladi',(await raw(Buffer.from([0x81,1,65])))[1]);ok('axlat baytlar uziladi',(await raw(Buffer.from(Array.from({length:300},(_, i)=>(i*73+11)&255))))[1]);ok('boshqa manzil rad etiladi',(await raw(Buffer.alloc(1),'/admin'))[0].includes('400'));
  const many=[];for(let i=0;i<50;i++)many.push(con().catch(()=>null));const got=(await Promise.all(many)).filter(Boolean);ok('bitta manzildan ulanish cheklangan ('+got.length+')',got.length<=40);got.forEach(w=>w.close());for(const w of[g,h,g3,g4])w.close();await zz(200);
  const st=await(await fetch(B+'/health')).json();ok('hammasi yopilgach boʻsh: '+JSON.stringify(st),st.rooms===0&&st.players===0);
  // ---------- two copies, one Redis ----------
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'apex-redis-')),RP=8189,env={...process.env,REDIS_URL:`redis://default:sinov@127.0.0.1:${RP}`,GRACE:400,HOST:'127.0.0.1'},kids=[];
  try{const rs=spawn('redis-server',['--port',RP,'--bind','127.0.0.1','--requirepass','sinov','--save','','--dir',dir],{stdio:'ignore'});kids.push(rs);await zz(500);
    const A=spawn('node',[new URL('../server/server.mjs',import.meta.url).pathname],{env:{...env,PORT:8190},stdio:['ignore','pipe','inherit']});kids.push(A);await once(A.stdout,'data');
    const V=spawn('node',['-e',`import(${JSON.stringify(new URL('../api/ws.js',import.meta.url).href)}).then(m=>m.default.listen(8191,'127.0.0.1',()=>console.log('ok')))`],{env,stdio:['ignore','pipe','inherit']});kids.push(V);await once(V.stdout,'data');
    ok('api/ws.js oddiy soʻrovga javob beradi',(await(await fetch('http://127.0.0.1:8191/api/ws')).json()).shared===true);
    const a=await con(8190);a.send('!new');const[,c2,k2]=(await a.next()).split(' '),v=await con(8191,'/api/ws');v.send('!join '+c2);ok('boshqa nusxadagi xonaga kirildi',(await v.next()).startsWith('!joined '+c2)&&await a.next()==='!peer');
    const z=await con(8191,'/api/ws');z.send('!join '+c2);ok('uchinchi odam bu yerda ham kira olmaydi',await z.next()==='!no full');
    let n=0,t0=performance.now(),sum=0;for(let i=0;i<50;i++){const s=performance.now();a.send('{"k":"s","i":'+i+'}');if(JSON.parse(await v.next()).i===i)n++;sum+=performance.now()-s}ok('50 xabar tartib bilan yetdi, oʻrtacha '+(sum/50).toFixed(1)+' ms',n===50);
    a.close();const a2=await con(8191,'/api/ws');a2.send(`!back ${c2} h ${k2}`);ok('ega boshqa nusxaga koʻchdi',await a2.next()==='!again 1');await zz(600);v.send('{"k":"e"}');a2.send('{"k":"f"}');ok('koʻchgandan keyin ikki tomonga xabar yetadi',await a2.next()==='{"k":"e"}'&&await v.next()==='{"k":"f"}');
    kids.shift().kill();await once(rs,'exit');const rs2=spawn('redis-server',['--port',RP,'--bind','127.0.0.1','--requirepass','sinov','--save','','--dir',dir],{stdio:'ignore'});kids.push(rs2);await zz(2500);const b1=await con(8190);b1.send('!new');const r1=(await b1.next()||'').split(' '),b2=await con(8191,'/api/ws');b2.send('!join '+r1[1]);ok('Redis qayta yonsa, xonalar yana ishlaydi',(await b2.next()||'').startsWith('!joined')&&await b1.next()==='!peer');for(const w of[a2,v,z,b1,b2])w.close()
  }finally{kids.forEach(k=>k.kill());await zz(200);fs.rmSync(dir,{recursive:true,force:true})}
}catch(e){bad++;console.log('XATO',e)}finally{s.kill()}console.log(bad?bad+' ta xato':'server: hammasi joyida');process.exit(bad?1:0);
