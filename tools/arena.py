"""Blender 5.3 · render the empty venue and the close-up shuttle for the title screen.
   blender -b --factory-startup -P tools/arena.py [-- preview]
"""
from pathlib import Path
from math import sin, cos, pi
from mathutils import Vector
from random import Random
import sys
import bpy

dest = Path(__file__).resolve().parents[1] / "frontend/arena/media"
preview = 'preview' in sys.argv
rng = Random(31)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=6 if preview else 20
sc.cycles.use_denoising=True
sc.cycles.max_bounces=3
sc.render.resolution_percentage=50 if preview else 100
sc.render.image_settings.file_format='WEBP'
sc.render.image_settings.quality=94
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.world=bpy.data.worlds.new('Nuit')
sc.world.color=(0.012,0.038,0.07)

def material(name,rgb,metal=0,rough=.4,light=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    node=m.node_tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value=(*rgb,1)
    node.inputs['Metallic'].default_value=metal
    node.inputs['Roughness'].default_value=rough
    if light:
        node.inputs['Emission Color'].default_value=(*rgb,1)
        node.inputs['Emission Strength'].default_value=light
    return m

def lamp(pos,target,w,size,color):
    bpy.ops.object.light_add(type='AREA',location=pos)
    ob=bpy.context.object
    ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
    ob.data.energy=w
    ob.data.size=size
    ob.data.color=color

def camera(pos,target,lens):
    bpy.ops.object.camera_add(location=pos)
    cam=sc.camera=bpy.context.object
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    return cam

def render(name,w,h):
    sc.render.resolution_x=w
    sc.render.resolution_y=h
    sc.render.filepath=str(dest/(name+'.webp'))
    bpy.ops.render.render(write_still=True)

# The real in-game model, lit for a close-up at the front of the deck.
bpy.ops.import_scene.gltf(filepath=str(dest.parents[1]/'src/assets/render/shuttle.glb'))
bird = bpy.data.objects.new('Volant',None)
sc.collection.objects.link(bird)
for ob in list(sc.objects):
    if ob != bird and not ob.parent: ob.parent=bird
bird.rotation_euler=Vector((.84,.46,.39)).normalized().to_track_quat('Z','Y').to_euler()
for m in bpy.data.materials:
    if 'Lacquer' in m.name:
        m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.015,.73,.81,1)
sc.render.film_transparent=True
sc.render.image_settings.color_mode='RGBA'
sc.world.color=(.18,.27,.39)
lamp((-3,-4,5),(0,0,0),690,3.8,(1,.96,.85))
lamp((4,-3,-1),(0,0,0),160,2.4,(.4,.74,1))
lamp((2,2,1),(0,0,0),850,2,(.18,.9,1))
lamp((-2,3,-2),(0,0,0),470,2.4,(.26,.51,1))
camera((0,-7.3,1),(.12,0,.19),60)
render('volant',960,840)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
sc.render.film_transparent=False
sc.render.image_settings.color_mode='RGB'
sc.world.color=(.012,.025,.06)

# Aggregate the stands by material. Place the net and court in metres.
parts={}
def box(x,y,z,w,d,h,m,a=0):
    v,f=parts.setdefault(m,([],[]))
    n=len(v)
    for i,j,k in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:
        v.append((x+(cos(a)*i*w-sin(a)*j*d)/2,y+(sin(a)*i*w+cos(a)*j*d)/2,z+k*h/2))
    for face in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]:
        f.append([n+j for j in face])
metal=material('Ardoise',(.018,.048,.083),.6,.38)
rail=material('Aluminium',(.13,.25,.32),.75,.28)
seats=[material('Sièges',(.012,.065+i*.023,.11+i*.038),.26) for i in range(5)]
boards=material('Parquet',(.049,.112,.128),.29,.34)
court=material('Tapis',(.008,.204,.128),.24,.32)
paint=material('Peinture',(.55,.79,.78),.16,.33)
tape=material('Bande',(.76,.92,1),.2,.37)
cyan=material('LED',(.018,.7,.95),.12,.22,1.9)
led=material('Lampes',(.39,.84,1),.1,.2,9)
black=material('Cordage',(.004,.009,.021))
for m in [court,boards,paint]:
    nt=m.node_tree
    tex=nt.nodes.new('ShaderNodeTexNoise')
    tex.inputs['Scale'].default_value=420
    bump=nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.19
    bump.inputs['Distance'].default_value=.007
    nt.links.new(tex.outputs['Fac'],bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'],nt.nodes.get('Principled BSDF').inputs['Normal'])
box(0,0,-.055,60,55,.1,boards)
box(0,0,0,7.35,15,.029,court)
for x in [-3.05,-2.59,2.59,3.05]:box(x,0,.016,.04,13.4,.002,paint)
for y in [-6.7,-5.94,-1.98,1.98,5.94,6.7]:box(0,y,.016,6.14,.04,.002,paint)
for k in [-1,1]:
    box(0,4.34*k,.016,.04,4.72,.002,paint)
    x=3.12*k
    box(x,0,.78,.062,.062,1.56,rail)
    box(x,0,.085,.24,.52,.16,metal)
    box(x,0,1.53,.08,.08,.06,cyan)
for i in range(205):box(-3.06+i*.03,0,1.16,.004,.004,.76,black)
for i in range(26):box(0,0,.78+.03*i,6.15,.004,.004,black)
box(0,0,1.54,6.21,.018,.055,tape)
box(0,0,.78,6.21,.014,.012,tape)
# Eight sections of raked, empty seating wrap around the far end of the hall.
for j in range(-5,6):
    a=j*.355
    def stand(x,r,z,w,d,h,m):
        box(x*cos(a)+r*sin(a),x*-sin(a)+r*cos(a),z,w,d,h,m,-a)
    stand(0,19,6,6.95,.3,15,metal)
    stand(0,9,.48,3.21,.18,.96,metal)
    stand(0,8.90,.94,3.18,.05,.024,cyan)
    for row in range(14):
        r=9.4+row*.63
        h=.84+row*.325
        stand(0,r,h,r*.36,.66,.28,metal)
        n=int((r*.36-.6)/.49)
        for i in range(n):
            x=(i-(n-1)/2)*.49
            m=rng.choice(seats)
            stand(x,r,h+.35,.44,.4,.073,m)
            stand(x,r+.19,h+.52,.44,.068,.36,m)
    for z in [5.82,6.5,8.9,10]:
        stand(0,17.8,z,6.55,.29,.26,metal)
    stand(0,17.6,6.21,6.39,.075,.05,cyan)
    for x in [-2.97,0,2.97]:stand(x,18.3,9,.13,.2,7,rail)
    # Suspended rectangular sports lighting units.
    if j%2!=0:
        stand(0,13.4,6.96,3,.43,1,metal)
        for x in [-1.32,1.32]:stand(x,13.4,9,.07,.07,4,rail)
        for u in range(8):
            for t in range(2):
                stand((u-3.5)*.352,13.14,6.98+(t-.5)*.4,.196,.05,.194,led)
for x in range(-18,20,3):
    box(x,4,10.6,.24,35,.44,metal)
box(0,4,11.1,50,45,.4,metal)
for m,(v,f) in parts.items():
    me=bpy.data.meshes.new(m.name)
    me.from_pydata(v,[],f)
    ob=bpy.data.objects.new(m.name,me)
    me.materials.append(m)
    sc.collection.objects.link(ob)
lamp((.7,1,7),(0,-2,0),620,5,(.43,.95,1))
lamp((2,-4,5),(1,-3,0),310,3.5,(.28,.97,.94))
for s in [-1,1]:
    lamp((s*5,6,7),(0,-4,0),720,3,(.24,.72,1))
    lamp((s*9,8,7),(s*10,12,2),260,4,(.13,.53,.9))
cam=camera((1.68,-7.65,1.68),(.48,.4,2.14),24.5)
cam.data.dof.use_dof=True
cam.data.dof.focus_distance=3.25
cam.data.dof.aperture_fstop=1.28
# Camera diffusion restricted to actual fixtures.
nt=bpy.data.node_groups.new('Diffuseur','CompositorNodeTree')
sc.compositing_node_group=nt
nt.interface.new_socket(name="Image",in_out="OUTPUT",socket_type="NodeSocketColor")
source=nt.nodes.new('CompositorNodeRLayers')
glare=nt.nodes.new('CompositorNodeGlare')
glare.inputs['Type'].default_value='Fog Glow'
glare.inputs['Quality'].default_value='High'
out=nt.nodes.new('NodeGroupOutput')
nt.links.new(source.outputs[0],glare.inputs[0])
nt.links.new(glare.outputs[0],out.inputs[0])
render('gymnase',2304,1440)
