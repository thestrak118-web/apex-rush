// Downloads with patience: a file that fails or falls silent is asked for again, and a failure is never remembered.
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/** stall: silence after which a request is given up; total: no new attempt after this time; pause: rest before each new attempt */
export const LOAD={stall:7e3,total:12e3,pause:[400,1200]};
let heard=0; // when any file last received something: on a slow line files wait for each other, and that is not silence
async function once(url,again){
  const stop=new AbortController(),from=performance.now(),dog=setInterval(()=>{if(performance.now()-Math.max(from,heard)>LOAD.stall)stop.abort()},400);
  try{const r=await fetch(url,{signal:stop.signal,...(again&&!url.startsWith('data:')?{cache:'reload'}:{})});if(!r.ok)throw new Error(url+' '+r.status);heard=performance.now();
    if(!r.body)return await r.blob();
    const parts=[],read=r.body.getReader();for(;;){const{done,value}=await read.read();if(done)break;heard=performance.now();parts.push(value)}
    return new Blob(parts,{type:r.headers.get('content-type')||''})}finally{clearInterval(dog)}}
/** gives the file to `use`; a file that arrives broken counts as not arrived */
export async function file(url,use=b=>b){const from=performance.now();
  for(let n=0;;n++)try{return await use(await once(url,n>0))}catch(e){if(n>=LOAD.pause.length||navigator.onLine===false||performance.now()-from>LOAD.total)throw e;await wait(LOAD.pause[n])}}
export const picture=url=>file(url,async b=>{const u=URL.createObjectURL(b);try{const i=new Image();i.src=u;await i.decode();return i}finally{URL.revokeObjectURL(u)}});
/** the value of a promise, or null when it fails or takes longer than ms */
export const soon=(p,ms)=>Promise.race([p.catch(()=>null),wait(ms).then(()=>null)]);
