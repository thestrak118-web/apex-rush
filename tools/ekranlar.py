import sys,time,json,base64
from playwright.sync_api import sync_playwright
OUT,what=sys.argv[1:3]; P='/home/kali/Projects/apex-rush/.gen/test.html'; sys.path.insert(0,'/home/kali/Projects/apex-rush/tools')
SAVE=dict(coins=5200,car='apex',own=['apex','pipkin'],stars={'pass0':3,'pine0':2,'pass1':1},up={'apex':{'engine':2,'tyres':1,'nitro':0}},best={'pass0':57.31},quality='high')
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist'])
    def page(save=SAVE,**k):
        c=b.new_context(**{'viewport':{'width':1280,'height':720},**k}); pg=c.new_page(); pg.on('pageerror',lambda e:print('ERR',str(e)[:400])); pg.on('console',lambda m:m.type in('error','warning') and print('LOG',m.text[:300]))
        pg.add_init_script("if(!localStorage.apexRush2)localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps(save))); pg.goto('file://'+P); pg.wait_for_function("window.__t&&__t.state==='home'",timeout=25000); return pg
    if what=='garage':
        pg=page(); pg.click('[data-a=garage]'); time.sleep(.6)
        for c in('apex','pipkin','bulwark','tideline','nyx'): pg.click(f'[data-car={c}]'); time.sleep(.9); pg.screenshot(path=f'{OUT}/g-{c}.png')
    if what=='flow':
        pg=page(); pg.screenshot(path=f'{OUT}/f-home.png'); pg.click('[data-a=settings]'); time.sleep(.3); pg.screenshot(path=f'{OUT}/f-set.png'); pg.click('[data-a=closeset]'); pg.click('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); time.sleep(1.3); pg.screenshot(path=f'{OUT}/f-count.png')
        pg.keyboard.press('p'); time.sleep(.3); pg.screenshot(path=f'{OUT}/f-pause.png'); pg.keyboard.press('p'); time.sleep(.2); print('resumed',pg.evaluate('__t.state'))
        pg.evaluate("()=>{const f=r=>{const p=r.player,T=r.T,k=T.k(p.s+25),need=Math.abs(T.k(p.s+45))*p.v*p.v,aim=Math.max(-5,Math.min(5,k*700)),st=Math.max(-1,Math.min(1,(aim-p.a)*.28-p.psi*3.2+T.k(p.s+4)*60));return{steer:Math.abs(st)>.2?Math.sign(st):0,gas:1,brake:need>p.spec.grip*1.2?1:0,drift:need>p.spec.grip,nitro:p.nitro>.6}};let g=0;while(!__t.race.player.fin&&g++<40000)__t.step(1,f)}"); time.sleep(2.8); print('after finish',pg.evaluate('__t.state'),pg.evaluate('__t.save')); pg.screenshot(path=f'{OUT}/f-result.png')
        pg.click('#nextBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); print('next race on',pg.evaluate('__t.T.id'))
    if what=='phone':
        pg=page(viewport={'width':844,'height':390},device_scale_factor=2,is_mobile=True,has_touch=True); pg.screenshot(path=f'{OUT}/p-home.png'); pg.tap('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); pg.evaluate("__t.step(900,()=>({gas:1,steer:0}))"); time.sleep(.5); print('touch v',pg.evaluate('__t.race.player.v')); pg.screenshot(path=f'{OUT}/p-race.png');
        pg=page(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True); pg.screenshot(path=f'{OUT}/p-port.png')
    if what=='air':
        for i in(2,0,4):
            pg=page({**SAVE,'track':i,'stars':{'x':54}}); d=pg.evaluate("()=>{const T=__t.T,o=T.at(T.len*.3);__t.show('paused');return __t.shot([o.x+230,o.y+190,o.z+260],[o.x-40,o.y,o.z-60])}"); open(f'{OUT}/a{i}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
