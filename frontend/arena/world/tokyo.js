import { BufferGeometry, Float32BufferAttribute } from 'three'
import { district, plinth } from './district'

// The ends of the eaves lift at all four corners. Both sides are visible
// when the camera drops to street level.
function eaves() {
  const data = []
  for (let side = 0; side < 4; side++) {
    function vertex(i, j) {
      const t = i * 0.25 - 1,
        h = j * 0.25,
        z = 0.5 - 0.384 * h
      const x = t * z,
        y = h * h + 0.322 * t * t * t * t * (1 - h)
      return [
        [x, y, z],
        [z, y, -x],
        [-x, y, -z],
        [-z, y, x],
      ][side]
    }
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 4; j++) {
        const a = vertex(i, j),
          b = vertex(i + 1, j),
          c = vertex(i + 1, j + 1),
          d = vertex(i, j + 1)
        data.push(...a, ...b, ...c, ...a, ...c, ...d, ...a, ...c, ...b, ...a, ...d, ...c)
      }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(data, 3))
  geo.computeVertexNormals()
  return geo
}

export function tokyo() {
  const { put, box, beam, disc, crown, frame, club, r, finish } = district(10086)
  plinth(put, '#86bf64', '#358454', '#50587a', '#7291ad')
  const red = '#e8482a',
    gold = '#ffc35a',
    ink = '#202c49',
    roof = '#234567',
    paper = '#ffeac7'
  // Mount Fuji with ridges descending from the snow line.
  const fx = 1.383,
    fz = -3.021
  // The snow and rock meet at exactly the same vertices, with no gaps
  // or overlapping faces when the silhouette is seen from behind.
  const rock = [],
    snow = []
  function ridge(i, ring) {
    const a = (i * Math.PI) / 12
    const h = ring === 2 ? 1.977 + (i % 2 ? 0.334 : 0) + 0.117 * Math.sin(5 * a) : [0, 0.638, 0, 3.012][ring]
    const w = ring === 0 ? 2.206 : ring === 1 ? 1.69 : 0.29 + (3.012 - h) * 0.558
    return [w * Math.sin(a), h, w * 0.742 * Math.cos(a)]
  }
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 3; j++) {
      const a = ridge(i, j),
        b = ridge(i + 1, j),
        c = ridge(i + 1, j + 1),
        d = ridge(i, j + 1)
      const group = j === 2 ? snow : rock
      group.push(...a, ...b, ...c, ...a, ...c, ...d)
    }
    snow.push(...ridge(i, 3), ...ridge(i + 1, 3), 0, 3.012, 0)
  }
  for (const [vertices, c] of [
    [rock, '#527cbe'],
    [snow, '#fff8f4'],
  ]) {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(vertices, 3))
    g.computeVertexNormals()
    put(g, c, fx, 0, fz, 1, 1, 1)
  }
  for (let i = 0; i < 9; i++) {
    const x = fx + (i - 4) * 0.43
    crown(i % 2 ? '#3e8990' : '#286e76', x, 0.379, -1.558, 0.736, 0.556 + 0.448 * r(), 0.813)
  }
  // Five-storey pagoda and its bronze finial.
  const px = -1.829,
    pz = -1.673,
    shape = eaves()
  box('#6e7383', px, 0.113, pz, 2.363, 0.188, 2.363)
  box('#fff0ce', px, 0.223, pz, 2.208, 0.103, 2.208)
  for (let i = 0; i < 5; i++) {
    const w = 2.761 - 0.221 * i,
      y = 0.272 + i * 0.724
    box(red, px, y + 0.266, pz, w * 0.573, 0.538, w * 0.573)
    for (const s of [-1, 1]) {
      for (let j = -1; j <= 1; j++) {
        const d = j * w * 0.162
        box(i ? paper : ink, px + d, y + 0.231, pz + s * w * 0.291, w * 0.123, 0.273, 0.041)
        box(paper, px + s * w * 0.291, y + 0.231, pz + d, 0.041, 0.273, w * 0.123)
        for (const t of [-1, 1]) {
          box('#84212a', px + d + t * w * 0.069, y + 0.228, pz + s * w * 0.309, 0.053, 0.445, 0.062)
          box('#84212a', px + s * w * 0.309, y + 0.228, pz + d + t * w * 0.069, 0.062, 0.445, 0.053)
        }
      }
      box(red, px, y + 0.15, pz + s * w * 0.336, w * 0.693, 0.057, 0.046)
      box(red, px + s * w * 0.336, y + 0.15, pz, 0.046, 0.057, w * 0.693)
      for (const d of [-1, 1]) {
        box(gold, px + s * w * 0.334, y + 0.1, pz + d * w * 0.334, 0.042, 0.261, 0.042)
        crown(gold, px + s * w * 0.495, y + 0.612, pz + d * w * 0.495, 0.072, 0.126, 0.072)
      }
    }
    box(ink, px, y, pz, w * 0.731, 0.086, w * 0.731)
    box(red, px, y + 0.414, pz, w * 0.795, 0.072, w * 0.795)
    put(shape, ink, px, y + 0.431, pz, w, 0.412, w)
    put(shape, roof, px, y + 0.494, pz, w, 0.419, w)
    put(shape, '#497997', px, y + 0.519, pz, w * 0.958, 0.429, w * 0.958)
    box(roof, px, y + 0.902, pz, w * 0.249, 0.112, w * 0.249)
  }
  disc(ink, px, 4.311, pz, 0.064, 0.973)
  for (let i = 0; i < 8; i++) disc(gold, px, 4.07 + i * 0.077, pz, 0.243 - i * 0.016, 0.042)
  crown(gold, px, 4.842, pz, 0.137, 0.239, 0.137)
  // Train on a viaduct between the mountain and the park.
  const z = -0.868
  for (let i = 0; i < 5; i++) {
    const x = 0.243 + i * 1.013
    box('#c1b6ab', x, 0.387, z, 0.216, 0.773, 0.386)
    box('#f1ece2', x, 0.754, z, 0.343, 0.115, 0.499)
  }
  box('#666c80', 2.219, 0.844, z, 4.795, 0.142, 0.541)
  box('#e4e6eb', 2.219, 0.927, z, 4.796, 0.073, 0.564)
  for (let i = 0; i < 3; i++) {
    const x = 1.32 + i * 1.177
    box('#f6f7ff', x, 1.164, z, 1.142, 0.374, 0.395)
    box('#2267b6', x, 1.07, z, 1.147, 0.069, 0.407)
    box('#aecbe6', x, 1.367, z, 0.687, 0.047, 0.259)
    for (let j = -2; j <= 2; j++) box(ink, x + j * 0.189, 1.232, z, 0.125, 0.129, 0.406)
  }
  put('round', '#fffdfa', 0.78, 1.12, z, 1.572, 0.283, 0.397)
  put('round', ink, 0.662, 1.24, z, 0.452, 0.143, 0.373)
  // A red gate marks the entrance to the hall.
  frame(3.553, 0, 0.941, -0.451)
  for (const s of [-1, 1]) {
    disc(red, s * 0.551, 0.778, 0, 0.112, 1.571)
    disc(ink, s * 0.551, 0.161, 0, 0.157, 0.316)
    disc(gold, s * 0.551, 0.331, 0, 0.15, 0.067)
    box(ink, s * 0.748, 1.586, 0, 0.518, 0.103, 0.154, 0, 0, s * 0.164)
  }
  box(red, 0, 1.171, 0, 1.591, 0.092, 0.116)
  box(red, 0, 1.453, 0, 1.778, 0.106, 0.131)
  box(ink, 0, 1.551, 0, 1.196, 0.096, 0.156)
  box(gold, 0, 1.319, 0, 0.187, 0.246, 0.143)
  frame()
  // Stream and moon bridge in the foreground.
  disc('#447780', -2.628, 0.063, 1.465, 3.392, 0.099, 2.593)
  disc('#42c8cf', -2.628, 0.136, 1.465, 3.147, 0.058, 2.424)
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    crown(
      i % 3 ? '#8a9495' : '#515477',
      -2.628 + 1.57 * Math.cos(a),
      0.178,
      1.465 + 1.19 * Math.sin(a),
      0.327,
      0.269,
      0.288,
    )
  }
  const arch = (t) => 0.217 + 0.312 * Math.sin(t * Math.PI)
  for (let i = 0; i < 17; i++) {
    const t = i / 17,
      u = (i + 1) / 17,
      a = 0.022 + t * 2.841,
      b = 0.022 + u * 2.841
    box(
      '#ffac6a',
      -2.656,
      arch((t + u) * 0.5),
      a + 0.0835,
      0.807,
      0.099,
      0.176,
      0,
      -Math.atan((arch(u) - arch(t)) / 0.167),
    )
    for (const s of [-1, 1]) {
      const x = -2.656 + 0.38 * s
      for (const h of [0, 0.297]) beam(red, x, arch(t) + h, a, x, arch(u) + h, b, 0.065)
      if (i % 2 === 0) box(red, x, arch(t) + 0.151, a, 0.06, 0.372, 0.062)
    }
  }
  function cherry(x, z, h) {
    const dark = '#652f39'
    beam(dark, x, 0.039, z, x - 0.076, h * 0.58, z, 0.139)
    for (let i = 0; i < 5; i++) {
      const a = i * 1.256
      const u = x + h * 0.363 * Math.sin(a),
        v = z + h * 0.358 * Math.cos(a),
        y = h * (0.627 + 0.241 * r())
      beam(dark, x - 0.076, h * 0.386, z, u, y, v, 0.078)
      put('round', i % 2 ? '#ff8fa9' : '#f46b99', u, y, v, h * 0.743, h * 0.648, h * 0.679)
      crown('#ffbac4', u - 0.047, y + h * 0.147, v, h * 0.679, h * 0.543, h * 0.693)
    }
    put('round', '#ffd3d4', x - 0.086, h * 1.027, z, h * 0.821, h * 0.664, h * 0.745)
  }
  for (const [x, z, h] of [
    [-4.287, -0.617, 1.107],
    [-3.689, -1.903, 0.94],
    [-3.112, -3.306, 0.937],
    [-1.734, -3.926, 1.15],
    [-0.418, -3.961, 0.914],
    [3.673, -2.14, 1.009],
    [4.405, 0.111, 0.764],
    [3.568, 2.298, 0.873],
    [3.26, 3.396, 0.603],
    [-3.597, 2.736, 0.828],
    [-2.176, 3.593, 1.017],
    [-1.57, 4.23, 0.664],
    [-0.834, 0.238, 0.673],
    [0.571, 0.084, 0.783],
    [2.326, 0.051, 0.725],
  ])
    cherry(x, z, h)
  for (let j = 0; j < 6; j++) box('#f0c699', 0.828, 0.065, 0.431 + j * 0.122, 0.762, 0.084, 0.106)
  for (let j = 0; j < 8; j++) box('#959eac', 0.821 + (j - 3.5) * 0.443, 0.079, 3.786, 0.387, 0.128, 0.241)
  club(0.874, 2.224, 0, 0.947)
  return finish()
}
