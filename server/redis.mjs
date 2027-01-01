// A very small Redis client (commands and subscribe), so the server needs no packages.
import net from 'node:net';import tls from 'node:tls';
function parse(b,i){ // one RESP2 value at i → [value,next] or null when it is not complete yet
  const e=b.indexOf('\r\n',i);if(e<0)return null;const t=b[i],s=b.toString('utf8',i+1,e),n=e+2;
  if(t===43)return[s,n];if(t===45)return[new Error(s),n];if(t===58)return[+s,n];
  if(t===36){const l=+s;if(l<0)return[null,n];return b.length<n+l+2?null:[b.toString('utf8',n,n+l),n+l+2]}
  if(t===42){const a=[];let k=n;for(let j=0;j<+s;j++){const r=parse(b,k);if(!r)return null;a.push(r[0]);k=r[1]}return[+s<0?null:a,k]}
  throw new Error('bad reply')}
const pack=a=>'*'+a.length+'\r\n'+a.map(x=>{x=String(x);return'$'+Buffer.byteLength(x)+'\r\n'+x+'\r\n'}).join('');
/** hello: commands to send again after every (re)connection; push: gets what a subscription delivers */
export function redis(url,{hello=[],push}={}){
  const u=new URL(url),port=+(u.port||6379),host=u.hostname,pass=decodeURIComponent(u.password),user=decodeURIComponent(u.username);let sock=null,wait=[],buf=Buffer.alloc(0),pause=200;
  const open=()=>{buf=Buffer.alloc(0);const s=sock=u.protocol==='rediss:'?tls.connect({host,port,servername:host}):net.connect({host,port});s.setNoDelay(true);s.setKeepAlive(true,20000);
    const first=[...(pass?[['AUTH',...(user?[user]:[]),pass]]:[]),...hello];if(first.length)s.write(first.map(pack).join(''));wait=[...first.map(()=>({ok(){},no(e){console.error('redis:',e.message)}})),...wait.filter(w=>w.cmd)];for(const w of wait)if(w.cmd)s.write(pack(w.cmd));
    s.on('data',d=>{pause=200;buf=buf.length?Buffer.concat([buf,d]):d;let i=0;try{for(;;){const r=i<buf.length?parse(buf,i):null;if(!r)break;i=r[1];const v=r[0];if(push&&Array.isArray(v)&&v[0]==='message'){push(v[2]);continue}const w=wait.shift();if(w)v instanceof Error?w.no(v):w.ok(v)}}catch{s.destroy()}buf=buf.subarray(i)});
    s.on('error',()=>{});s.on('close',()=>{if(sock!==s)return;sock=null;if(push||wait.some(w=>w.cmd))setTimeout(()=>sock||open(),pause=Math.min(pause*2,5000)).unref?.()})};
  if(push)open();
  return(...cmd)=>new Promise((ok,no)=>{const t=setTimeout(()=>{w.cmd=null;no(new Error('redis is slow'))},4000),w={cmd,ok:v=>{clearTimeout(t);ok(v)},no:e=>{clearTimeout(t);no(e)}};wait.push(w);if(sock)sock.write(pack(cmd));else open()});
}
