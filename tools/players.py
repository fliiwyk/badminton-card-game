"""Render two original toy-like players for the court and scoreboard.
blender -b --factory-startup -P tools/players.py -- Players.blend
"""
from math import sin,cos,pi,radians,sqrt
from mathutils import Vector
from pathlib import Path
import bpy,sys
dest=Path(__file__).resolve().parents[1]/'frontend/src/assets/render'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=12
sc.cycles.use_denoising=True
sc.render.threads_mode='FIXED'
sc.render.threads=5
sc.render.resolution_percentage=100
sc.render.film_transparent=True
sc.render.image_settings.file_format='WEBP'
sc.render.image_settings.color_mode='RGBA'
sc.render.image_settings.quality=96
sc.world=bpy.data.worlds.new('Skylight')
sc.world.color=(.55,.65,.84)
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Very High Contrast'
def paint(name,col,rough=.44):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    m.diffuse_color=(*col,1)
    n=m.node_tree.nodes.get('Principled BSDF')
    n.inputs['Base Color'].default_value=m.diffuse_color
    n.inputs['Roughness'].default_value=rough
    return m
def empty(name,loc=(0,0,0),parent=None):
    o=bpy.data.objects.new(name,None)
    sc.collection.objects.link(o)
    o.parent=parent
    o.location=loc
    return o
def ball(parent,m,loc,scale,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=18)
    o=bpy.context.object
    o.parent=parent
    o.location=loc
    o.rotation_euler=tuple(map(radians,rot))
    o.scale=scale
    o.data.materials.append(m)
    o.name=m.name
    for p in o.data.polygons:p.use_smooth=True
    return o
def rod(parent,m,a,b,r):
    a=Vector(a);b=Vector(b);d=b-a
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d.length,vertices=18)
    o=bpy.context.object
    o.name=m.name
    o.data.materials.append(m)
    o.parent=parent
    o.location=(b+a)/2
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    for p in o.data.polygons:p.use_smooth=True
    return o
def line(parent,m,points,r,loop=False):
    data=bpy.data.curves.new('Arc','CURVE')
    data.dimensions='3D'
    data.bevel_depth=r
    data.bevel_resolution=3
    data.use_fill_caps=True
    path=data.splines.new('BEZIER')
    path.bezier_points.add(len(points)-1)
    for pt,co in zip(path.bezier_points,points):
        pt.co=co
        pt.handle_left_type=pt.handle_right_type='AUTO'
    path.use_cyclic_u=loop
    o=bpy.data.objects.new(m.name,data)
    sc.collection.objects.link(o)
    o.parent=parent
    data.materials.append(m)
    return o

white=paint('Snow',(.95,.98,1))
ink=paint('Ink',(.006,.009,.023),.32)
navy=paint('Shorts',(.019,.032,.099))
yellow=paint('Mango',(1,.64,.018))
cheek=paint('Blush',(1,.21,.091))
brown=paint('Hazel',(.36,.1,.036))
def team(red):
    player=empty('Corail' if red else 'Azur')
    team=paint('Jersey',(.99,.034,.02) if red else (.006,.22,1))
    trim=paint('Stripe',(1,.26,.025) if red else (.006,.78,1))
    skin=paint('Peach',(.69,.272,.117) if red else (.98,.5,.24))
    hair=paint('Hair',(.19,.035,.01) if red else (.014,.019,.063),.38)
    high=paint('Highlights',(.27,.055,.014) if red else (.023,.038,.102))
    head=empty('Head',(-.045,-.065,2.50),player)
    head.rotation_euler=(radians(-9),radians(4),radians(30))
    ball(head,skin,(0,0,0),(.834,.714,.776))
    ball(head,hair,(0,.145,.158),(.888,.748,.78))
    for s in (-1,1):
        ball(head,skin,(s*.805,-.068,-.077),(.15,.128,.176))
        ball(head,hair,(s*.735,-.243,.211),(.119,.155,.323),(0,s*-11,0))
        ball(head,white,(s*.314,-.652,-.021),(.167,.056,.222),(0,0,s*17))
        ball(head,ink,(s*.294+.026,-.695,-.025),(.118,.054,.178),(0,0,s*18))
        ball(head,brown,(s*.292+.023,-.733,-.103),(.071,.021,.063))
        ball(head,white,(s*.29-.007,-.748,.054),(.04,.023,.049))
        line(head,hair,[(s*.134,-.682,.177),(s*.312,-.646,.257),(s*.477,-.583,.243)],.044)
        ball(head,cheek,(s*.492,-.539,-.223),(.105,.019,.044),(0,0,s*30))
        if red:
            ball(head,yellow,(s*.828,-.168,-.185),(.049,.05,.058))
    line(head,ink,[(-.142,-.643,-.295),(.006,-.649,-.344),(.145,-.642,-.264)],.023)
    # Sport headband. Separate inlaid strip along the brow.
    for z,r,m in [(.386,.115,team),(.368,.035,white)]:
        line(head,m,[(.777*cos(i*pi/12),.645*sin(i*pi/12)+(-.066 if m==white else .007),z+.033*cos(i*pi/12)) for i in range(24)],r,True)
    if red:
        ball(head,hair,(-.51,.384,.738),(.542,.517,.595),(0,-18,0))
        ball(head,high,(-.76,.445,.936),(.335,.371,.42))
        ball(head,team,(-.405,.291,.622),(.444,.393,.23),(0,-25,0))
        for i in range(-2,3):
            ball(head,high if i%2 else hair,(i*.26,-.285,.611-.025*i*i),(.267,.428,.348),(0,14+i*4,-5))
    else:
        for i in range(-3,4):
            ball(head,high if i%3==0 else hair,(i*.208,-.201,.789-.031*i*i),(.222,.52,.396-.018*abs(i)),(-17,28+i*7,6))
        ball(head,hair,(-.163,-.14,.982),(.163,.237,.395),(0,43,-17))
    ball(player,skin,(0,0,1.81),(.203,.214,.249))
    ball(player,team,(0,0,1.439),(.482,.345,.57))
    for s in [-1,1]:
        line(player,white,[(0,-.339,1.379),(s*.241,-.301,1.492),(s*.394,-.187,1.588)],.04)
        line(player,trim,[(0,-.331,1.285),(s*.227,-.304,1.388),(s*.38,-.198,1.484)],.042)
    ball(player,navy,(0,.03,.976),(.472,.34,.291))
    for s in (-1,1):
        knee=(s*.456,-.13 if s>0 else .097,.615)
        ankle=(s*.594,-.125 if s>0 else .27,.252)
        ball(player,navy,(s*.288,0,.864),(.245,.309,.266),(0,-25*s,0))
        rod(player,skin,(s*.29,0,.84),knee,.154)
        ball(player,skin,knee,(.157,.159,.157))
        rod(player,white,knee,ankle,.128)
        rod(player,team,knee,Vector(knee).lerp(Vector(ankle),.19),.134)
        shoe=empty('Shoe',ankle,player)
        shoe.rotation_euler.z=radians(27+s*5)
        ball(shoe,team,(0,-.13,-.055),(.218,.363,.19))
        ball(shoe,white,(0,-.139,-.132),(.235,.381,.097))
        ball(shoe,white,(0,-.318,-.021),(.174,.167,.119))
        ball(shoe,trim,(0,-.23,.061),(.156,.051,.041))
    ball(player,team,(-.428,0,1.542),(.211,.244,.248))
    rod(player,skin,(-.425,.03,1.49),(-.78,.004,1.215),.129)
    ball(player,white,(-.723,-.012,1.252),(.161,.16,.154))
    ball(player,skin,(-.846,-.039,1.162),(.193,.191,.184))
    ball(player,team,(.393,.017,1.49),(.233,.22,.23))
    line(player,skin,[(.461,-.024,1.46),(.654,-.25,1.207),(.945,-.507,1.491)],.136)
    ball(player,white,(.808,-.386,1.366),(.174,.159,.17))
    hand=(.97,-.523,1.509)
    ball(player,skin,hand,(.2,.191,.191))
    bat=empty('Raquette',hand,player)
    bat.rotation_euler=(radians(12),radians(38),radians(-9))
    rod(bat,ink,(0,0,-.253),(0,0,.245),.066)
    rod(bat,white,(0,0,.245),(0,0,.813),.032)
    rod(bat,team,(0,0,.48),(0,0,.83),.034)
    for y,r,m in [(0,.065,ink),(-.044,.037,trim)]:
        line(bat,m,[(.419*cos(i*pi/12),y,1.347+.562*sin(i*pi/12)) for i in range(24)],r,True)
    for i in range(-4,5):
        d=i/5;k=sqrt(1-d*d)
        rod(bat,white,(d*.419,0,1.347-k*.562),(d*.419,0,1.347+k*.562),.012)
        rod(bat,white,(-k*.419,0,1.347+d*.562),(k*.419,0,1.347+d*.562),.012)
    return player
def light(pos,color,power,size):
    bpy.ops.object.light_add(type='AREA',location=pos)
    o=bpy.context.object
    o.rotation_euler=(Vector((0,0,2))-o.location).to_track_quat('-Z','Y').to_euler()
    o.data.energy=power;o.data.size=size;o.data.color=color
light((-4,-5,7),(1,.95,.81),490,4)
light((4,-4,4),(.77,.87,1),250,3)
light((1,2,5),(1,.79,.51),710,3)
bpy.ops.object.camera_add()
cam=bpy.context.object
cam.data.type='ORTHO'
sc.camera=cam
def camera(x,z,span):
    cam.location=(x,-12,z+3.75)
    cam.rotation_euler=(Vector((x,0,z))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=span
for red,name in [(False,'blue'),(True,'red')]:
    player=team(red)
    for portrait in (False,True):
        sc.render.resolution_x=sc.render.resolution_y=320 if portrait else 512
        camera(.01,2.55,2.14) if portrait else camera(.695,1.927,4.23)
        sc.render.filepath=str(dest/(name+('-face' if portrait else '')+'.webp'))
        bpy.ops.render.render(write_still=True)
    player.location.x=2.25 if red else -2.25
    if red: player.scale.x=-1
    else: player.location.x=-20
    if not red: first=player
first.location.x=-2.25
sc.render.resolution_x=1400;sc.render.resolution_y=900
camera(0,1.9,7.3)
sc.render.filepath='//Joueurs.webp'
if '--' in sys.argv:
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1]).resolve()),compress=True)
