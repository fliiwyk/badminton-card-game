"""Arena · Point gagnant. Blender 5, Cycles.
blender -b --factory-startup -P tools/trophy.py [-- --blend ../Point-gagnant.blend]
Use -- --proof file.png for a small test render, --angle 35 for a side view.
"""
import argparse
from math import cos, sin, pi, tau, radians
from pathlib import Path
import sys

import bpy
from mathutils import Vector

args = argparse.ArgumentParser()
args.add_argument('--blend', type=Path)
args.add_argument('--proof', type=Path)
args.add_argument('--angle', type=float, default=0)
opts = args.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
dest = Path(__file__).resolve().parents[1] / 'frontend/arena/media/trophy.webp'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.samples = 8 if opts.proof else 48
sc.cycles.seed = 46
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 5
sc.render.resolution_x = 480 if opts.proof else 560
sc.render.resolution_y = sc.render.resolution_x * 9 // 10
sc.render.resolution_percentage = 100
sc.render.film_transparent = True
sc.render.image_settings.file_format = 'PNG' if opts.proof else 'WEBP'
sc.render.image_settings.color_mode = 'RGBA'
sc.render.image_settings.quality = 85
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.world = bpy.data.worlds.new('Studio')
sc.world.color = (.33, .24, .26)
# Model coordinates in decimetres. The whole cup is 31 cm tall.
unit = .1

def material(name, rgb, metal=.75, rough=.23, coat=0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    s = m.node_tree.nodes.get('Principled BSDF').inputs
    s['Base Color'].default_value = m.diffuse_color
    s['Metallic'].default_value = metal
    s['Roughness'].default_value = rough
    s['Coat Weight'].default_value = coat
    return m

gold = material('Or ambré', (1, .5, .024), .74, .195)
edge = material('Or champagne', (1, .65, .115), .83, .16)
purple = material('Émail violet', (.11, .012, .40), .32, .27, .16)
base = material('Obsidienne', (.018, .008, .053), .3, .22, .45)
silver = material('Porcelaine', (.95, .97, 1), .06, .23, .18)

def solid(name, verts, faces, mat, smooth=True, bevel=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata([Vector(p)*unit for p in verts], [], faces)
    data.update()
    ob = bpy.data.objects.new(name, data)
    sc.collection.objects.link(ob)
    data.materials.append(mat)
    if smooth:
        for poly in data.polygons:
            poly.use_smooth = True
    if bevel:
        mod = ob.modifiers.new('Chanfrein', 'BEVEL')
        mod.width = bevel * unit
        mod.segments = 5
        mod.harden_normals = True
        ob.modifiers.new('Normales', 'WEIGHTED_NORMAL')
    return ob

def lathe(name, profile, mat, n=160, bevel=0, flutes=0, hollow=False):
    verts, faces = [], []
    for row, (z, r, *amount) in enumerate(profile):
        if r == 0:
            # Close the centre with a single pole instead of coincident quads.
            pole = len(verts)
            verts.append((0,0,z))
            for j in range(n):
                faces.append((pole-n+j, pole-n+(j+1)%n, pole))
            break
        for j in range(n):
            a = (j+.5)*tau/n
            radius = r + (amount[0] * cos(flutes*a) if amount else 0)
            verts.append((radius*sin(a), -radius*cos(a), z))
            if row:
                k = row*n + j
                h = row*n + (j+1)%n
                faces.append((k-n, h-n, h, k))
    if hollow:
        for j in range(n):
            k = (j+1)%n
            faces.append((len(verts)-n+j, len(verts)-n+k, k, j))
    elif profile[0][1] > 0:
        faces.append(tuple(reversed(range(n))))
    if not hollow and profile[-1][1] > 0:
        faces.append(tuple(range(len(verts)-n, len(verts))))
    return solid(name, verts, faces, mat, n>24, bevel)

# A cut stone foot and two thin metal steps.
lathe('Socle', [(0,.69),(.036,.756),(.12,.756),(.16,.71),(.34,.657),(.38,.602)], base, 10, .018)
lathe('Filet', [(.087,.762),(.135,.762),(.154,.723)], edge, 10, .008)
lathe('Émail du socle', [(.17,.715),(.311,.675)], purple, 10, .012)
lathe('Couronne', [(.32,.68),(.375,.67),(.406,.599)], edge, 10, .009)
lathe('Pied', [(.398,.56),(.418,.585),(.465,.554),(.51,.443),(.58,.334),
               (.67,.263),(.78,.22),(.89,.213),(.96,.22),(1.05,.296)], gold)
lathe('Bague', [(.877,.19),(.897,.236),(.914,.25),(.961,.25),(.986,.229),(.992,.202)], edge)
lathe('Nœud', [(.987,.223),(1,.266),(1.065,.283),(1.09,.24)], purple)
# The relief tapers like the ribs on a shuttlecock skirt.
lathe('Coupe', [(1.05,.23),(1.076,.318),(1.14,.36),(1.2,.46,.008),
                (1.3,.615,.024),(1.48,.786,.034),(1.68,.89,.031),
                (1.898,.957,.019),(2.14,1.005,.009),(2.46,1.046),
                (2.79,1.115),(3.02,1.172),(3.055,1.107),(2.78,1.04),
                (2.12,.92),(1.74,.824),(1.53,.71),(1.38,.49),(1.351,.18),(1.35,0)],
      gold, 288, flutes=16)
lathe('Col', [(1.048,.257),(1.07,.338),(1.119,.354),(1.14,.341)], edge)
lathe('Rebord', [(2.9,1.134),(2.932,1.195),(2.958,1.216),(3.036,1.222),
                 (3.071,1.207),(3.088,1.17),(3.083,1.105),(3.06,1.085),(2.985,1.082)], edge, hollow=True)

def outline(name, points, front, depth, bevel, mat):
    """Extrude a silhouette in the XZ plane towards the camera."""
    n = len(points)
    if sum(x*z1-x1*z for (x,z),(x1,z1) in zip(points, points[1:]+points[:1])) < 0:
        points = points[::-1]
    verts = [(x,y,z) for y in (front,front+depth) for x,z in points]
    faces = [tuple(range(n)), tuple(reversed(range(n,n*2)))]
    for i in range(n):
        j = (i+1)%n
        faces.append((j,i,i+n,j+n))
    return solid(name, verts, faces, mat, False, bevel)

def cubic(p, a, b, q, count=10):
    pts = []
    for i in range(count):
        u, t = 1-i/count, i/count
        pts.append(tuple(p[k]*u**3+3*a[k]*t*u*u+3*b[k]*t*t*u+q[k]*t**3 for k in (0,1)))
    return pts

# A pair of wide, swept handles, bolted into the bowl just under the lip.
loop = (cubic((1,2.77),(1.3,2.73),(1.66,2.82),(1.88,3.015)) +
        cubic((1.88,3.015),(1.91,2.08),(1.35,1.44),(.49,1.28),16) +
        [(.46,1.47)] + cubic((.74,1.55),(1.19,1.71),(1.52,2.12),(1.565,2.535),14) +
        cubic((1.565,2.535),(1.38,2.53),(1.15,2.52),(1,2.53)))
for sign in (-1, 1):
    handle = outline('Anse', [(x*sign,z) for x,z in loop], -.136, .272, .08, gold)

    # Give the front a gentle outward sweep to catch the strip lights.
    for vertex in handle.data.vertices:
        x, y, z = vertex.co / unit
        vertex.co.y += unit * (.205*(z-2.17)**2 - .2*(abs(x)-1.4)**2)

# Raised crest. Local +Z points out of the enamel.
crest = bpy.data.objects.new('Médaillon', None)
sc.collection.objects.link(crest)
crest.location = Vector((0,-.988,2.164))*unit
crest.rotation_euler.x = radians(100)
crest.scale = (1.1, 1.1, 1)
lathe('Sertissage', [(-.175,.452),(-.12,.52),(.028,.548),(.075,.537),(.105,.49),
                    (.103,.458),(.084,.441),(.06,.434)], edge, hollow=True).parent = crest
lathe('Fond', [(.044,.452),(.087,.442),(.1,.42),(.113,.31),(.122,.08),(.123,0)], purple).parent = crest

# Five feathers, binding and cork, following the BadmintonCard crest.
def mark(name, points, mat):
    ob = outline(name, [(x*.00445,z*.00445) for x,z in points], -.158, .058, .009, mat)
    ob.parent = crest
    ob.rotation_euler = (radians(-90), 0, radians(-39))

for k in (-1,1):
    mark('Plume extérieure', [(k*x,z) for x,z in
         [(53,49),(67,49),(76,42),(75,33),(41,-17),(32,-17)]], silver)
    mark('Plume intérieure', [(k*x,z) for x,z in
         [(27,67),(41,64),(48,57),(22,-17),(15,-17)]], silver)
mark('Plume centrale', [(-18,67),(-13,78),(13,78),(18,67),(6,-17),(-6,-17)], silver)
mark('Ligature', [(-32,-25),(32,-25),(32,-37),(-32,-37)], edge)
mark('Bouchon', [(32*cos(i*pi/20),-45-31*sin(i*pi/20)) for i in range(21)], silver)

def light(name, pos, width, height, power, color=(1,1,1)):
    bpy.ops.object.light_add(type='AREA', location=Vector(pos)*unit)
    ob = bpy.context.object
    ob.name = name
    ob.rotation_euler = (target - ob.location).to_track_quat('-Z','Y').to_euler()
    ob.data.shape = 'RECTANGLE'
    ob.data.size = width * unit
    ob.data.size_y = height * unit
    ob.data.energy = power * unit**2
    ob.data.color = color

target = Vector((0,0,1.615))*unit
light('Clé', (-4,-4,6), 3.2, 6, 550, (1,.94,.86))
light('Reflet gauche', (-4,1,3), 1.1, 6, 550)
light('Reflet droit', (4,-2,3.8), 1.8, 7, 520, (1,.86,.75))
light('Contre-jour', (1,3,5), 4, 2, 670, (.85,.76,1))
light('Réflecteur', (-.5,-4,-1.7), 3.8, 2, 135, (1,.74,.53))
light('Face', (-.65,-5,1.55), 2.75, .815, 58)
a = radians(opts.angle)
bpy.ops.object.camera_add(location=target + Vector((13*sin(a),-13*cos(a),1.85))*unit)
cam = sc.camera = bpy.context.object
cam.rotation_euler = (target-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type = 'ORTHO'
cam.data.ortho_scale = .396
cam.data.clip_start = .01
sc.render.filepath = str((opts.proof or dest).resolve())
if opts.blend:
    bpy.ops.wm.save_as_mainfile(filepath=str(opts.blend.resolve()), compress=True)
bpy.ops.render.render(write_still=True)
