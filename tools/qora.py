# looks for broken pictures: drives each track in steps and checks the brightness of every frame
import sys,time,json
from playwright.sync_api import sync_playwright
P='/home/kali/Projects/apex-rush/.gen/test.html'
JS="""()=>{const t=__t,T=t.T,R=t.renderer,gl=R.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,px=new Uint8Array(w*4*3),bad=[];let n=0;t.show('paused');
for(let s=30;s<T.len-60;s+=T.len/45)for(const[a,y,dy]of[[0,2.1,-.6],[-5,1.1,1.5]]){const o=T.point(s,a,{}),f=T.point(s+14,a*.6,{});t.camera.clearViewOffset();t.camera.position.set(o.x,o.y+y,o.z);t.camera.lookAt(f.x,f.y+y+dy,f.z);t.camera.updateProjectionMatrix();t.world.update(0,t.camera,t.camera.position,s);t.post.render(t.scene,t.camera,t.q.bloom);let m=0,c=0;for(const k of[.25,.5,.75]){gl.readPixels(0,h*k|0,w,1,gl.RGBA,gl.UNSIGNED_BYTE,px);for(let i=0;i<w*4;i+=16){m+=px[i]+px[i+1]+px[i+2];c+=3}}n++;if(m/c<3)bad.push([Math.round(s),(m/c).toFixed(1)])}return{frames:n,bad}}"""
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist'])
    for tr in sys.argv[1:]:
        pg=b.new_page(viewport={'width':960,'height':540}); err=[]; pg.on('console',lambda m:m.type in('error','warning') and err.append(m.text[:200])); pg.add_init_script("localStorage.setItem('apexRush2',%s)"%json.dumps(json.dumps(dict(track=int(tr),quality='high',stars={'x0':54})))); pg.goto('file://'+P); pg.wait_for_function("window.__t&&__t.state==='home'",timeout=25000)
        print('track',tr,pg.evaluate(JS),err[:3],flush=True); pg.close()
    b.close()
