# uncapped frame rate per quality level: tezlik.py track level[,level]
import sys,time,json
from playwright.sync_api import sync_playwright
P='/home/kali/Projects/apex-rush/.gen/test.html'
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist','--disable-frame-rate-limit','--disable-gpu-vsync'])
    for lv in sys.argv[2].split(','):
        pg=b.new_page(viewport={'width':1280,'height':720}); pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps(dict(track=int(sys.argv[1]),quality=lv,stars={'x0':54}))))
        pg.goto('file://'+P); pg.wait_for_function("window.__t&&__t.state==='home'",timeout=25000); pg.click('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); pg.evaluate("__t.step(1400,()=>({gas:1,steer:0}));__t.keys.KeyW=true;__t.renderer.info.autoReset=false"); time.sleep(.6)
        r=pg.evaluate("new Promise(ok=>{let n=0,a=performance.now(),m=0,l=a;__t.renderer.info.reset();(function f(){const t=performance.now();if(n>3)m=Math.max(m,t-l);l=t;if(++n<150&&t-a<6000)requestAnimationFrame(f);else ok({fps:Math.round(1000*n/(t-a)),worst:Math.round(m),calls:Math.round(__t.renderer.info.render.calls/n),tris:Math.round(__t.renderer.info.render.triangles/n/1000)+'k'})})()})"); print('track',sys.argv[1],lv,r,flush=True); pg.close()
    b.close()
