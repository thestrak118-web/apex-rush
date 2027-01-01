// two players on three server copies that do not know each other; every connection is cut after 3 s. Every important message must arrive once and in order.
import {spawn} from 'node:child_process';import net from 'node:net';
const P=[8761,8762,8763],sv=P.map(p=>spawn('node',['server/server.mjs'],{env:{...process.env,VERCEL:'1',PORT:p,CUT:'3000',LAG:'40,30',REDIS_URL:'',KV_URL:''},stdio:'ignore'}));
const door=net.createServer(c=>{const s=net.connect(P[Math.random()*3|0],'127.0.0.1');c.pipe(s).pipe(c);c.on('error',()=>s.destroy());s.on('error',()=>c.destroy());c.on('close',()=>s.destroy());s.on('close',()=>c.destroy())}).listen(8760,'127.0.0.1');
const end=(x,why)=>{console.log(why);sv.forEach(p=>p.kill());door.close();process.exit(x)};
globalThis.__SERVER__='';globalThis.location={href:'http://127.0.0.1:8760/',origin:'http://127.0.0.1:8760',pathname:'/'};globalThis.document={querySelector:()=>({content:'/api/ws',dataset:{}})};
const W=globalThis.WebSocket;let conns=0;globalThis.WebSocket=class extends W{constructor(...a){super(...a);conns++}};
await new Promise(r=>setTimeout(r,700));const PAIRS=5,N=120;let bad=0,total=0;
await Promise.all(Array.from({length:PAIRS},async(_,k)=>{
  const h=await import(`../src/net.js?h${k}`),g=await import(`../src/net.js?g${k}`),S={h:[],g:[]},note=[];
  for(const[x,n]of[[h,'h'],[g,'g']])x.listen({room(){},ping(){},peer(){S[n+'peer']=true},left(){note.push(n+' left')},fail(w){note.push(n+' fail '+w)},msg(m){if(m.k==='num')S[n].push(m.v)}});
  await new Promise(r=>setTimeout(r,k*150));await h.connect('',{car:1,paint:1});const t0=performance.now();await g.connect(h.net.code,{car:2,paint:2});const join=Math.round(performance.now()-t0);
  for(let i=0;i<60&&!(S.hpeer&&S.gpeer);i++)await new Promise(r=>setTimeout(r,100));h.net.swap=g.net.swap=k%2?2000:1e9; // half of the pairs change the line in time, the others are cut
  for(let v=1;v<=N;v++){h.send({k:'num',v});g.send({k:'num',v});await new Promise(r=>setTimeout(r,250))}
  await new Promise(r=>setTimeout(r,6000));const good=a=>a.length===N&&a.every((v,i)=>v===i+1),ok=good(S.h)&&good(S.g)&&!note.length&&h.net.peer?.car===2&&g.net.peer?.car===1;if(!ok)bad++;total+=S.h.length+S.g.length;
  console.log(`${ok?'ok  ':'XATO'} juftlik ${k}: ulanish ${join} ms, ega oldi ${S.h.length}, mehmon oldi ${S.g.length}${note.length?' | '+note.join(', '):''}${ok?'':' | '+JSON.stringify(S).slice(0,200)}`);h.leave();g.leave()}));
end(bad?1:0,bad?bad+' ta juftlikda xato':`xabarlar: hammasi joyida (${total} ta xabar, ${conns} ta ulanish)`);
