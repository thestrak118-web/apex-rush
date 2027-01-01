# screenshots of the test build: suratlar.py OUT track[:metres,...] ...   (track index 0-5)
import sys,time,json
from playwright.sync_api import sync_playwright
OUT=sys.argv[1]; P='/home/kali/Projects/apex-rush/.gen/test.html'
SAVE=dict(coins=50000,car='apex',own=['apex','pipkin','bulwark','tideline','nyx'],stars={f'{t}{k}':3 for t in('pass','pine','coast','neon','snow','storm') for k in range(3)},quality='high')
BOT="""r=>{const p=r.player,T=r.T,k=T.k(p.s+25),need=Math.abs(T.k(p.s+45))*p.v*p.v,aim=Math.max(-5,Math.min(5,k*700)),st=Math.max(-1,Math.min(1,(aim-p.a)*.28-p.psi*3.2+T.k(p.s+4)*60));return{steer:Math.abs(st)>.2?Math.sign(st):0,gas:1,brake:need>p.spec.grip*1.2?1:0,drift:need>p.spec.grip,nitro:p.nitro>.6}}"""
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist'])
    for a in sys.argv[2:]:
        i,_,ms=a.partition(':'); i=int(i); pg=b.new_page(viewport={'width':1280,'height':720}); logs=[]
        pg.on('console',lambda m:logs.append(m.text[:600])); pg.on('pageerror',lambda e:logs.append('ERR '+str(e)[:600]))
        pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps({**SAVE,'track':i})))
        t=time.time(); pg.goto('file://'+P)
        try: pg.wait_for_function("window.__t&&__t.state==='home'",timeout=25000)
        except Exception: print('NOT READY',pg.inner_text('#loadT'),logs[:6]); pg.close(); continue
        print(i,'ready',round(time.time()-t,1)); time.sleep(.5); pg.screenshot(path=f'{OUT}/t{i}-home.png')
        pg.click('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); time.sleep(.3)
        for n,m in enumerate([int(x) for x in ms.split(',')] if ms else [0,600,1500]):
            pg.evaluate("([m,b])=>{const f=eval(b);let g=0;while(__t.race.player.prog<m&&g++<40000)__t.step(1,f);const k=__t.keys;k.KeyW=m>0}",[m,BOT]); time.sleep(.45)
            pg.evaluate("window.__f=0;(function l(){window.__f++;requestAnimationFrame(l)})()"); t0=time.time(); time.sleep(.5); f=pg.evaluate('window.__f')/(time.time()-t0)
            pg.screenshot(path=f'{OUT}/t{i}-r{n}.png'); inf=pg.evaluate("({c:__t.renderer.info.render.calls,t:__t.renderer.info.memory.geometries,v:Math.round(__t.race.player.v*3.6),a:__t.race.player.a.toFixed(1),l:__t.level})"); print('  ',m,'fps',round(f),inf)
        print('  logs',logs[:6]); pg.close()
    b.close()
