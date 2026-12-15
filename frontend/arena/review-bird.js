// Macro version of the short, sixteen-feather Blender shuttle (tools/equipment.py).
// Build in millimetres around the centre of the spherical cap, Y up. The parent
// converts to metres. All vanes share a mesh, including the slight overlap.
import * as T from 'three'

const tau = Math.PI * 2
const { sin, cos } = Math

function feathers() {
  const pos = [],
    uv = [],
    faces = []
  const rows = [
    [16, 0.3],
    [18, 1.9],
    [21, 3.8],
    [26, 5],
    [38, 6.1],
    [52, 7.15],
    [62, 7.55],
    [65, 7.2],
    [67.5, 6.1],
    [69.7, 4.3],
    [71.2, 2.1],
    [72, 0.16],
  ]
  const cols = [-1, -0.75, -0.5, -0.25, -0.07, 0, 0.07, 0.25, 0.5, 0.75, 1]
  for (let j = 0; j < 16; j++) {
    for (const [k, [y, width]] of rows.entries()) {
      // The leading edge of each feather wraps over the following feather.
      const a = (j * tau) / 16 + y * 0.0016
      for (const [i, v] of cols.entries()) {
        const x = width * v
        const r =
          9.7 + (y - 7) * 0.342 + x * 0.215 - 1.22 * v * v + 0.32 * (1 - Math.min(1, Math.abs(v) * 12))
        const n = pos.length / 3,
          m = n - cols.length
        pos.push(r * sin(a) + x * cos(a), y + 0.32 * sin(j * 4.85), r * cos(a) - x * sin(a))
        uv.push((v + 1) * 0.5, y / 72)
        if (k && i) faces.push(m - 1, m, n, n, n - 1, m - 1)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const mat = new T.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.61, side: T.DoubleSide })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec2 vane;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vane=uv;')
    shader.fragmentShader =
      'varying vec2 vane;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
      float edge = abs(vane.x*2.0-1.0);
      float barbs = 6.28318 * (vane.y*71.0-edge*5.7-edge*edge);
      float grooves = (0.075*sin(barbs)+0.024*cos(1.97*barbs))*(1.0-smoothstep(0.5,3.8,fwidth(barbs)));
      vec3 shade = mix(vec3(0.44,0.55,0.68), vec3(0.92,0.97,1.0),smoothstep(0.22,0.66,vane.y));
      shade *= 1.0 - 0.22*smoothstep(0.63,1.0,1.0-vane.x) + grooves;
      diffuseColor.rgb *= mix(vec3(1.05),shade,smoothstep(0.02,0.07,edge));
    `,
      )
  }
  return new T.Mesh(geo, mat)
}

export function buildBird(grain) {
  const bird = new T.Group()
  bird.name = 'Volant'
  bird.scale.setScalar(0.001)
  const material = (color, roughness = 0.43) => new T.MeshStandardMaterial({ color, roughness })
  const cork = material(0xfff9ea, 0.69),
    binding = material(0x221c3b, 0.32)
  const violet = material(0x9953f2, 0.28),
    thread = material(0xe4e9f2)
  cork.bumpMap = grain
  cork.bumpScale = 0.00013
  function lathe(profile, mat) {
    bird.add(
      new T.Mesh(
        new T.LatheGeometry(
          profile.map((p) => new T.Vector2(...p)),
          96,
        ),
        mat,
      ),
    )
  }
  const cap = Array.from({ length: 33 }, (_, i) => [
    13 * cos(((i - 32) * tau) / 128),
    13 * sin(((i - 32) * tau) / 128),
  ])
  lathe([...cap, [13, 1.6], [12.95, 2], [13, 2.3], [13, 7.6], [12.7, 8], [0, 8]], cork)
  lathe(
    [
      [12.96, 2.5],
      [13.17, 2.7],
      [13.17, 3.8],
      [13, 3.8],
      [13, 6.65],
      [13.17, 6.65],
      [13.17, 7.6],
      [12.85, 8.05],
      [12.35, 8.1],
      [12.32, 7.95],
    ],
    binding,
  )
  lathe(
    [
      [13.18, 3.8],
      [13.19, 6.65],
    ],
    violet,
  )
  lathe(
    [
      [13, 1.28],
      [13.05, 1.95],
    ],
    binding,
  )
  bird.add(feathers())
  const shaft = new T.CylinderGeometry(0.38, 0.85, 41, 10)
  const quills = new T.InstancedMesh(shaft, thread, 16)
  const tr = new T.Object3D()
  for (let i = 0; i < 16; i++) {
    const a = (i * tau) / 16 + 0.043
    tr.position.set(16.45 * sin(a), 26.6, 16.45 * cos(a))
    tr.rotation.set(0, a, 0)
    tr.rotateX(0.33)
    tr.updateMatrix()
    quills.setMatrixAt(i, tr.matrix)
  }
  bird.add(quills)
  for (const y of [14.2, 20.2, 23.1]) {
    const r = 10.4 + (y - 7) * 0.342
    lathe(
      [
        [r - 0.8, y - 0.82],
        [r + 0.07, y - 0.72],
        [r + 0.51, y + 0.62],
        [r + 0.29, y + 0.85],
        [r - 0.89, y + 0.85],
        [r - 1.4, y - 0.82],
      ],
      thread,
    )
    const wrap = new T.Mesh(new T.TorusGeometry(r + 0.39, 0.23, 6, 96), thread)
    wrap.position.y = y
    wrap.rotation.x = tau / 4
    bird.add(wrap)
  }
  return bird
}
