# frame pacing at a normal 60 Hz rhythm: ravon.py track level [seconds]
import sys,time,json
from playwright.sync_api import sync_playwright
P='/home/kali/Projects/apex-rush/.gen/test.html'
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist'])
    for a in sys.argv[1:]:
        tr,lv=a.split(':'); pg=b.new_page(viewport={'width':1280,'height':720}); pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps(dict(track=int(tr),quality=lv,stars={'x0':54}))))
        t=time.time(); pg.goto('file://'+P); pg.wait_for_function("window.__t&&__t.state==='home'",timeout=25000); r0=time.time()-t; pg.click('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); pg.evaluate("__t.keys.KeyW=true")
        r=pg.evaluate("new Promise(ok=>{const d=[],a=performance.now();let l=a;(function f(){const t=performance.now();d.push(t-l);l=t;if(t-a<9000)requestAnimationFrame(f);else{const s=d.slice(2).sort((x,y)=>x-y),q=x=>Math.round(s[Math.floor(s.length*x)]);ok({avg:Math.round(1000*d.length/(t-a)),p50:q(.5),p95:q(.95),p99:q(.99),worst:q(.9999),over50:s.filter(x=>x>50).length,level:__t.level})}})()})"); print(a,'load',round(r0,1),'s',r,flush=True); pg.close()
    b.close()
