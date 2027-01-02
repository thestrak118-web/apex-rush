// downloads: a failure, a broken file and a silent server must be survived, and a slow line must not be taken for silence
import http from 'node:http';import {file,LOAD,soon} from '../src/load.js';
let bad=0;const ok=(n,c,x='')=>{if(!c){bad++;console.log('XATO',n,x)}};Object.assign(LOAD,{stall:900,total:1500,pause:[30,60]});
const seen={},S=http.createServer((q,r)=>{const k=q.url.slice(1),n=seen[k]=(seen[k]||0)+1;
  if(k==='good')r.end('salom');else if(k==='second')n<2?q.socket.destroy():r.end('salom');else if(k==='third')n<3?(r.writeHead(503),r.end()):r.end('salom');else if(k==='gone'){r.writeHead(404);r.end()}else if(k==='cut'){if(n<2){r.writeHead(200,{'Content-Length':100});r.write('sal');setTimeout(()=>q.socket.destroy(),20)}else r.end('salom')}
  else if(k==='drip'){let i=0;const t=setInterval(()=>{r.write('x');if(++i>5){clearInterval(t);r.end()}},500)}else if(k==='queue')setTimeout(()=>r.end('salom'),2600)}); // silent: no answer at all
await new Promise(r=>S.listen(0,'127.0.0.1',r));const B=`http://127.0.0.1:${S.address().port}/`,get=async(k,use=b=>b.text())=>{const t=performance.now();try{return[await file(B+k,use),performance.now()-t]}catch(e){return[null,performance.now()-t]}};
const[a,b,c,d,e]=await Promise.all(['good','second','third','gone','cut'].map(k=>get(k)));ok('oddiy fayl',a[0]==='salom');ok('uzilgan soʻrov qayta soʻraladi',b[0]==='salom'&&seen.second===2);ok('uchinchi urinishda keladi',c[0]==='salom');ok('yoʻq fayl: xato, 3 urinish',d[0]===null&&seen.gone===3,seen.gone);ok('yarim kelgan fayl',e[0]==='salom',e[0]);
let n=0;ok('buzuq fayl qayta olinadi',(await get('good',async b=>{if(!n++)throw new Error('broken');return b.text()}))[0]==='salom'&&n===2);
// one answers in drops and the other waits in the queue meanwhile: both must come, without a second request
const[p,q]=await Promise.all([get('drip'),get('queue')]);ok('tomchilab kelgan fayl uzilmaydi',p[0]==='xxxxxx'&&seen.drip===1,`${p[0]} ${seen.drip}`);ok('navbatda turgan fayl jim deb hisoblanmaydi',q[0]==='salom'&&seen.queue===1,seen.queue);
const s=await get('silent');ok('javobsiz server: vaqtida toʻxtaydi',s[0]===null&&s[1]<4500,s[1]|0);ok('soon: kutib oʻtirmaydi',await soon(new Promise(()=>{}),50)===null);ok('soon: xatoda null',await soon(Promise.reject(new Error('x')),50)===null);
S.closeAllConnections();S.close();console.log(bad?bad+' ta xato':'yuklash: hammasi joyida');process.exit(bad?1:0);
