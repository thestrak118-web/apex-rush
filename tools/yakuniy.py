# checks the finished build the way a player meets it: yakuniy.py OUT public|single|firefox|portrait
import sys,time,json,threading,http.server,functools,urllib.request,subprocess,base64,os,tempfile
OUT,what=sys.argv[1:3]; R='/home/kali/Projects/apex-rush'
class H(http.server.SimpleHTTPRequestHandler):
    enc=False; bad=[]
    def end_headers(s):
        if s.enc and s.path.endswith('.gz'): s.send_header('Content-Encoding','gzip')
        super().end_headers()
    def log_message(s,f,*a):
        if len(a)>1 and str(a[1])>='400' and 'favicon' not in str(a[0]): s.bad.append(a[:2])
def serve(enc):
    H.enc=enc; h=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R+'/public')); threading.Thread(target=h.serve_forever,daemon=True).start(); return f'http://127.0.0.1:{h.server_address[1]}/'
VIS="id=>!document.getElementById(id).hidden"
if what!='firefox':
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']); err=[]
        k=dict(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True) if what=='portrait' else dict(viewport={'width':1280,'height':720})
        pg=b.new_context(**k).new_page(); pg.on('pageerror',lambda e:err.append(str(e)[:300])); pg.on('console',lambda m:m.type in('error','warning') and err.append(m.text[:200]))
        t=time.time(); pg.goto('file://'+R+'/Apex Rush.html' if what=='single' else serve(what=='public')); pg.wait_for_function(f"({VIS})('home')",timeout=30000); print(what,'menu after',round(time.time()-t,1),'s; hook:',pg.evaluate('typeof window.__t')); time.sleep(1.2); pg.screenshot(path=f'{OUT}/y-{what}-menu.png')
        t=time.time(); pg.click('#raceBtn'); pg.wait_for_function(f"({VIS})('hud')",timeout=20000); print('race screen after',round(time.time()-t,1),'s')
        if what!='portrait': pg.keyboard.down('ArrowUp')
        if what=='portrait': time.sleep(.1)
        time.sleep(9); pg.screenshot(path=f'{OUT}/y-{what}-race.png'); print('km/h',pg.inner_text('#kmh'),'place',pg.inner_text('#posN'))
        if what=='public':
            pg.wait_for_function(f"({VIS})('result')",timeout=110000); pg.keyboard.up('ArrowUp'); time.sleep(2.5); print('result:',pg.inner_text('#result').replace('\n',' | ')[:330]); pg.screenshot(path=f'{OUT}/y-public-result.png'); pg.reload(); pg.wait_for_function(f"({VIS})('home')",timeout=30000); print('after reload coins',pg.inner_text('#coinN'),'best',pg.inner_text('#tBest'))
        else:
            if what=='single': pg.keyboard.up('ArrowUp'); pg.keyboard.press('Escape')
            else: pg.tap('[data-a=pause]')
            time.sleep(.4); print('paused:',pg.evaluate(f"({VIS})('pause')")); pg.click('[data-a=quit]'); time.sleep(.5); print('menu again:',pg.evaluate(f"({VIS})('home')"))
            if what=='portrait': pg.tap('[data-a=garage]'); time.sleep(1.2); pg.screenshot(path=f'{OUT}/y-portrait-garage.png')
        print('errors',err[:5],'bad requests',H.bad); b.close()
else:
    port=4471; g=subprocess.Popen(['geckodriver','--port',str(port)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    def c(m,path,d=None):
        q=urllib.request.Request(f'http://127.0.0.1:{port}{path}',method=m,data=None if d is None else json.dumps(d).encode(),headers={'Content-Type':'application/json'}); return json.load(urllib.request.urlopen(q,timeout=60))['value']
    sid=None
    try:
        time.sleep(1); v=c('POST','/session',{'capabilities':{'alwaysMatch':{'browserName':'firefox','moz:firefoxOptions':{'args':['-headless','--width=1280','--height=800']}}}}); sid='/session/'+v['sessionId']
        js=lambda s:c('POST',sid+'/execute/sync',{'script':s,'args':[]})
        def until(s,n):
            t=time.time()
            while time.time()-t<n:
                if js(s): return round(time.time()-t,1)
                time.sleep(.3)
            return 'TIMEOUT'
        shot=lambda n:open(f'{OUT}/y-firefox-{n}.png','wb').write(base64.b64decode(c('GET',sid+'/screenshot')))
        c('POST',sid+'/url',{'url':serve(False)}); js("window.__e=[];addEventListener('error',e=>__e.push(e.message));addEventListener('unhandledrejection',e=>__e.push(String(e.reason)))")
        print('firefox',v['capabilities']['browserVersion'],'menu after',until("return !document.getElementById('home').hidden",50)); time.sleep(1); shot('menu')
        js("document.getElementById('raceBtn').click()"); print('race screen after',until("return !document.getElementById('hud').hidden",30)); js("dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowUp'}))"); time.sleep(12); shot('race'); print('km/h',js("return document.getElementById('kmh').textContent"),'errors',js('return __e'),H.bad)
    finally:
        if sid: c('DELETE',sid)
        g.terminate()
