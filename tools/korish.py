# preview render: blender -b mashina.blend -P korish.py -- out.png view [w h samples]
import bpy,sys,math
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; out,view=a[0],a[1]; w,h,s=(int(x) for x in (a[2:5] or (960,540,40)))
sc=bpy.context.scene; C=sc.collection
V={'rear34':((-4.45,-5.0,1.35),(0,-.1,.55),40),'chase':((0,-6.6,2.2),(0,8,.2),50),'front34':((4.2,5.0,1.5),(0,.1,.5),40),'side':((-9,0,.9),(0,0,.6),30),'top':((.01,-1.5,8),(0,0,.5),36),'rear':((0,-6.5,.95),(0,0,.62),24),'front':((0,6.5,.95),(0,0,.55),26)}[view]
c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); C.objects.link(o); o.location=V[0]; o.rotation_euler=(Vector(V[1])-Vector(V[0])).to_track_quat('-Z','Y').to_euler(); c.angle=math.radians(V[2]); sc.camera=o
L=bpy.data.lights.new('sun','SUN'); L.energy=3; L.angle=.05; l=bpy.data.objects.new('sun',L); C.objects.link(l); l.rotation_euler=(math.radians(48),0,math.radians(-35))
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; nt=W.node_tree; bg=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeValToRGB')
nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],r.inputs[0]); nt.links.new(r.outputs[0],bg.inputs[0])
e=r.color_ramp.elements; e[0].position=0; e[0].color=(.28,.17,.10,1); e[1].position=1; e[1].color=(.25,.42,.75,1); m=e.new(.06); m.color=(.95,.85,.72,1)
bpy.ops.mesh.primitive_plane_add(size=60); g=bpy.context.object; gm=bpy.data.materials.new('g'); gm.use_nodes=True; gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.09,.09,.095,1); g.data.materials.append(gm)
sc.render.engine='CYCLES'; sc.cycles.samples=s; sc.cycles.use_denoising=True; sc.render.resolution_x=w; sc.render.resolution_y=h; sc.view_settings.view_transform='AgX'; sc.render.filepath=out; sc.render.threads_mode='FIXED'; sc.render.threads=5
bpy.ops.render.render(write_still=True)
