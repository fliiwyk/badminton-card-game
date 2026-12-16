"""Arena match shuttle. blender -b --factory-startup -P tools/nacre-shuttle.py
Add -- file.blend to keep an editable copy. The glTF exporter maps Z to Y.
"""
from pathlib import Path
from math import cos, sin, pi
import sys
import bpy

dest = Path(__file__).resolve().parents[1] / 'frontend/arena/media/shuttle-nacre.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def material(name, color, metallic=0, roughness=.48):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    shader = m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = m.diffuse_color
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    return m


ivory = material('Porcelaine', (.99, .98, 1))
pearl = material('Nacre', (.77, .77, 1), .04, .36)
blue = material('Ombre lavande', (.33, .28, .58))
purple = material('Vernis violet', (.30, .055, .78), .12, .28)
gold = material('Liseré', (1, .52, .035), .12, .34)
ink = material('Bord encre', (.025, .009, .08))


def grid(name, rows, mat, wrap=False):
    n = len(rows[0])
    faces = [(k*n+i, k*n+(i+1) % n, (k+1)*n+(i+1) % n, (k+1)*n+i)
             for k in range(len(rows)-1) for i in range(n if wrap else n-1)]
    geo = bpy.data.meshes.new(name)
    geo.from_pydata([v for row in rows for v in row], [], faces)
    geo.update()
    geo.materials.append(mat)
    for face in geo.polygons:
        face.use_smooth = True
    scene.collection.objects.link(bpy.data.objects.new(name, geo))


def turn(name, profile, mat):
    angles = [i*pi/20 for i in range(40)]
    grid(name, [[(r*cos(a), r*sin(a), z) for a in angles] for z, r in profile], mat, True)


# A round cork and a clear band of colour, legible at 45–60 pixels.
turn('Bouchon', [(-.98-.54*cos(i*pi/20), .54*sin(i*pi/20)) for i in range(11)] +
     [(-.665, .54), (-.61, .49), (-.605, .001)], ivory)
turn('Sertissage', [(-1.06, .53), (-1.04, .56), (-.64, .56), (-.605, .49)], ink)
turn('Ruban', [(-1.008, .561), (-.995, .57), (-.766, .57)], purple)
turn('Filet', [(-.766, .57), (-.69, .57), (-.674, .56)], gold)

# Sixteen cupped vanes with a pearl ridge and a shaded, overlapping lip.
# The continuous profile gives the skirt a scalloped edge as it spins.
for i in range(16):
    azimuth = i * pi/8

    def vane(z, lateral, relief=0):
        r = .393 + .39 * (z + .625) + relief
        a = azimuth + .055 * (z + .62) + lateral
        return (r*cos(a), r*sin(a), z)

    grid('Tige', [[vane(z, a, .026*cos(t)) for a, t in zip((-.066, 0, .066), (-1.5, 0, 1.5))]
                  for z in (-.62, -.125, .17)], ivory)
    profile = [(-.4,.035), (-.24,.146), (.02,.201), (.6,.213),
               (1.21,.213), (1.34,.19), (1.435,.128), (1.49,.045), (1.494,.002)]
    def edge(z, w, t):
        return vane(z, w*t, .036 - .083 * abs(t) ** 1.7 + .039*t)
    grid('Plume', [[edge(z, w, t) for t in (-.86,-.45,0,.49,1)] for z, w in profile], pearl)
    grid('Barbe', [[edge(z, w, t) for t in (-1,-.86)] for z, w in profile], blue)
    grid('Nervure', [[vane(z, a, d) for a, d in ((-.034,.035),(0,.055),(.034,.04))]
                    for z in (-.28, .34, 1.33)], ivory)

turn('Ligature', [(-.295,.52),(-.272,.57),(-.13,.636),(-.1,.617)], ivory)
turn('Revers', [(-.177,.619),(-.13,.636),(-.127,.63)], blue)
turn('Fil', [(-.427,.477),(-.42,.508),(-.356,.545),(-.349,.515)], ivory)
bpy.ops.export_scene.gltf(filepath=str(dest), export_materials='EXPORT',
                          export_yup=True, export_apply=True, export_texcoords=False)
if '--' in sys.argv:
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1]).resolve()))
