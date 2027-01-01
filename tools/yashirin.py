# the host looks at another window for 6 s in the middle of a race: the guest must not notice
import time,json,subprocess,os,shutil
from playwright.sync_api import sync_playwright
R='/home/kali/Projects/apex-rush'; W=R+'/.gen/net2'; os.makedirs(W,exist_ok=True); shutil.copy(R+'/.gen/test.html',W+'/index.html'); sv=subprocess.Popen(['node',R+'/server/server.mjs'],env={**os.environ,'PORT':'8197','ROOT':W,'LAG':'50,30'},stdout=subprocess.DEVNULL); time.sleep(.6)
S="()=>{const r=__t.race;return{t:r.t,wall:Date.now(),bots:r.cars.slice(2).map(c=>Math.round(c.prog)),friend:Math.round(r.cars[1].prog),v:Math.round(r.cars[1].v*3.6)}}"
try:
    with sync_playwright() as p:
        b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']); U='http://127.0.0.1:8197/'; P=[]
        def page(u):
            pg=b.new_context(viewport={'width':640,'height':360}).new_page(); pg.on('pageerror',lambda e:print('ERR',e)); pg.add_init_script("localStorage.setItem('apexRush2','{\"quality\":\"low\"}');const ra=requestAnimationFrame.bind(window);window.__hid=false;window.requestAnimationFrame=f=>window.__hid?(window.__f=f,0):ra(f);Object.defineProperty(document,'hidden',{get:()=>window.__hid})"); pg.goto(u); pg.wait_for_function("window.__t&&['home','lobby'].includes(__t.state)",timeout=25000); return pg
        h=page(U); h.click('#friendBtn'); h.click('[data-a=host]'); h.wait_for_function('__t.net.code.length===5'); g=page(U+'?room='+h.evaluate('__t.net.code')); h.wait_for_function('__t.net.peer'); time.sleep(1.2); h.click('#lGo')
        for x in(h,g): x.wait_for_function("__t.state==='race'",timeout=30000); x.keyboard.down('ArrowUp')
        time.sleep(9); h.evaluate("()=>{__hid=true;document.dispatchEvent(new Event('visibilitychange'))}"); a=g.evaluate(S); time.sleep(6); c=g.evaluate(S); hh=h.evaluate(S); print('hidden 6 s: guest sees rivals move',[y-x for x,y in zip(a['bots'],c['bots'])],'m, host car slows to',c['v'],'km/h; clocks differ',round((hh['t']-c['t']-(hh['wall']-c['wall'])/1000)*1000),'ms; guest state',g.evaluate('__t.state'),'host state',h.evaluate('__t.state'))
        h.evaluate("()=>{__hid=false;requestAnimationFrame(window.__f)}"); time.sleep(1.5); a,c=h.evaluate(S),g.evaluate(S); print('back: clocks differ',round((a['t']-c['t']-(a['wall']-c['wall'])/1000)*1000),'ms, rivals host',a['bots'],'guest',c['bots']); b.close()
finally: sv.terminate()
