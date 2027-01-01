// All sound is synthesised, so there is nothing to download and nothing to license.
let ac,master,eng,skid,wind,mus,noiseBuf,opt={sound:true,music:true},timer=null,step=0,nextT=0;
const P=(p,v,t=.05)=>p.setTargetAtTime(v,ac.currentTime,t);
export function unlock(){
  if(!window.AudioContext)return;if(ac){ac.state==='suspended'&&ac.resume();return}
  ac=new AudioContext();master=ac.createGain();const comp=ac.createDynamicsCompressor();master.connect(comp).connect(ac.destination);master.gain.value=.9;
  noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const loop=(type,f,q)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(master);s.start();return{b,g}};
  skid=loop('bandpass',950,3.5);wind=loop('lowpass',420,.4);
  const out=ac.createGain(),lp=ac.createBiquadFilter(),ws=ac.createWaveShaper(),cv=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cv[i]=Math.tanh(x*2.6)}ws.curve=cv;lp.type='lowpass';lp.frequency.value=600;lp.Q.value=1.1;out.gain.value=0;
  const mix=ac.createGain();mix.gain.value=.42;mix.connect(ws).connect(lp).connect(out).connect(master);
  eng={out,lp,o:[['sawtooth',1,.5],['sawtooth',.5,.55],['square',1.5,.16],['triangle',.25,.5]].map(([t,m,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=t;g.gain.value=v;o.connect(g).connect(mix);o.start();return[o,m]})};
  mus=ac.createGain();mus.gain.value=0;mus.connect(master);nextT=ac.currentTime+.1;timer=setInterval(song,60);apply();
}
function apply(){if(!ac)return;P(master.gain,opt.sound?.9:0);P(mus.gain,opt.music?.17:0,.3)}
export function setSound(o){Object.assign(opt,o);apply()}
export function hush(){if(!ac)return;P(eng.out.gain,0);P(skid.g.gain,0);P(wind.g.gain,0)}
export const suspend=v=>{if(ac)v?ac.suspend():ac.resume()};
let gear=1,shift=0;
export function engine(c,top,dt){
  const r=c.v/top,bands=[0,.16,.31,.47,.64,.82,1.3];let g=1;while(g<6&&r>bands[g])g++;if(g!==gear){shift=.14;gear=g}shift=Math.max(0,shift-dt);
  if(!ac)return gear;const lo=bands[g-1],hi=bands[g],q=Math.min(1,(r-lo)/(hi-lo)),rpm=(g===1?.22:.48)+q*(g===1?.78:.52),f=46+rpm*150+(c.boost?12:0);
  for(const[o,m]of eng.o)o.frequency.setTargetAtTime(f*m,ac.currentTime,.03);P(eng.lp.frequency,380+rpm*(c.thr?2600:900)+(c.boost?1400:0));P(eng.out.gain,(c.thr?.2:.1)*(shift>0?.35:1),.03);
  P(skid.g.gain,c.drift?.16:Math.min(.14,(c.slide||0)*.7)+(c.brake&&c.v>12?.05:0));P(skid.b.frequency,820+c.v*6);P(wind.g.gain,Math.min(.24,c.v*c.v*.00004)+(c.boost?.16:0));P(wind.b.frequency,300+c.v*9+(c.boost?900:0));return gear;
}
function hit(f0,f1,len,type='sine',v=.4,at=ac.currentTime,out=master){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,at);o.frequency.exponentialRampToValueAtTime(f1,at+len);g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0008,at+len);o.connect(g).connect(out);o.start(at);o.stop(at+len+.02)}
function burst(f,len,v,at=ac.currentTime,out=master,type='bandpass'){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;b.type=type;b.frequency.value=f;g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0008,at+len);s.connect(b).connect(g).connect(out);s.start(at,Math.random());s.stop(at+len+.02)}
export const sfx={count:()=>ac&&hit(440,438,.22,'square',.16),go:()=>ac&&(hit(880,876,.6,'square',.18),hit(1320,1316,.6,'square',.08)),rail:x=>ac&&(burst(1600,.3,.25+.5*x),hit(150,45,.25,'triangle',.5*x+.1)),bump:x=>ac&&(hit(130,40,.22,'triangle',.3+.5*x),burst(700,.14,.3*x)),
  pass:()=>ac&&burst(600,.35,.2),drift:()=>ac&&(hit(660,990,.16,'triangle',.18)),click:()=>ac&&hit(520,700,.06,'triangle',.14),buy:()=>ac&&[523,659,784].forEach((f,i)=>hit(f,f,.25,'triangle',.2,ac.currentTime+i*.08)),no:()=>ac&&hit(170,120,.18,'square',.12),
  win:()=>ac&&[523,659,784,1047].forEach((f,i)=>hit(f,f,.5,'triangle',.22,ac.currentTime+i*.13)),thunder:()=>ac&&(burst(120,2.6,.9,ac.currentTime+.25,master,'lowpass'))};
// a small driving loop in A minor: bass, drums and a soft arpeggio
function song(){if(!ac||!opt.music||!opt.sound){nextT=ac?ac.currentTime+.1:0;return}const sp=60/118/4,ch=[[55,[220,261.6,329.6]],[43.65,[174.6,220,261.6]],[65.4,[196,261.6,329.6]],[49,[196,246.9,293.7]]];
  while(nextT<ac.currentTime+.25){const b=Math.floor(step/16)%4,q=step%16,[bass,arp]=ch[b],part=Math.floor(step/128)%4;if(q%4===0)hit(140,42,.16,'sine',1,nextT,mus);if(q%8===4)burst(1900,.14,.5,nextT,mus);if(q%2===0&&part>0)burst(8000,.035,.22,nextT,mus,'highpass');if(q%2===0||q===15)hit(bass*(q%8===6?2:1),bass*(q%8===6?2:1),.17,'sawtooth',.36,nextT,mus);if(part!==2&&q%2===1)hit(arp[(step>>1)%3]*(part===3?2:1),arp[(step>>1)%3]*(part===3?2:1),.22,'triangle',.3,nextT,mus);nextT+=sp;step++}}
