# Apex Rush — original, unbranded cars.
# Run: blender -b -P tools/mashina.py -- OUT_DIR CAR_ID [AO] [HI|LO]
#   CAR_ID  apex pipkin bulwark tideline nyx        (shapes live in avtolar.py, the modelling kit in yasash.py)
#   AO      bake shading and export CAR_ID.glb, CAR_ID-lo.glb, CAR_ID-soya.png, CAR_ID.json into OUT_DIR
#   without AO only CAR_ID.blend / CAR_ID-lo.blend are saved (for previews); HI or LO builds just that version
#   env BLEND_DIR: where to keep the .blend files (also together with AO)
import sys,os
T=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,T); sys.dont_write_bytecode=True
import bpy,yasash as y,avtolar
a=sys.argv[sys.argv.index('--')+1:]; OUT,CAR,opt=a[0],a[1],a[2:]; BD=os.environ.get('BLEND_DIR') or (None if 'AO' in opt else OUT)
os.makedirs(OUT,exist_ok=True)
for lod in('HI','LO'):
    if ('HI' in opt or 'LO' in opt) and lod not in opt: continue
    y.reset(lod=='HI'); size=getattr(avtolar,CAR)(); y.finish(); name=os.path.join(OUT,CAR+('' if lod=='HI' else '-lo'))
    if 'AO' in opt:
        y.bake_ao(os.path.join(OUT,CAR+'-soya.png') if lod=='HI' else None,size); y.export(name+'.glb')
        if lod=='HI': y.write_meta(os.path.join(OUT,CAR+'.json'),size)
    if BD: bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BD,os.path.basename(name)+'.blend'))
