# Modelling kit shared by all Apex Rush cars (used by mashina.py and avtolar.py).
# Blender axes: +X right, +Y forward, +Z up, metres. glTF export turns this into -Z forward, +Y up.
import bpy, bmesh, math, os, json, zlib, struct
import numpy as np

class S: pass          # state of the car being built
ST=S()
MATS={}
def reset(hi):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ST.hi=hi; ST.col=bpy.context.scene.collection; ST.parts=[]; ST.skins=[]; ST.wheels=[]; ST.drop=[]; ST.final=[]
    ST.meta=dict(exhausts=[],plate=None,headlights=[],rF=0,rR=0); MATS.clear()
    mat('body',(.004,.09,.62),.28,.35,coat=1); mat('glass',(.006,.008,.011),.06,.2,coat=1)
    mat('plastic',(.012,.012,.013),.55); mat('carbon',(.022,.023,.025),.32,.2,coat=.5)
    mat('lights_red',(.5,.01,.01),.25,emit=(1,.02,.02)); mat('lights_white',(.8,.85,.9),.2,emit=(.8,.9,1))
    mat('tire',(.014,.014,.014),.85); mat('rim',(.42,.44,.47),.28,.9); mat('brake',(.3,.3,.31),.4,.9); mat('caliper',(.75,.28,.02),.4)
    mat('chrome',(.55,.56,.58),.18,1); mat('accent',(.85,.84,.80),.35,coat=1)
def seg(n,least=10): return n if ST.hi else max(least,int(n*.42))   # fewer segments in the light version

def curve(pts):
    """smooth monotone cubic through (t,value) points"""
    pts=sorted(pts); x=np.array([p[0] for p in pts],float); y=np.array([p[1] for p in pts],float)
    h=np.diff(x); d=np.diff(y)/h; m=np.zeros(len(x)); m[0]=d[0]; m[-1]=d[-1]
    for i in range(1,len(x)-1):
        m[i]=0 if d[i-1]*d[i]<=0 else (h[i-1]+h[i])/(h[i-1]/d[i]+h[i]/d[i-1])
    def f(t):
        t=min(max(t,x[0]),x[-1]); i=min(int(np.searchsorted(x,t,side='right'))-1,len(x)-2); i=max(i,0)
        s=(t-x[i])/h[i]
        return float((2*s**3-3*s**2+1)*y[i]+(s**3-2*s**2+s)*h[i]*m[i]+(3*s**2-2*s**3)*y[i+1]+(s**3-s**2)*h[i]*m[i+1])
    return f
bump=lambda t,c,w: math.exp(-((t-c)/w)**2)
lerp=lambda a,b,t:a+(b-a)*t
def mat(name,col,rough=.5,metal=0,emit=None,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=3
    MATS[name]=m; return m
def obj(name,verts,faces,material):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in verts],[],[tuple(f) for f in faces]); me.validate(); me.update()
    o=bpy.data.objects.new(name,me); ST.col.objects.link(o); me.materials.append(MATS[material])
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return o
def active(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
def apply(o,mod): active(o); bpy.ops.object.modifier_apply(modifier=mod.name)
def dup(o,name):
    n=o.copy(); n.data=o.data.copy(); n.name=name; ST.col.objects.link(n); return n
def drop(o): bpy.data.objects.remove(o,do_unlink=True)
def boxgrid(us,vs,ss,pos):
    """surface of a box grid, each vertex placed by pos(u,v,s); also returns vertex -> (i,j,k)"""
    nu,nv,ns=len(us),len(vs),len(ss); idx={}; V=[]; F=[]
    def g(i,j,k):
        if (i,j,k) not in idx: idx[i,j,k]=len(V); V.append(pos(us[i],vs[j],ss[k]))
        return idx[i,j,k]
    for k in(0,ns-1):
        for i in range(nu-1):
            for j in range(nv-1): F.append((g(i,j,k),g(i+1,j,k),g(i+1,j+1,k),g(i,j+1,k)))
    for i in(0,nu-1):
        for j in range(nv-1):
            for k in range(ns-1): F.append((g(i,j,k),g(i,j+1,k),g(i,j+1,k+1),g(i,j,k+1)))
    for j in(0,nv-1):
        for i in range(nu-1):
            for k in range(ns-1): F.append((g(i,j,k),g(i+1,j,k),g(i+1,j,k+1),g(i,j,k+1)))
    return V,F,{n:ijk for ijk,n in idx.items()}
def crease(o,test,val):
    me=o.data; at=me.attributes.get('crease_edge') or me.attributes.new('crease_edge','FLOAT','EDGE')
    for e in me.edges:
        if all(test(k) for k in e.vertices): at.data[e.index].value=val
def subdiv(o,n):
    if not n: return
    m=o.modifiers.new('s','SUBSURF'); m.levels=m.render_levels=n; apply(o,m)
class Skin: pass
def shell(name,us,vs,ss,pos,creases=()):
    """smooth closed skin. .src = untouched copy, .o = the copy that gets cut, .nrm = fine copy that supplies the normals
    creases: (test(i,j,k,nu,nv,ns), value)"""
    k=Skin(); nu,nv,ns=len(us)-1,len(vs)-1,len(ss)-1
    def make(n,level):
        V,F,G=boxgrid(us,vs,ss,pos); o=obj(n,V,F,'body')
        for test,val in creases: crease(o,lambda q:test(*G[q],nu,nv,ns),val)
        subdiv(o,level); return o
    k.src=make(name+'0',2 if ST.hi else 1); k.nrm=k.src if ST.hi else make(name+'n',2); k.o=dup(k.src,name)
    ST.skins.append(k); return k
def along(axis): return {'x':lambda p,t:(t,p[0],p[1]),'y':lambda p,t:(p[0],t,p[1]),'z':lambda p,t:(p[0],p[1],t)}[axis]
def prism(poly,axis,a,b,material='plastic',name='cut'):
    """extrude a 2D polygon. axis x: (y,z); y: (x,z); z: (x,y)"""
    f=along(axis); n=len(poly); V=[f(p,a) for p in poly]+[f(p,b) for p in poly]
    return obj(name,V,[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],material)
def rounded(poly,r,n=4):
    """round polygon corners with quadratic arcs"""
    n=n if ST.hi else 3; out=[]; L=len(poly)
    for i in range(L):
        p0,p,p2=(np.array(poly[(i+k)%L],float) for k in(-1,0,1))
        a=p+(p0-p)/np.linalg.norm(p0-p)*min(r,np.linalg.norm(p0-p)*.45); b=p+(p2-p)/np.linalg.norm(p2-p)*min(r,np.linalg.norm(p2-p)*.45)
        for t in np.linspace(0,1,n): out.append(tuple((1-t)**2*a+2*t*(1-t)*p+t*t*b))
    return out
def inset(poly,d):
    """move polygon edges inwards by d"""
    P=[np.array(p,float) for p in poly]; L=len(P); A=sum(P[i][0]*P[(i+1)%L][1]-P[(i+1)%L][0]*P[i][1] for i in range(L)); s=1 if A>0 else -1; out=[]
    for i in range(L):
        a,b,c=P[i-1],P[i],P[(i+1)%L]; e1=(b-a)/np.linalg.norm(b-a); e2=(c-b)/np.linalg.norm(c-b)
        n1=np.array([-e1[1],e1[0]])*s; n2=np.array([-e2[1],e2[0]])*s; k=n1+n2; k=k/max(.25,1+float(n1@n2)); out.append(tuple(b+k*d))
    return out
def circ(cy,cz,r,n=56):
    n=seg(n,22); return [(cy+r*math.cos(2*math.pi*i/n),cz+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def boolean(o,cutter,op):
    """exact boolean; a cut that eats most of the mesh is a solver failure and is retried with a nudged cutter"""
    if op=='DIFFERENCE':
        keep=o.data.copy(); was=extent(keep)
        for k in range(4):
            cutter.location=(.0007*k,-.0009*k,.0005*k); bpy.context.view_layer.update(); _boolean(o,cutter,op)
            if len(o.data.polygons) and np.all(extent(o.data)>.93*was): bpy.data.meshes.remove(keep); return
            print('Retry boolean',o.name,k); o.data=keep.copy()
        raise RuntimeError('boolean failed on '+o.name)
    _boolean(o,cutter,op)
def extent(me): a=np.array([v.co[:] for v in me.vertices]); return a.max(0)-a.min(0)+1e-6
def _boolean(o,cutter,op):
    m=o.modifiers.new('b','BOOLEAN'); m.object=cutter; m.operation=op; m.solver='EXACT'; m.material_mode='TRANSFER'; apply(o,m)
def keep_outer(o,material):
    """after an intersection keep only the original outer skin, give it the new material"""
    me=o.data; bm=bmesh.new(); bm.from_mesh(me)
    cutidx=[i for i,m in enumerate(me.materials) if m and m.name=='plastic']
    bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index in cutidx],context='FACES')
    for f in bm.faces: f.material_index=0
    bm.to_mesh(me); bm.free(); me.materials.clear(); me.materials.append(MATS[material])
def shift(o,d):
    if d:
        co=[v.co+v.normal*d for v in o.data.vertices]
        for v,c in zip(o.data.vertices,co): v.co=c
def panel(k,poly,axis,a,b,material,gap=.006,sink=0):
    """cut a hole in skin k and put a separate flush panel of another material in it"""
    c=prism(inset(poly,-gap),axis,a,b); i=dup(k.src,'insert'); c2=prism(poly,axis,a,b)
    boolean(i,c2,'INTERSECT'); keep_outer(i,material); boolean(k.o,c,'DIFFERENCE'); drop(c); drop(c2)
    shift(i,-sink); ST.parts.append((i,k)); return i
def inlay(k,poly,axis,a,b,material,lift=0,cutskin=False):
    """thin sheet that follows skin k exactly. cutskin: follow the skin with its holes instead of the whole one"""
    i=dup(k.o if cutskin else k.src,'inlay'); c=prism(poly,axis,a,b); boolean(i,c,'INTERSECT'); keep_outer(i,material); drop(c)
    shift(i,lift); ST.parts.append((i,k)); return i
def cut(k,poly,axis,a,b):
    o=k.o if isinstance(k,Skin) else k; c=prism(poly,axis,a,b); boolean(o,c,'DIFFERENCE'); drop(c)
def recess(k,xs,top,bot,y,bend):
    """shallow pocket in the tail whose floor follows the curve of the tail"""
    R=[[(x,-3,top(x)),(x,-3,bot(x)),(x,y+bend(x),bot(x)),(x,y+bend(x),top(x))] for x in xs]; V=[p for q in R for p in q]; n=len(R)
    c=obj('cut',V,[(4*i+j,4*i+(j+1)%4,4*i+4+(j+1)%4,4*i+4+j) for i in range(n-1) for j in range(4)]+[(0,1,2,3),(4*n-4,4*n-3,4*n-2,4*n-1)],'plastic'); boolean(k.o,c,'DIFFERENCE'); drop(c)
def trim(o,poly,axis,a,b): c=prism(poly,axis,a,b); _boolean(o,c,'DIFFERENCE'); drop(c); keep_outer(o,o.data.materials[0].name)   # cut an open sheet
def groove(k,poly,axis,a,b,w=.005):
    if not ST.hi: return
    o=inset(poly,-w/2); i=inset(poly,w/2); n=len(poly); f=along(axis)
    V=[f(p,t) for t in(a,b) for q in(o,i) for p in q]; F=[]
    for q in range(n):
        l=(q+1)%n; F+=[(q,l,l+n,q+n),(q+2*n,l+2*n,l+3*n,q+3*n),(q,l,l+2*n,q+2*n),(q+n,l+n,l+3*n,q+3*n)]
    c=obj('g',V,F,'plastic'); boolean(k.o,c,'DIFFERENCE'); drop(c)
def piece(o,smooth=40):
    active(o); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); ST.parts.append((o,None)); return o
def strip(pts,w,y0,y1,material,name,bend=lambda x:0):
    """bar of height w following (x,z) points; bend(x) pushes it along y so that it follows the tail"""
    n=len(pts); V=[]; F=[]
    for k,(x,z) in enumerate(pts):
        yy=bend(x); V+=[(x,y0+yy,z+w/2),(x,y0+yy,z-w/2),(x,y1+yy,z-w/2),(x,y1+yy,z+w/2)]
        if k: a=4*(k-1); b=4*k; F+=[(a+i,a+(i+1)%4,b+(i+1)%4,b+i) for i in range(4)]
    F+=[(0,1,2,3),(4*n-4,4*n-3,4*n-2,4*n-1)]; return obj(name,V,F,material)
def slab(poly,axis,a,b,material,name='slab',smooth=40): return piece(prism(poly,axis,a,b,material,name),smooth)
def lathe(prof,n,material,name,axis='y',at=(0,0,0),close=False):
    n=seg(n); V=[];F=[];m=len(prof)
    for i in range(n):
        c,s=math.cos(2*math.pi*i/n),math.sin(2*math.pi*i/n)
        for t,r in prof: V.append((at[0]+r*c,at[1]+t,at[2]+r*s) if axis=='y' else (at[0]+t,at[1]+r*c,at[2]+r*s))
    for i in range(n):
        for k in range(m if close else m-1):
            a=i*m+k;b=i*m+(k+1)%m;c=((i+1)%n)*m+(k+1)%m;d=((i+1)%n)*m+k; F.append((a,b,c,d))
    return obj(name,V,F,material)
def exhaust(x,z,y,r=.060,depth=.19):
    """pipe whose rim ends at y; remembered for the nitro flames"""
    piece(lathe([(y+.005,r-.008),(y-.002,r),(y+.005,r+.006),(y+depth,r+.006),(y+depth,r-.010)],28,'chrome','ex',at=(x,0,z),close=True))
    piece(lathe([(y+.06,.001),(y+.06,r-.007)],28,'plastic','exi',at=(x,0,z))); ST.meta['exhausts'].append((x,y,z))
def loft(rings,material,name,smooth=50):
    """skin over equal closed rings of points, ends capped"""
    m=len(rings[0]); V=[p for r in rings for p in r]; F=[]
    for i in range(len(rings)-1): F+=[(i*m+k,i*m+(k+1)%m,(i+1)*m+(k+1)%m,(i+1)*m+k) for k in range(m)]
    F+=[tuple(range(m)),tuple(range(len(V)-m,len(V)))]; return piece(obj(name,V,F,material),smooth)
AIRFOIL=[(.10,0),(.085,.014),(.03,.024),(-.05,.018),(-.13,.030),(-.135,.024),(-.05,.004),(.04,-.006),(.088,-.008)]
def mirror(s,x,y,z,armin,armz,size=(.09,.13,.10)):
    V,F,_=boxgrid([-1,0,1],[0,.5,1],[0,.5,1],lambda u,v,w:(s*(x+u*size[0]),y+(v-.45)*size[1]*(1-.15*abs(u))-.02*u,z+(w-.5)*size[2])); m=obj('mir',V,F,'body'); subdiv(m,2 if ST.hi else 1); piece(m,60)
    o=x-.035; A=((armin,armz),(o,z-.025))
    piece(obj('arm',[(s*a,y+.01+dy,b) for a,b in A for dy in(.03,-.03)]+[(s*a,y+.01+dy,b-.016) for a,b in A for dy in(.03,-.03)],[(0,1,3,2),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)],'carbon'))
# ---------- wheels ----------
def wheel(name,s,y,r,w,outer,spokes,barrel=.03):
    """spokes: list of spoke paths, each a list of (radius as part of the rim or metres if <1e9, angle, half width, depth part)"""
    o=[]; h=w/2; rr=r*.765
    tp=[(-h*.80,rr),(-h*.97,rr+.018),(-h,r-.045),(-h*.93,r-.016),(-h*.80,r-.003),(-h*.42,r),(-h*.40,r-.008),(-h*.34,r-.008),(-h*.32,r),(h*.32,r),(h*.34,r-.008),(h*.40,r-.008),(h*.42,r),(h*.80,r-.003),(h*.93,r-.016),(h,r-.045),(h*.97,rr+.018),(h*.80,rr)]
    if not ST.hi: tp=[(-h*.80,rr),(-h,r-.045),(-h*.80,r-.003),(h*.80,r-.003),(h*.97,r-.030),(h*.97,rr+.018),(h*.80,rr)]
    o.append(lathe(tp,56,'tire','tire',axis='x'))
    o.append(lathe([(-h*.8,rr+.002),(-h*.8,rr-.02),(h*.55,rr-.03),(h*.80,rr-.016),(h*.86,rr-.004),(h*.84,rr+.006)] if ST.hi else [(-h*.3,rr-.02),(h*.80,rr-.016),(h*.84,rr+.006)],56,'rim','rim',axis='x'))
    V=[];F=[]
    for path in spokes(rr):
        b=len(V)
        if not ST.hi and len(path)>3: path=[path[0],path[len(path)//2],path[-1]]
        for q,(rad,an,wd,xo,th) in enumerate(path):
            c,si=math.cos(an),math.sin(an)
            for e,x in((-1,xo),(1,xo),(1,xo-th),(-1,xo-th)): V.append((h*x,rad*c-e*wd*si,rad*si+e*wd*c))
            if q: a=b+4*(q-1); F+=[(a+i,a+(i+1)%4,a+4+(i+1)%4,a+4+i) for i in range(4)]
    o.append(obj('rim',V,F,'rim'))
    o.append(lathe([(h*.30,.062),(h*.56,.060),(h*.66,.050),(h*.68,.030),(h*.66,.001)],28,'rim','rim',axis='x'))
    o.append(lathe([(h*.02,.06),(h*.02,rr-.055),(h*.14,rr-.055),(h*.14,.06)] if ST.hi else [(h*.14,rr-.055),(h*.14,.05)],44,'brake','brake',axis='x'))
    o.append(lathe([(-h*.3,.001),(-h*.3,rr-.02)],30,'plastic','back',axis='x'))
    for p in o: active(p); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38))
    e=bpy.data.objects.new(name,None); ST.col.objects.link(e)
    for p in o:
        if s<0:
            for v in p.data.vertices: v.co.x*=-1
            p.data.flip_normals()
        p.parent=e
    e.location=(s*(outer-h),y,r); ST.wheels.append((e,o))
def caliper(s,y,r,w,outer,ang):
    h=w/2; cx=s*(outer-h+h*.08); V=[];F=[]; N=7 if ST.hi else 4
    for k in range(N):
        a=math.radians(ang-24+48*k/(N-1))
        for dx,rad in((-.045,r*.765-.085),(.045,r*.765-.085),(.045,r*.765-.026),(-.045,r*.765-.026)): V.append((cx+dx,y+rad*math.cos(a),r+rad*math.sin(a)))
        if k: b=4*(k-1); F+=[(b+i,b+(i+1)%4,b+4+(i+1)%4,b+4+i) for i in range(4)]
    F+=[(0,1,2,3),tuple(range(4*N-4,4*N))]; piece(obj('cal',V,F,'caliper'))
def wheelset(yf,yr,rf,wf,of,rr,wr,or_,spokes,spokes_r=None):
    ST.meta['rF'],ST.meta['rR']=rf,rr
    for nm,s,y,r,w,o in(('wheel_fl',-1,yf,rf,wf,of),('wheel_fr',1,yf,rf,wf,of),('wheel_rl',-1,yr,rr,wr,or_),('wheel_rr',1,yr,rr,wr,or_)):
        wheel(nm,s,y,r,w,o,spokes_r if spokes_r and y<0 else spokes); caliper(s,y,r,w,o,150 if y>0 else 30)
# ---------- finish ----------
def separate(k):
    """split the dark cut walls off the painted skin"""
    o=k.o; me=o.data; dark=[i for i,m in enumerate(me.materials) if m and m.name=='plastic']; w=dup(o,o.name+'_walls')
    for ob,keepdark in((o,False),(w,True)):
        bm=bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if (f.material_index in dark)!=keepdark],context='FACES')
        for f in bm.faces: f.material_index=0
        bm.to_mesh(ob.data); bm.free(); ob.data.materials.clear(); ob.data.materials.append(MATS['plastic' if keepdark else 'body'])
    ST.parts.append((o,k))
    if len(w.data.polygons): piece(w,30)
    else: drop(w)
def join(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]
    if len(objs)>1: bpy.ops.object.join()
    objs[0].name=objs[0].data.name=name; return objs[0]
def finish():
    for k in ST.skins: separate(k)
    xs=[v.co.x for k in ST.skins for v in k.src.data.vertices]; ST.meta['width']=max(xs)-min(xs)
    for k in ST.skins: active(k.nrm); bpy.ops.object.shade_smooth()
    for o,k in ST.parts:
        if k is None: continue
        if not len(o.data.polygons): continue
        active(o); bpy.ops.object.shade_smooth()
        m=o.modifiers.new('n','DATA_TRANSFER'); m.object=k.nrm; m.use_loop_data=True; m.data_types_loops={'CUSTOM_NORMAL'}; m.loop_mapping='POLYINTERP_NEAREST'; apply(o,m)
    for k in ST.skins:
        if k.nrm is not k.src: drop(k.nrm)
        drop(k.src)
    bpy.context.view_layer.update(); groups={}
    for o,_ in ST.parts: groups.setdefault(o.data.materials[0].name,[]).append(o)
    root=bpy.data.objects.new('car',None); ST.col.objects.link(root)
    for n,l in groups.items(): j=join(l,n); j.parent=root; ST.final.append(j)
    for e,o in ST.wheels:
        e.parent=root; g={}
        for p in o: g.setdefault(p.data.materials[0].name,[]).append(p)
        for n,l in g.items(): ST.final.append(join(l,n+'_'+e.name[-2:]))
    bpy.context.view_layer.update(); tot=0; lo=np.full(3,9.); hi=-lo; info=[]
    for o in ST.final:
        o.data.calc_loop_triangles(); t=len(o.data.loop_triangles); tot+=t; info.append(f'{o.name} {t}')
        for v in o.data.vertices: p=np.array(o.matrix_world@v.co); lo=np.minimum(lo,p); hi=np.maximum(hi,p)
    p=ST.meta['plate']
    if p[1] is None:      # rest the number plate on whatever is behind it
        dg=bpy.context.evaluated_depsgraph_get(); ys=[]
        for dx in(-.48,-.25,0,.25,.48):
            for dz in(-.45,0,.45):
                hit,loc,*_=bpy.context.scene.ray_cast(dg,(p[0]+dx*p[3],-6,p[2]+dz*p[4]),(0,1,0))
                if hit: ys.append(loc.y)
        ST.meta['plate']=(p[0],min(ys)-.006,*p[2:]); print('PLATE',round(min(ys),3),round(max(ys),3))
    ST.meta['lo'],ST.meta['hi'],ST.meta['tris']=lo,hi,tot; print('TRIS',tot,'|',', '.join(info[:13]))
def png(path,a):
    """8-bit grey PNG"""
    h,w=a.shape; raw=b''.join(b'\0'+a[y].tobytes() for y in range(h)); ch=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d))
    open(path,'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',w,h,8,0,0,0,0))+ch(b'IDAT',zlib.compress(raw,9))+ch(b'IEND',b''))
def bake_ao(shadow=None,size=(2.9,5.5)):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=64; sc.render.threads_mode='FIXED'; sc.render.threads=7
    w=bpy.data.worlds.new('w'); sc.world=w; w.light_settings.distance=.9
    bpy.ops.mesh.primitive_plane_add(size=12); gr=bpy.context.object
    sc.render.bake.target='VERTEX_COLORS'
    for o in ST.final:
        c=o.data.color_attributes.new('Color','BYTE_COLOR','POINT' if not ST.hi or o.data.materials[0].name in('tire','glass') else 'CORNER'); o.data.color_attributes.active_color=c; o.data.color_attributes.render_color_index=0
        active(o); bpy.ops.object.bake(type='AO')
    drop(gr)
    if not shadow: return
    # soft contact shadow for the road: the same AO baked into an image (top of the image = front of the car)
    bpy.ops.mesh.primitive_plane_add(size=1); g=bpy.context.object; g.scale=(*size,1); g.location.z=.001
    m=bpy.data.materials.new('sh'); m.use_nodes=True; g.data.materials.append(m); im=bpy.data.images.new('sh',128,256,float_buffer=True); im.colorspace_settings.name='Non-Color'
    n=m.node_tree.nodes.new('ShaderNodeTexImage'); n.image=im; m.node_tree.nodes.active=n
    sc.render.bake.target='IMAGE_TEXTURES'; sc.cycles.samples=256; w.light_settings.distance=1.2; active(g); bpy.ops.object.bake(type='AO')
    a=np.array(im.pixels[:],dtype=np.float32).reshape(256,128,4)[::-1,:,0]; drop(g)
    h,wd=a.shape; y,x=np.mgrid[0:h,0:wd]; edge=np.clip(np.minimum(np.minimum(x,wd-1-x)/20,np.minimum(y,h-1-y)/26),0,1); edge=edge*edge*(3-2*edge)
    a=np.clip(1-(1-np.clip(a,0,1))*edge*.94,0,1)**(1/2.2)
    k=np.exp(-np.arange(-3,4)**2/2.); k/=k.sum()
    for ax in(0,1): a=np.apply_along_axis(lambda r:np.convolve(np.pad(r,3,mode='edge'),k,'valid'),ax,a)
    png(shadow,(a*255).round().astype('uint8'))
def export(path):
    bpy.ops.export_scene.gltf(filepath=path,export_format='GLB',export_yup=True,export_apply=True,export_texcoords=False,export_normals=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_cameras=False,export_lights=False,export_animations=False)
    print('GLB',path,os.path.getsize(path))
def write_meta(path,size):
    m=ST.meta; lo,hi=m['lo'],m['hi']; R=lambda l:[round(float(x),3) for x in l]; G=lambda p:R((p[0],p[2],-p[1])); px,py,pz,pw,ph,*t=m['plate']
    json.dump({'length':round(float(hi[1]-lo[1]),3),'width':round(m['width'],3),'height':round(float(hi[2]),3),'wheelRadiusF':m['rF'],'wheelRadiusR':m['rR'],
        'exhausts':[G(p) for p in m['exhausts']],'plate':R((px,pz,-py,pw,ph)),'plateTilt':round(float(t[0]) if t else 0,3),'shadow':R(size),'headlights':[G(p) for p in m['headlights']]},open(path,'w'),indent=1)
