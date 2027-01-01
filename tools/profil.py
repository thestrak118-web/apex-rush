# where does the time go: renders the same race view with parts switched off, waits for the GPU each time
import sys,time,json
from playwright.sync_api import sync_playwright
P='/home/kali/Projects/apex-rush/.gen/test.html'
JS="""()=>{const t=__t,R=t.renderer,gl=R.getContext(),px=new Uint8Array(4),out={};t.show('paused');
const time=(f,n=14)=>{f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const a=performance.now();let js=0;for(let i=0;i<n;i++){const b=performance.now();f();js+=performance.now()-b;gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}return((performance.now()-a)/n).toFixed(1)+' ms (js '+(js/n).toFixed(1)+')'};
const full=()=>t.post.render(t.scene,t.camera,t.q.bloom),dir=()=>R.render(t.scene,t.camera);
out.full=time(full);out.noBloom=time(()=>t.post.render(t.scene,t.camera,false));out.direct=time(dir);R.shadowMap.autoUpdate=false;out.direct_shadowFrozen=time(dir);
const hide=(name,pick)=>{const l=[];t.scene.traverse(o=>{if((o.isMesh||o.isPoints)&&o.visible&&pick(o)){l.push(o);o.visible=false}});out['no_'+name]=time(dir)+' n='+l.length;l.forEach(o=>o.visible=true)};
const key=o=>{try{return o.material.customProgramCacheKey()}catch{return''}};
hide('ground',o=>key(o).startsWith('ground'));hide('road',o=>key(o)==='road');hide('instances',o=>o.isInstancedMesh);hide('cars',o=>!o.isInstancedMesh&&/body|glass|plastic|carbon|lights|chrome|caliper|tire|rim|brake|accent/.test(o.name));
const s=R.getPixelRatio();R.setPixelRatio(s*.5);out.halfRes=time(dir);R.setPixelRatio(s);R.info.autoReset=true;dir();out.calls=R.info.render.calls;out.tris=R.info.render.triangles;return out}"""
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist'])
    for a in sys.argv[1:]:
        tr,lv=a.split(':'); pg=b.new_page(viewport={'width':1280,'height':720}); pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps(dict(track=int(tr),quality=lv,stars={'x0':54}))))
        pg.goto('file://'+P); pg.wait_for_function("window.__t&&__t.state==='home'",timeout=25000); pg.click('#raceBtn'); pg.wait_for_function("__t.state==='race'",timeout=20000); pg.evaluate("__t.step(1400,()=>({gas:1,steer:0}))"); time.sleep(.5)
        print(a); [print('   ',k,v) for k,v in pg.evaluate(JS).items()]; pg.close()
    b.close()
