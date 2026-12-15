"""Rebuild the in-game artwork: blender -b --factory-startup -P tools/equipment.py
All sizes are in stylized model units. The long axis of the shuttle is local Z.
"""
from pathlib import Path
from math import sin, cos, radians, pi, sqrt
from mathutils import Vector
import bpy

dest = Path(__file__).resolve().parents[1] / 'frontend/src/assets/render'
dest.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=10
sc.cycles.use_denoising=True
sc.render.resolution_x=sc.render.resolution_y=640
sc.render.resolution_percentage=100
sc.render.film_transparent=True
sc.render.image_settings.file_format='WEBP'
sc.render.image_settings.color_mode='RGBA'
sc.render.image_settings.quality=93
sc.render.threads_mode='FIXED'
sc.render.threads=5
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.world=bpy.data.worlds.new('Studio')
sc.world.color=(0.24,0.28,0.42)

def material(name,rgb,metal=0,rough=0.35):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*rgb,1)
    m.use_nodes=True
    shader=m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=m.diffuse_color
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=rough
    return m

white=material('Porcelain',(0.89,0.94,1),0.14)
pearl=material('Feathers',(0.79,0.87,1),0.24,0.26)
carbon=material('Graphite',(0.012,0.016,0.036),0.48,0.26)
blue=material('Titanium',(0.27,0.41,0.68),0.84,0.22)
gold=material('Brass',(0.96,0.46,0.072),0.79,0.22)
accent=material('Lacquer',(0.98,0.51,0.013),0.5,0.21)
thread=material('String',(0.72,0.79,0.88),0.36,0.42)

def mesh(name,verts,faces,m,parent=None,smooth=True):
    geo=bpy.data.meshes.new(name)
    geo.from_pydata(verts,[],faces)
    geo.update()
    obj=bpy.data.objects.new(name,geo)
    sc.collection.objects.link(obj)
    obj.parent=parent
    if m: geo.materials.append(m)
    if smooth:
        for poly in geo.polygons: poly.use_smooth=True
    return obj

def group(name):
    obj=bpy.data.objects.new(name,None)
    sc.collection.objects.link(obj)
    return obj

def lathe(profile,mat,parent,n=64):
    pts=[(r*cos(t*2*pi/n),r*sin(t*2*pi/n),z) for z,r in profile for t in range(n)]
    return mesh('Turned',pts,[(k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i) for i in range(n) for k in range(len(profile)-1)],mat,parent)

def tube(points,rad,mat,parent,loop=False,sides=8):
    verts=[]
    pts=[Vector(p) for p in points]
    for i,pt in enumerate(pts):
        d=(pts[(i+1)%len(pts) if loop else min(i+1,len(pts)-1)]-pts[i-1 if loop else max(0,i-1)]).normalized()
        a=d.cross(Vector((0,1,0) if abs(d.y)<.98 else (1,0,0))).normalized()
        b=d.cross(a)
        for j in range(sides):
            ang=j*2*pi/sides
            verts.append(pt+rad*(cos(ang)*a+sin(ang)*b))
    faces=[(i*sides+j,i*sides+(j+1)%sides,((i+1)*sides+(j+1)%sides)%len(verts),((i+1)*sides+j)%len(verts)) for i in range(len(pts) if loop else len(pts)-1) for j in range(sides)]
    return mesh('Filament',verts,faces,mat,parent)

bird=group('Match shuttle')
# Rounded, two-piece cork, colored binding, flared 16-feather skirt.
# Length 2.98, skirt diameter ~2.34, cork diameter 0.94.
lathe([(-1.04-.47*cos(a*pi/32),.47*sin(a*pi/32)) for a in range(17)]+[(-.785,.47),(-.755,.45),(-.75,0)],white,bird)
lathe([(-.968,.471),(-.95,.482),(-.774,.481),(-.755,.458)],carbon,bird)
lathe([(-.9,.485),(-.812,.485)],accent,bird)
lathe([(-.994,.47),(-.965,.476)],gold,bird)
def skirt(z):
    u=(z+.77)/2.24
    return .346+.768*u+.044*u*u
for i in range(16):
    theta=i*2*pi/16
    def vane(z,x=0,bump=0):
        r=skirt(z)+bump
        a=theta+.038*(z+.77)+x*.19
        return (r*cos(a)-x*sin(a),r*sin(a)+x*cos(a),z)
    tube([vane(z,0,.009) for z in (-.77,-.44,-.15,.12,.58,1,1.34)],.026,white,bird,sides=8)
    profile=[(-.08,.025),(.045,.13),(.23,.17),(.69,.212),(1.19,.259),(1.29,.252),(1.385,.201),(1.446,.122),(1.47,.012)]
    points=[vane(z,w*t,-abs(t)*.052+t*.041) for z,w in profile for t in (-1,-.46,0,.46,1)]
    f=mesh('Flight',points,[(k*5+j,k*5+j+1,k*5+j+6,k*5+j+5) for k in range(len(profile)-1) for j in range(4)],pearl,bird)
    f.modifiers.new('Thickness','SOLIDIFY').thickness=.016
    for j in range(9):
        z=.14+j*.122
        w=.114+.09*z
        for direction in [-1,1]:
            tube([vane(z,0,.002),vane(z+.114,w*direction,-.037+direction*.036)],.005,white,bird,sides=3)
for z in (-.514,-.243,-.128):
    r=skirt(z)
    lathe([(z-.027,r+.006),(z-.025,r+.03),(z+.026,r+.05),(z+.028,r+.026)],white,bird)
    if z==-.243: lathe([(z-.012,r+.039),(z+.011,r+.048)],blue,bird)

# Real mesh for the playing surface, with finer ridges reserved for close-up stills.
bpy.ops.object.select_all(action='DESELECT')
for ob in bird.children:
    if ob.name.startswith('Filament') and len(ob.data.vertices)<=9: continue
    ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(dest/'shuttle.glb'), use_selection=True, export_materials='EXPORT', export_yup=True, export_apply=True)

rac=group('Racket')
def oval(t,w=1):
    return (.82*w*cos(t)*(1+.095*sin(t)),0,.55+1.06*w*sin(t))
for radius,w,dy,m in [(.068,1,0,carbon),(.029,1.014,-.056,accent),(.014,.95,-.041,gold)]:
    tube([Vector(oval(i*pi/60,w))+Vector((0,dy,0)) for i in range(120)],radius,m,rac,True,12)
for i in range(-9,10):
    c=i/10
    k=sqrt(1-c*c)
    tube([(.82*c*(1+.095*s),0,.55+1.06*s) for s in (-k,k)],.008,thread,rac,sides=5)
for i in range(-11,12):
    c=i/12
    x=.82*sqrt(1-c*c)*(1+.095*c)
    tube([(-x,-.004,.55+1.06*c),(x,-.004,.55+1.06*c)],.008,thread,rac,sides=5)
lathe([(-3.55,.053),(-.57,.056),(-.46,.092)],carbon,rac)
lathe([(-1.5,.055),(-.63,.061)],accent,rac)
lathe([(-.72,.063),(-.667,.063)],gold,rac)
lathe([(-3.65,.115),(-2.51,.114),(-2.39,.057)],carbon,rac)
cup=group('Cup')
lathe([(-1.46,0),(-1.46,.76),(-1.39,.77),(-1.33,.75),(-1.30,.65),(-1.12,.62),(-1.1,0)],carbon,cup)
lathe([(-1.35,.76),(-1.3,.77),(-1.26,.67)],gold,cup)
lathe([(-1.11,0),(-1.11,.59),(-1.05,.59),(-.96,.45),(-.85,.29),(-.45,.155),(-.34,.19),(-.29,.29),(-.24,.29),(-.22,.23),(-.18,.27),(-.13,.43),(.02,.58),(.2,.72),(.41,.8),(.65,.87),(1.1,.94),(1.2,.98),(1.24,.95),(1.2,.89),(.7,.82),(.45,.75),(.2,.66),(.04,.5),(-.03,0)],gold,cup)
for s in (-1,1):
    tube([(s*.87,0,.9),(s*1.14,0,1.01),(s*1.32,0,.96),(s*1.36,0,.8),(s*1.28,0,.52),(s*1.08,0,.29),(s*.9,0,.24),(s*.65,0,.11)],.065,gold,cup)
def light(loc,energy,size,color):
    bpy.ops.object.light_add(type='AREA',location=loc)
    ob=bpy.context.object
    ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
    ob.data.energy=energy
    ob.data.shape='DISK'
    ob.data.size=size
    ob.data.color=color
    return ob.data
light((-4,-5,6),680,4.4,(1,.96,.9))
light((3,-3,-1),105,2.4,(.62,.76,1))
rim=light((3,1,3),900,2,(.2,.8,1))
light((-2,2,-1),580,1.7,(.58,.81,1))
bpy.ops.object.camera_add(location=(0,-6.8,0),rotation=(pi/2,0,0))
sc.camera=bpy.context.object
sc.camera.data.lens=53

def pose(obj,loc,rx,ry,rz,scale):
    obj.location=loc
    obj.rotation_euler=tuple(map(radians,(rx,ry,rz)))
    obj.scale=(scale,)*3
    for child in obj.children: child.hide_render=(scale==0)
def shoot(name,color,b,r=None):
    pose(bird,*b)
    pose(rac,*(r or ((0,0,0),0,0,0,0)))
    pose(cup,(0,0,0),12,0,-12,1.14 if name=='cup' else 0)
    accent.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(*color,1)
    rim.color=tuple(0.06+.94*x for x in color)
    sc.render.filepath=str(dest/(name+'.webp'))
    bpy.ops.render.render(write_still=True)

cyan=(.014,.68,1)
red=(1,.058,.013)
yellow=(1,.56,.035)
purple=(.56,.075,1)
green=(.028,1,.48)
sc.camera.data.type='ORTHO'
sc.camera.data.ortho_scale=3.34
shoot('bird',yellow,((0,0,0),-7,180,0,1.0))
sc.camera.data.type='PERSP'
shoot('smash',red,((0,-.2,0),-35,49,3,1.2))
shoot('clear',cyan,((0,-.18,.04),-20,-132,8,1.1))
shoot('net',green,((-.5,-.78,.09),-18,38,0,.66),((.53,.15,-.21),12,26,-32,1.21))
shoot('defense',cyan,((.68,-.58,-.06),-31,-49,0,.67),((-.34,0,-.36),-5,-30,29,1.18))
shoot('drive',yellow,((0,-.15,.06),-28,-100,0,1.12))
shoot('slice',purple,((0,0,0),25,-51,0,1.16))
shoot('serve',cyan,((.36,-.49,.24),-14,-151,0,.76),((-.37,.21,-.57),-7,55,-12,.98))
shoot('lift',(.99,.06,.5),((.13,-.1,0),-39,152,0,1.24))
shoot('cup',yellow,((0,0,0),0,0,0,0))
shoot('joker',yellow,((0,-.55,.12),-28,28,-6,.85),((-.05,.3,-.48),6,1,-23,1.29))

# Optional studio file. Each group can be posed from its parent empty.
import sys
if '--' in sys.argv and len(sys.argv)>sys.argv.index('--')+1:
    output=Path(sys.argv[sys.argv.index('--')+1]).resolve()
    pose(bird,(-1.08,-.84,.06),-15,28,2,.97)
    pose(rac,(-3.1,.24,.63),-5,24,-15,.70)
    pose(cup,(2.21,.32,-.06),0,0,-10,1.17)
    for obj,name in [(bird,'01 · Volant'),(rac,'02 · Raquette'),(cup,'03 · Trophée')]:
        coll=bpy.data.collections.new(name)
        sc.collection.children.link(coll)
        for part in [obj,*obj.children]:
            for old in list(part.users_collection): old.objects.unlink(part)
            coll.objects.link(part)
        obj.name=name
    sc.camera.location=(0,-12,1.6)
    sc.camera.rotation_euler=(Vector((-.5,0,-.1))-sc.camera.location).to_track_quat('-Z','Y').to_euler()
    sc.camera.data.lens=46
    sc.render.resolution_x=1600
    sc.render.resolution_y=1000
    sc.render.film_transparent=False
    studio=material('Bleu nuit',(.009,.025,.069),.38,.29)
    profile=[(-20,-1.77)]+[(3+4*sin(i*pi/40),2.23-4*cos(i*pi/40)) for i in range(21)]+[(7,20)]
    mesh('Cyclorama',[(x,y,z) for y,z in profile for x in (-30,30)],
         [(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(profile)-1)],studio)
    sc.world.color=(.06,.12,.19)
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active=bird
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                area.spaces.active.region_3d.view_perspective='CAMERA'
                area.spaces.active.shading.color_type='MATERIAL'
                area.spaces.active.overlay.show_overlays=False
    sc.render.image_settings.file_format='PNG'
    sc.render.filepath='//Studio.png'
    bpy.ops.wm.save_as_mainfile(filepath=str(output),compress=True)
