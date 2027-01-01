# the host presses Start the moment the friend appears, while both pages are still busy loading: the race clocks must still agree
import sys,time,json,subprocess,os,shutil
from playwright.sync_api import sync_playwright
R='/home/kali/Projects/apex-rush'; port=sys.argv[1]; W=f'{R}/.gen/net{port}'; os.makedirs(W,exist_ok=True); shutil.copy(R+'/.gen/test.html',W+'/index.html'); sv=subprocess.Popen(['node',R+'/server/server.mjs'],env={**os.environ,'PORT':port,'ROOT':W,'LAG':'60,30'},stdout=subprocess.DEVNULL); time.sleep(.6)
C="()=>({t:__t.race.t,wall:performance.timeOrigin+performance.now(),off:__t.net.off,rtt:__t.net.rtt,o:performance.timeOrigin})"
try:
    with sync_playwright() as p:
        b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']); U=f'http://127.0.0.1:{port}/'
        for i in range(int(sys.argv[2])):
            P=[]; 
            def page(u):
                pg=b.new_context(viewport={'width':960,'height':540}).new_page(); pg.on('pageerror',lambda e:print('ERR',e)); pg.goto(u); pg.wait_for_function("window.__t&&['home','lobby'].includes(__t.state)",timeout=30000); return pg
            h=page(U); h.click('#friendBtn'); h.click('[data-a=host]'); h.wait_for_function('__t.net.code.length===5'); g=page(U+'?room='+h.evaluate('__t.net.code')); h.wait_for_function("!document.getElementById('lGo').hidden",timeout=15000); h.click('#lGo')
            for x in(h,g): x.wait_for_function("__t.state==='race'",timeout=40000)
            time.sleep(3); D=[]
            for k in range(7): A,B=h.evaluate(C),g.evaluate(C); D.append((B['t']-A['t'])*1000-(B['wall']-A['wall'])); time.sleep(.15)
            D.sort(); print('race clocks differ by',round(D[3]),'ms, offset error',round(B['off']-(B['o']-A['o'])),'ms',flush=True); h.context.close(); g.context.close()
        b.close()
finally: sv.terminate()
