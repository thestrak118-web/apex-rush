# TIK=1: portrait phone
# the result view: marra.py OUT track:pace ...   (pace 1 = drives well, .5 = arrives last). Skips to the finish, then takes pictures 1, 8 and 12 s into the result view.
import sys,time,json,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1]; P='/home/kali/Projects/apex-rush/.gen/test.html'
SAVE=dict(coins=50000,car='apex',own=['apex','pipkin','bulwark','tideline','nyx'],stars={f'{t}{k}':3 for t in('pass','pine','coast','neon','snow','storm') for k in range(3)},quality='high')
BOT="""r=>{const p=r.player,T=r.T,v=Math.max(p.v,12),k=T.k(p.s+45)*620,aim=Math.max(-5,Math.min(5,k)),need=T.k(p.s+v*.12)*v,st=(.4*need+((aim-p.a)*1.2-p.psi*v)*2.2/v)/Math.min(1.25,.34+19/v);let m=200*F;for(let e=0;e<p.v*2;e+=12)m=Math.min(m,Math.sqrt(p.spec.grip*1.2*F/(Math.abs(T.k(p.s+e))+1e-5)+50*e));if(F<1)m=Math.min(m,52);return{steer:Math.max(-1,Math.min(1,st)),gas:p.v<m?1:0,brake:p.v>m+3?1:0,nitro:F>=1&&p.nitro>.4}}"""
SEE="""()=>{const r=__t.race,h=r.player,cam=__t.camera;cam.updateMatrixWorld();return{place:h.rank,v:r.cars.map(c=>Math.round(c.v)),pos:r.cars.map(c=>Math.round(c.prog-r.T.total)),a:r.cars.map(c=>+c.a.toFixed(1))}}"""
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist'])
    for a in sys.argv[2:]:
        i,_,f=a.partition(':'); logs=[]; pg=b.new_page(viewport={'width':390,'height':844} if os.environ.get('TIK') else {'width':1280,'height':720}); pg.on('console',lambda m:m.type in('error','warning') and logs.append(m.text[:300])); pg.on('pageerror',lambda e:logs.append('ERR '+str(e)[:300]))
        pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps({**SAVE,'track':int(i)}))); pg.goto('file://'+P); pg.wait_for_function("window.__t&&__t.state==='home'",timeout=30000)
        pg.click('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=25000); time.sleep(.3)
        pg.evaluate("([b,F])=>{const f=eval(b);let g=0;while(!__t.race.player.fin&&g++<60000)__t.step(1,f)}",[BOT,float(f or 1)])
        pg.wait_for_function("__t.state==='result'",timeout=15000); t0=time.time()
        for n,at in enumerate((1,8,12)):
            time.sleep(max(0,at-(time.time()-t0))); print(i,at,'s',pg.evaluate(SEE)); pg.screenshot(path=f'{OUT}/m{i}-{n}.png')
        print('  logs',logs[:5]); pg.close()
    b.close()
