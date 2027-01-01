# two browsers, one race: dost.py OUT track tier scenario(full|hostleaves|guestleaves) port
# TARQOQ=1: like Vercel without Redis: three copies that do not know each other, every connection lands on a random one
# IKKI=1: the friends use two server copies with one Redis, every connection is cut each 12 s and the page moves to a fresh one each 7 s
import sys,time,json,subprocess,os,shutil
from playwright.sync_api import sync_playwright
OUT,tr,tier,what,port=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],sys.argv[5]; R='/home/kali/Projects/apex-rush'; W=f'{R}/.gen/net'; os.makedirs(W,exist_ok=True); shutil.copy(f'{R}/.gen/test.html',f'{W}/index.html')
two=bool(os.environ.get('IKKI')); three=bool(os.environ.get('TARQOQ')); port2=str(int(port)+50) if two else port; E={**os.environ,'ROOT':W,'LAG':'60,30'}; sv=[]
if two: sv.append(subprocess.Popen(['redis-server','--port',str(int(port)+100),'--bind','127.0.0.1','--save','','--dir',OUT],stdout=subprocess.DEVNULL)); E.update(REDIS_URL=f'redis://127.0.0.1:{int(port)+100}',CUT='12000'); time.sleep(.5)
if three:
    E.update(CUT='12000',VERCEL='1'); P3=[str(int(port)+60+i) for i in range(3)]; sv+=[subprocess.Popen(['node',R+'/server/server.mjs'],env={**E,'PORT':x},stdout=subprocess.DEVNULL) for x in P3]
    sv.append(subprocess.Popen(['node','-e',f"require('net').createServer(c=>{{const P=[{','.join(P3)}],s=require('net').connect(P[Math.random()*3|0],'127.0.0.1');c.pipe(s).pipe(c);c.on('error',()=>s.destroy());s.on('error',()=>c.destroy());c.on('close',()=>s.destroy());s.on('close',()=>c.destroy())}}).listen({port},'127.0.0.1')"]))
else:
  for x in dict.fromkeys([port,port2]): sv.append(subprocess.Popen(['node',R+'/server/server.mjs'],env={**E,'PORT':x},stdout=subprocess.DEVNULL))
time.sleep(.6)
BOT="""f=>{const r=__t.race,T=r.T,p=r.player,o=r.step;r.step=(i,d)=>{const v=Math.max(p.v,12),k=T.k(p.s+45)*620,aim=Math.max(-5,Math.min(5,k)),need=T.k(p.s+v*.12)*v,st=(.4*need+((aim-p.a)*1.2-p.psi*v)*2.2/v)/Math.min(1.25,.34+19/v);let m=200;for(let e=0;e<p.v*2;e+=12)m=Math.min(m,Math.sqrt(p.spec.grip*f/(Math.abs(T.k(p.s+e))+1e-5)+50*e));o(p.fin?i:{steer:Math.max(-1,Math.min(1,st)),gas:1,brake:p.v>m?1:0,nitro:p.nitro>.5||p.boost&&p.nitro>.05},d)}}"""
NOW="()=>{const r=__t.race;if(!r)return{state:__t.state};return{state:__t.state,t:+r.t.toFixed(2),wall:Date.now(),me:+r.player.prog.toFixed(1),friend:+r.cars[1].prog.toFixed(1),bots:r.cars.slice(2).map(c=>Math.round(c.prog)),fin:[r.player.fin,r.cars[1].fin].map(x=>+x.toFixed(2)),order:r.order.map(c=>{const i=r.cars.indexOf(c);return i===0?'me':i===1?'friend':i-1}).join(' ')}}"
try:
    with sync_playwright() as p:
        b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding','--disable-background-timer-throttling']); err=[]
        def page(n,url,car):
            pg=b.new_context(viewport={'width':960,'height':540}).new_page(); pg.on('pageerror',lambda e:err.append(n+': '+str(e)[:300])); pg.on('console',lambda m:m.type in('error','warning') and err.append(n+': '+m.text[:200])); pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps(dict(quality='low',car=car,own=['apex',car])))); pg.goto(url); pg.wait_for_function("window.__t&&['home','lobby'].includes(__t.state)",timeout=30000); return pg
        U=f'http://127.0.0.1:{port}/'; h=page('host',U,'apex'); h.click('[data-a=friend]'); time.sleep(.3); h.screenshot(path=f'{OUT}/d-1-lobby.png'); h.click('[data-a=host]'); h.wait_for_function("__t.net.code.length===5",timeout=8000); time.sleep(.3); code=h.inner_text('#lCodeBig'); h.screenshot(path=f'{OUT}/d-2-room.png')
        g=page('guest',f'http://127.0.0.1:{port2}/?room='+code,'bulwark');
        if two or three: [x.evaluate("()=>{__t.net.swap=7000;window.__ws=0;const W=WebSocket;window.WebSocket=function(...a){__ws++;return new W(...a)};window.WebSocket.prototype=W.prototype}") for x in(h,g)]
        h.wait_for_function('__t.net.peer',timeout=15000); time.sleep(1.6); h.click(f'[data-ltrack="{tr}"]'); h.click(f'[data-ltier="{tier}"]'); time.sleep(.5); h.screenshot(path=f'{OUT}/d-3-host.png'); g.screenshot(path=f'{OUT}/d-3-guest.png'); print('code',code,'| guest sees:',g.inner_text('#lNote'),g.inner_text('#lPing'))
        h.click('#lGo')
        for x in(h,g): x.wait_for_function("__t.state==='race'",timeout=40000)
        h.evaluate(BOT,1.2); g.evaluate(BOT,1.1); time.sleep(6)
        for i in range(2):
            A,B=h.evaluate(NOW),g.evaluate(NOW); d=(B['wall']-A['wall'])/1000; print('race clocks differ by',round((B['t']-A['t']-d)*1000),'ms | host',A['me'],A['friend'],A['bots'],'| guest',B['friend'],B['me'],B['bots']); time.sleep(3)
        h.screenshot(path=f'{OUT}/d-4-host.png'); g.screenshot(path=f'{OUT}/d-4-guest.png')
        if what=='full':
            g.keyboard.press('p'); time.sleep(.5); q=g.evaluate(NOW); time.sleep(1); print('menu open on guest, race goes on:',round(g.evaluate(NOW)['t']-q['t'],2),'s in 1 s;',g.inner_text('#pTitle')); g.screenshot(path=f'{OUT}/d-5-menu.png'); g.keyboard.press('p')
        if what=='hostleaves': h.keyboard.press('p'); time.sleep(.3); h.click('[data-a=quit]'); time.sleep(.6); print('host state',h.evaluate('__t.state')); g.screenshot(path=f'{OUT}/d-6-left.png'); x=g.evaluate(NOW); time.sleep(2); y=g.evaluate(NOW); print('rivals still move on guest:',[v-u for u,v in zip(x['bots'],y['bots'])],'friend car',round(y['friend']-x['friend']))
        if what=='guestleaves': g.context.close(); time.sleep(.6); x=h.evaluate(NOW); time.sleep(2); y=h.evaluate(NOW); print('friend car goes on for host:',round(y['friend']-x['friend']),'toast:',h.inner_text('#toast'))
        L=[(n,x) for n,x in(('host',h),('guest',g)) if not(what=='hostleaves' and n=='host' or what=='guestleaves' and n=='guest')]
        for n,x in L: x.wait_for_function("__t.state==='result'",timeout=100000)
        time.sleep(3.2)
        if two or three: print('new connections during the race:',*[v for n,x in L for v in(n,x.evaluate('__ws'))])
        for n,x in L: print(n,x.evaluate(NOW)['order'],x.evaluate(NOW)['fin'],'|',x.inner_text('#result').replace('\n',' ')[:330]); x.screenshot(path=f'{OUT}/d-7-{what}-{n}.png')
        if what=='full':
            h.click('[data-a=again]'); time.sleep(.2)
            for x in(h,g): x.wait_for_function("__t.state==='race'&&__t.race.t<8",timeout=40000)
            print('second race started on both:',h.evaluate(NOW)['t'],g.evaluate(NOW)['t']); g.keyboard.press('p'); time.sleep(.2); g.click('[data-a=quit]'); time.sleep(.8); print('guest',g.evaluate('__t.state'),'| host toast',h.inner_text('#toast'))
        else:
            x=L[0][1]; x.click('[data-a=lobby]'); time.sleep(.3); print('lobby:',x.inner_text('#lNote'),x.inner_text('#lCodeBig') if x.is_visible('#lCodeBig') else '(no room)')
        print('errors',err[:6]); b.close()
finally: [x.terminate() for x in sv]
