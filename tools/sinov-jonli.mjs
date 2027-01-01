// the real connection code against the live site: node tools/sinov-jonli.mjs https://SITE/ [pairs]
const site=process.argv[2],PAIRS=+(process.argv[3]||10),zz=ms=>new Promise(r=>setTimeout(r,ms));
globalThis.__SERVER__='';globalThis.location={href:site,origin:site.replace(/\/$/,''),pathname:'/'};globalThis.document={querySelector:()=>({content:'/api/ws',dataset:{}})};
let conns=0;const W=globalThis.WebSocket;globalThis.WebSocket=class extends W{constructor(...a){super(...a);conns++}};
const N=40;let bad=0;await Promise.all(Array.from({length:PAIRS},async(_,k)=>{
  const h=await import(`../src/net.js?h${k}`),g=await import(`../src/net.js?g${k}`),S={h:[],g:[]},note=[];
  for(const[x,n]of[[h,'h'],[g,'g']])x.listen({room(){},ping(){},peer(){S[n+'peer']=true},left(){note.push(n+' left')},fail(w){note.push(n+' fail '+w)},msg(m){if(m.k==='num')S[n].push(m.v)}});
  await zz(k*200);await h.connect('',{car:1,paint:1});await zz((k%5)*4000);const t0=performance.now();await g.connect(h.net.code,{car:2,paint:2});for(let i=0;i<80&&!(S.hpeer&&S.gpeer);i++)await zz(50);const join=Math.round(performance.now()-t0);
  if(k%3===0)h.net.swap=g.net.swap=9000;for(let v=1;v<=N;v++){h.send({k:'num',v});g.send({k:'num',v});await zz(500)}await zz(4000);
  const good=a=>a.length===N&&a.every((v,i)=>v===i+1),ok=good(S.h)&&good(S.g)&&!note.length;if(!ok)bad++;
  console.log(`${ok?'ok  ':'XATO'} juftlik ${k}${k%3?'':' (aloqa yangilanadi)'}: ulanish ${join} ms, borib-kelish ${Math.round(g.net.rtt)} ms, xabarlar ${S.h.length}/${S.g.length}${note.length?' | '+note.join(', '):''}`);h.leave();g.leave()}));
await zz(300);console.log(bad?bad+' ta juftlikda xato':`jonli sayt: hammasi joyida (${conns} ta ulanish)`);process.exit(bad?1:0);
